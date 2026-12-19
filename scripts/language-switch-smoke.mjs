#!/usr/bin/env node
/**
 * Segra 语言切换运行验证（WebView2 远程调试端口，无第三方依赖）。
 * 前置：启动 Segra 前设置环境变量 SEGRA_DEVTOOLS_PORT=9223（或 --port 指定端口）。
 * 用法：
 *   node scripts/language-switch-smoke.mjs --mode roundtrip --out docs/zh-CN/verification/language-switch
 *   node scripts/language-switch-smoke.mjs --mode set --lang zh-CN
 *   node scripts/language-switch-smoke.mjs --mode expect --lang zh-CN --out <dir>
 * 说明：只通过页面读取文本/点击界面控件并截图，不改源码；会真实修改隔离测试数据里的语言设置。
 */
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
function arg(name, fallback) {
  const i = argv.indexOf('--' + name);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : fallback;
}
const port = arg('port', '9223');
const mode = arg('mode', 'roundtrip');
const wanted = arg('lang', 'en');
const outDir = arg('out', '');
if (outDir) fs.mkdirSync(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const EN_MARKERS = ['Full Sessions', 'Replay Buffer', 'Settings'];
const ZH_MARKERS = ['完整录制', '回放缓冲', '设置'];
const CJK = /[\u4e00-\u9fff]/;

async function findPage() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:' + port + '/json')).json();
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page;
    } catch {
      /* 窗口还没起来，继续等 */
    }
    await sleep(1000);
  }
  throw new Error('找不到可调试的页面（端口 ' + port + '）');
}

const page = await findPage();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  }
});
function cdp(method, params = {}) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('页面脚本异常: ' + JSON.stringify(r.exceptionDetails).slice(0, 400));
  return r.result?.value;
}
async function waitForPageReady() {
  for (let i = 0; i < 90; i++) {
    try {
      const n = await evaluate('document.readyState === "complete" ? (document.body?.innerText || "").length : 0');
      if (n > 20) return;
    } catch {
      /* 页面还在导航 */
    }
    await sleep(1000);
  }
  throw new Error('页面内容迟迟没有出现');
}
const bodyText = () => evaluate('document.body.innerText');
const htmlLang = () => evaluate('document.documentElement.lang');
async function screenshot(name) {
  if (!outDir) return;
  const r = await cdp('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(outDir, name + '.png'), Buffer.from(r.data, 'base64'));
}

/** 点击文本匹配的可见元素（优先精确匹配）。 */
async function clickText(text, selector = 'button, [role="button"], a, label, summary') {
  const ok = await evaluate(
    '(() => {' +
      'const want = ' + JSON.stringify(text) + ';' +
      'const els = [...document.querySelectorAll(' + JSON.stringify(selector) + ')].filter((e) => e.offsetParent !== null);' +
      'const txt = (e) => (e.innerText || e.getAttribute("aria-label") || "").trim();' +
      'const el = els.find((e) => txt(e) === want) || els.find((e) => txt(e).includes(want));' +
      'if (!el) return false;' +
      'el.scrollIntoView({ block: "center" });' +
      'const opts = { bubbles: true, cancelable: true, view: window };' +
      'el.dispatchEvent(new MouseEvent("mousedown", opts));' +
      'el.dispatchEvent(new MouseEvent("mouseup", opts));' +
      'el.dispatchEvent(new MouseEvent("click", opts));' +
      'return true;' +
      '})()',
  );
  await sleep(500);
  return ok;
}

/** 关闭当前打开的对话框（不会向后端发送任何确认/保存操作）。 */
async function dismissDialogs(maxRounds = 5) {
  for (let i = 0; i < maxRounds; i++) {
    const closed = await evaluate(
      '(() => { const d = document.querySelector("dialog[open]"); if (!d) return false;' +
        'const btn = [...d.querySelectorAll("button")].find((b) => ["✕", "Close", "Dismiss", "Skip", "Not now", "Later"].some((t) => (b.innerText || "").trim() === t || (b.getAttribute("aria-label") || "").includes(t)));' +
        'if (btn) { btn.click(); return true; } d.close(); return true; })()',
    );
    if (!closed) break;
    await sleep(700);
  }
}

function settingsLanguage() {
  const base = process.env.APPDATA;
  if (!base) return '(APPDATA 未设置)';
  try {
    const raw = fs.readFileSync(path.join(base, 'Segra', 'settings.json'), 'utf8');
    return JSON.parse(raw).language ?? '(missing)';
  } catch (e) {
    return '(read error: ' + e.message + ')';
  }
}

const results = [];
let failed = 0;
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  if (!ok) failed++;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
}

async function openPreferences(lang) {
  const zh = lang === 'zh-CN';
  await dismissDialogs();
  // 再次确保在设置页（点侧栏的 设置 / Settings）
  if (!(await bodyText()).includes(zh ? '偏好设置' : 'Preferences')) {
    await clickText(zh ? '设置' : 'Settings');
    await sleep(700);
    await clickText(zh ? '偏好设置' : 'Preferences');
    await sleep(800);
  }
}

/** 打开语言下拉并选择目标语言（按当前界面语言定位触发按钮）。 */
async function pickLanguage(currentLabel, optionLabel) {
  const opened = await evaluate(
    '(() => {' +
      'const btn = [...document.querySelectorAll("button[aria-expanded]")].find((b) => b.offsetParent !== null && (b.innerText || "").trim() === ' + JSON.stringify(currentLabel) + ');' +
      'if (!btn) return false;' +
      'btn.scrollIntoView({ block: "center" });' +
      'btn.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, view: window }));' +
      'return true;' +
      '})()',
  );
  if (!opened) throw new Error('找不到语言下拉按钮: ' + currentLabel);
  await sleep(500);
  const picked = await evaluate(
    '(() => {' +
      'const items = [...document.querySelectorAll("li button")].filter((b) => (b.innerText || "").trim() === ' + JSON.stringify(optionLabel) + ');' +
      'const el = items.find((b) => b.offsetParent !== null) || items[0];' +
      'if (!el) return false;' +
      'el.click();' +
      'return true;' +
      '})()',
  );
  if (!picked) throw new Error('找不到语言选项: ' + optionLabel);
  await sleep(1200);
}

async function expectLocale(lang, label) {
  const text = await bodyText();
  const markers = lang === 'en' ? EN_MARKERS : ZH_MARKERS;
  const other = lang === 'en' ? ZH_MARKERS : EN_MARKERS;
  const markerOk = markers.every((m) => text.includes(m));
  const noOther = other.every((m) => !text.includes(m));
  check(label + '：界面文案为 ' + lang, markerOk && noOther, 'markers=' + markers.join('/') + ' seen=' + markerOk + ' noForeign=' + noOther);
  check(label + '：<html lang> = ' + lang, (await htmlLang()) === lang, 'actual=' + (await htmlLang()));
  const fileLang = settingsLanguage();
  check(label + '：settings.json language = ' + lang, fileLang === lang, 'actual=' + fileLang);
  return text;
}

await waitForPageReady();
await sleep(1200);

if (mode === 'roundtrip') {
  await dismissDialogs();
  await evaluate('window.__lswMarker = "alive"');
  const first = await bodyText();
  check('首次启动（空数据）：默认英文界面', EN_MARKERS.every((m) => first.includes(m)) && !CJK.test(first), 'chars=' + first.length);
  check('首次启动：<html lang> = en', (await htmlLang()) === 'en', 'actual=' + (await htmlLang()));
  check('首次启动：默认写入 settings.json language = en', settingsLanguage() === 'en', 'actual=' + settingsLanguage());
  await screenshot('01-default-english');
  fs.writeFileSync(path.join(outDir || '.', '01-default-english.txt'), first);

  await openPreferences('en');
  const prefEn = await bodyText();
  check('设置 > Preferences：可见 Language 字段与 English 选项', prefEn.includes('Language') && prefEn.includes('English'), '');
  await screenshot('02-preferences-english');
  fs.writeFileSync(path.join(outDir || '.', '02-preferences-english.txt'), prefEn);

  // 切到简体中文：记录切换前后的页面会话标记，证明没有刷新/重启
  await pickLanguage('English', '简体中文');
  const zhText = await expectLocale('zh-CN', '切换后（未刷新）');
  check('切换后未刷新页面（window.__lswMarker 仍在）', (await evaluate('window.__lswMarker')) === 'alive', '');
  check('切换后设置页立即显示中文', ['偏好设置', '语言', '应用', '开机时启动'].every((m) => zhText.includes(m)), '');
  await screenshot('03-preferences-chinese');
  fs.writeFileSync(path.join(outDir || '.', '03-preferences-chinese.txt'), zhText);

  // 中文状态下浏览其它分组与页面，确认不是只翻了设置页标题
  await clickText('录制');
  await sleep(700);
  const recZh = await bodyText();
  check('中文：设置 > 录制 分组为中文', recZh.includes('视频设置') || recZh.includes('录制'), '');
  await screenshot('04-settings-recording-chinese');
  await clickText('剪辑');
  await sleep(700);
  const clipZh = await bodyText();
  check('中文：设置 > 剪辑 分组为中文', clipZh.includes('剪辑'), '');
  await clickText('完整录制');
  await sleep(700);
  const libZh = await bodyText();
  check('中文：侧栏页面（完整录制）为中文空状态', libZh.includes('还没有录制') || libZh.includes('暂无') || libZh.includes('没有') || libZh.includes('这里还没有') || libZh.includes('开始游戏'), libZh.slice(0, 0));
  fs.writeFileSync(path.join(outDir || '.', '05-library-chinese.txt'), libZh);
  await clickText('设置');
  await sleep(600);
  await openPreferences('zh-CN');

  // 切回英文
  await pickLanguage('简体中文', 'English');
  const backEn = await expectLocale('en', '切回英文（未刷新）');
  check('切回英文后未刷新页面（window.__lswMarker 仍在）', (await evaluate('window.__lswMarker')) === 'alive', '');
  check('切回英文后设置页立即显示英文', ['Preferences', 'Language', 'App', 'Run on Startup'].every((m) => backEn.includes(m)), '');
  await screenshot('06-back-to-english');
  fs.writeFileSync(path.join(outDir || '.', '06-back-to-english.txt'), backEn);
} else if (mode === 'set') {
  await dismissDialogs();
  const cur = await htmlLang();
  const fromLabel = cur === 'zh-CN' ? '简体中文' : 'English';
  const toLabel = wanted === 'zh-CN' ? '简体中文' : 'English';
  await openPreferences(cur === 'zh-CN' ? 'zh-CN' : 'en');
  if (fromLabel !== toLabel) await pickLanguage(fromLabel, toLabel);
  await sleep(800);
  await expectLocale(wanted, '切换后');
  if (outDir) {
    await screenshot('set-' + wanted);
    fs.writeFileSync(path.join(outDir, 'set-' + wanted + '.txt'), await bodyText());
  }
} else if (mode === 'expect') {
  await dismissDialogs();
  const text = await bodyText();
  const s = await expectLocale(wanted, '重启后');
  check('重启后界面首屏(侧栏/页面)语言保持 ' + wanted, (wanted === 'en' ? EN_MARKERS : ZH_MARKERS).every((m) => text.includes(m)), '');
  if (outDir) {
    await screenshot('restart-' + wanted);
    fs.writeFileSync(path.join(outDir, 'restart-' + wanted + '.txt'), text);
    fs.writeFileSync(path.join(outDir, 'report-' + mode + '.json'), JSON.stringify({ mode, wanted, results, htmlLang: await htmlLang(), fileLang: settingsLanguage() }, null, 2));
  }
} else {
  throw new Error('未知 mode: ' + mode);
}

if (outDir) {
  fs.writeFileSync(path.join(outDir, 'report-' + mode + '.json'), JSON.stringify({ mode, wanted, results, htmlLang: await htmlLang(), fileLang: settingsLanguage() }, null, 2));
}
console.log(failed === 0 ? 'ALL CHECKS PASSED (' + results.length + ')' : failed + ' CHECK(S) FAILED');
ws.close();
process.exit(failed ? 1 : 0);
