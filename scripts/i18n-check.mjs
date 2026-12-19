#!/usr/bin/env node
/**
 * i18n 覆盖率与一致性检查（无第三方依赖）。
 * 用法：node scripts/i18n-check.mjs [--json]
 * 1) 校验前端词典分片格式、重复 key 与占位符；
 * 2) 校验源码中 t('key') 的 key 是否都存在于词典，列出未使用的词条；
 * 3) 统计各分片词条数、后端 Localization 文案类成员数；
 * 4) 输出常见的遗留英文界面文案候选（启发式，仅辅助人工复核）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const feSrc = path.join(root, 'Frontend', 'src');
const dictDir = path.join(feSrc, 'i18n', 'locales', 'zh-CN');

function walk(dir, exts, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'bin', 'obj', '.git'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, exts, out);
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(root, p).replace(/\\/g, '/');

const dictFiles = fs.readdirSync(dictDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').sort();
const entries = new Map();
const duplicates = [];
const shardStats = {};
for (const f of dictFiles) {
  const src = fs.readFileSync(path.join(dictDir, f), 'utf8');
  const shard = f.replace(/\.ts$/, '');
  const re = /^\s*(['"])([^'"]+)\1\s*:\s*(['"`])((?:\\.|(?!\3).)*)\3\s*,?\s*$/gm;
  let n = 0;
  for (const m of src.matchAll(re)) {
    const key = m[2];
    n++;
    if (entries.has(key)) duplicates.push({ key, first: entries.get(key).file, again: f });
    entries.set(key, { key, file: f, value: m[4] });
  }
  shardStats[shard] = n;
}

const sourceFiles = walk(path.join(feSrc), ['.tsx', '.ts']).filter(
  (f) => !f.includes(path.join('i18n', 'locales')) && !f.endsWith('i18n' + path.sep + 'index.ts'),
);
const used = new Map();
const missing = [];
for (const f of sourceFiles) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/\bt\(\s*['"]([A-Za-z0-9_.-]+)['"]/g)) {
    const key = m[1];
    if (!used.has(key)) used.set(key, []);
    used.get(key).push(rel(f));
    if (!entries.has(key)) missing.push({ key, file: rel(f) });
  }
}
// 通过 Record<枚举, TranslationKey> 等映射表间接引用的 key 会以普通字符串字面量出现在源码中，一并计入已使用。
const quotedKeyRefs = new Set();
for (const f of sourceFiles) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/['"]([A-Za-z0-9_.-]+)['"]/g)) {
    if (entries.has(m[1])) quotedKeyRefs.add(m[1]);
  }
}
const unused = [...entries.keys()].filter((k) => !used.has(k) && !quotedKeyRefs.has(k)).sort();

// 后端文案类统计
const locDir = path.join(root, 'Backend', 'Localization');
const backend = {};
for (const f of fs.readdirSync(locDir).filter((x) => x.endsWith('.cs')).sort()) {
  const src = fs.readFileSync(path.join(locDir, f), 'utf8');
  const members = [...src.matchAll(/public\s+(?:const\s+string|static\s+string)\s+(\w+)/g)].length;
  const zhChars = (src.match(/[\u4e00-\u9fff]/g) || []).length;
  backend[f] = { members, zhChars };
}
const locRefs = [];
for (const f of walk(path.join(root, 'Backend'), ['.cs'])) {
  const src = fs.readFileSync(f, 'utf8');
  const refs = [...src.matchAll(/\b(TrayStrings|MessageStrings|ObsStrings|MediaStrings|GameStrings|CoreStrings)\.(\w+)/g)];
  if (refs.length) locRefs.push({ file: rel(f), count: refs.length });
}

// 前端遗留英文候选（启发式）：未被 t() 包裹的 JSX 文本节点与界面属性
const residual = [];
for (const f of sourceFiles) {
  const src = fs.readFileSync(f, 'utf8');
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
    if (/\bt\(/.test(line)) return;
    if (/console\.|className=|import |from |aria-hidden|localStorage|sessionStorage|data-testid/.test(line)) return;
    for (const m of line.matchAll(/>([^<>{}]+)</g)) {
      const text = m[1].trim();
      if (!/[A-Za-z]{3,}/.test(text)) continue;
      if (/=>|&&|\|\||===|!==|[()]|;/.test(text)) continue;
      if (/^(Segra|OBS|FFmpeg|Discord|YouTube|Twitch|NVIDIA|AMD|Intel|Windows|GPU|CPU|HDR|SDR|FPS|MB|GB|Mbps|REC|AV1|HEVC)$/i.test(text)) continue;
      residual.push({ file: rel(f), line: i + 1, text: text.slice(0, 100) });
    }
    for (const m of line.matchAll(/\b(placeholder|title|aria-label|data-tip)=["']([^"']*[A-Za-z]{3,}[^"']*)["']/g)) {
      residual.push({ file: rel(f), line: i + 1, text: m[1] + '=' + m[2].slice(0, 100) });
    }
  });
}

// 占位符一致性：词条中的 {name} 应该能在引用它的调用点附近找到同名参数
const placeholderIssues = [];
for (const [key, info] of entries) {
  const names = [...info.value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
  if (!names.length) continue;
  const sites = used.get(key) || [];
  for (const site of sites) {
    const src = fs.readFileSync(path.join(root, site), 'utf8');
    const idx = src.indexOf("'" + key + "'");
    const idx2 = idx >= 0 ? idx : src.indexOf('"' + key + '"');
    const window = idx2 >= 0 ? src.slice(idx2, idx2 + 300) : '';
    for (const name of names) {
      if (!new RegExp('\\b' + name + '\\b').test(window)) placeholderIssues.push({ key, file: site, param: name });
    }
  }
}

const report = { shardStats, totalKeys: entries.size, duplicates, usedKeys: used.size, missing, unused, backend, locRefs, residualSample: residual.slice(0, 80), residualCount: residual.length, placeholderIssues };
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log('前端词典分片:', JSON.stringify(shardStats));
  console.log('词条总数:', entries.size, ' 源码引用到的 key 数:', used.size);
  console.log('重复 key:', duplicates.length, duplicates.slice(0, 10));
  console.log('缺失 key:', missing.length, missing.slice(0, 20));
  console.log('未使用词条:', unused.length, unused.slice(0, 30));
  console.log('占位符疑似不一致:', placeholderIssues.length, placeholderIssues.slice(0, 15));
  console.log('后端文案类:', JSON.stringify(backend));
  console.log('后端引用文案类的文件数:', locRefs.length);
  console.log('前端遗留英文候选行数:', residual.length);
  for (const r of residual.slice(0, 60)) console.log('  ', r.file + ':' + r.line, '|', r.text);
}
process.exitCode = missing.length || duplicates.length ? 1 : 0;
