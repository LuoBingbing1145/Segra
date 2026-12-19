#!/usr/bin/env node
/**
 * Segra 中文版运行冒烟检查（通过 WebView2 远程调试端口，不需要额外 npm 依赖）。
 * 用法：node scripts/runtime-smoke.mjs --port 9223 --out docs/zh-CN/verification
 * 前置：启动 Segra 前设置环境变量 SEGRA_DEVTOOLS_PORT=9223。
 * 说明：脚本只读取页面文本、点击界面元素并截图，不会修改源码或用户文件。
 */
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
function arg(name, fallback) {
  const i = argv.indexOf('--' + name);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : fallback;
}
const port = arg('port', '9223');
const outDir = path.resolve(arg('out', 'docs/zh-CN/verification'));
const only = arg('only', '');
fs.mkdirSync(outDir, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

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
async function waitForPage() {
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
async function bodyText() {
  return evaluate('document.body.innerText');
}
async function clickText(text, selector = 'button, [role="button"], a, label, summary') {
  const ok = await evaluate(
    '(() => {' +
      'const want = ' + JSON.stringify(text) + ';' +
      'const els = [...document.querySelectorAll(' + JSON.stringify(selector) + ')];' +
      'const el = els.find((e) => (e.innerText || e.getAttribute("aria-label") || "").trim() === want) || els.find((e) => (e.innerText || e.getAttribute("aria-label") || "").trim().includes(want));' +
      'if (!el) return false;' +
      'el.scrollIntoView({ block: "center" });' +
      'const opts = { bubbles: true, cancelable: true, view: window };' +
      'el.dispatchEvent(new MouseEvent("mousedown", opts));' +
      'el.dispatchEvent(new MouseEvent("mouseup", opts));' +
      'el.dispatchEvent(new MouseEvent("click", opts));' +
      'return true;' +
      '})()',
  );
  await sleep(800);
  return ok;
}
/** 关闭当前打开的对话框（点弹窗内的 ✕ 或关闭按钮），不向后端发送任何确认。 */
async function dismissDialogs(maxRounds = 4) {
  let closedAny = false;
  for (let i = 0; i < maxRounds; i++) {
    const closed = await evaluate(
      '(() => { const d = document.querySelector("dialog[open]"); if (!d) return false;' +
        'const btn = [...d.querySelectorAll("button")].find((b) => (b.innerText || "").trim() === "✕" || (b.getAttribute("aria-label") || "").includes("关闭") || (b.innerText || "").trim() === "关闭");' +
        'if (btn) { btn.click(); return true; } d.close(); return true; })()',
    );
    if (!closed) break;
    closedAny = true;
    await sleep(700);
  }
  return closedAny;
}
const results = [];
async function shot(name) {
  const text = await bodyText();
  const png = await cdp('Page.captureScreenshot', { format: 'png' });
  const file = path.join(outDir, name + '.png');
  fs.writeFileSync(file, Buffer.from(png.data, 'base64'));
  fs.writeFileSync(path.join(outDir, name + '.txt'), text, 'utf8');
  const zh = (text.match(/[\u4e00-\u9fff]/g) || []).length;
  const dialogOpen = await evaluate('!!document.querySelector("dialog[open]")');
  results.push({ name, chars: text.length, zhChars: zh, dialogOpen, screenshot: file });
  console.log('已采集 ' + name + '：文本 ' + text.length + ' 字符，中文 ' + zh + ' 字符' + (dialogOpen ? '（有对话框）' : ''));
  return text;
}

await cdp('Runtime.enable');
await cdp('Page.enable');
await waitForPage();
await sleep(2500);

// 首次启动可能出现后端触发的恢复提示/状态弹窗：记录后关闭，不提交任何恢复/删除选择。
await shot('00-initial-state');
if (await dismissDialogs()) {
  console.log('已关闭初始对话框（未向后端提交任何确认）');
  await sleep(800);
  await shot('00b-after-dismiss');
}

const navSteps = [
  ['02-nav-full-sessions', '完整录制'],
  ['03-nav-replay-buffer', '回放缓冲'],
  ['04-nav-clips', '剪辑'],
  ['05-nav-highlights', '精彩集锦'],
  ['06-settings', '设置'],
];
if (!only || only === 'nav') {
  for (const [name, label] of navSteps) {
    await dismissDialogs(1);
    const ok = await clickText(label, 'button');
    if (!ok) console.log('警告：未找到导航 ' + label);
    await sleep(900);
    await shot(name);
  }
}

const settingsSections = ['账号', '录制', '剪辑', '存储', '游戏', '偏好设置', '高级'];
if (!only || only === 'settings') {
  await dismissDialogs(1);
  await clickText('设置', 'button');
  await sleep(1200);
  let i = 7;
  for (const section of settingsSections) {
    const ok = await clickText(section, 'nav button');
    if (!ok) console.log('警告：未找到设置分组按钮 ' + section);
    await sleep(1100);
    await shot(String(i).padStart(2, '0') + '-settings-' + section);
    i++;
  }
  // 滚动到“游戏”分组并尝试打开“添加游戏”弹窗（只打开查看后关闭，不保存）。
  await clickText('游戏', 'nav button');
  await sleep(900);
  const opened = await clickText('添加自定义游戏');
  if (opened) {
    await sleep(1500);
    await shot('20-modal-add-game');
    await dismissDialogs(2);
    await sleep(500);
  } else {
    console.log('提示：未找到“添加游戏”按钮（可能不在可视区域或名称不同）');
  }
}

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(results, null, 2), 'utf8');
console.log('完成，采集 ' + results.length + ' 项，输出目录：' + outDir);
ws.close();
process.exit(0);
