#!/usr/bin/env node
/**
 * 双语词典（en / zh-CN）覆盖率与一致性检查（无第三方依赖）。
 * 用法：node scripts/i18n-check.mjs [--json]
 * 1) 校验两侧词典分片格式、key 集合、重复 key 与占位符是否一一对应；
 * 2) 校验源码中 t('key') 的 key 是否都存在于两侧词典，列出未使用的词条；
 * 3) 统计各分片词条数、后端 Localization 文案类成员数与 AppLocale.Get 使用数；
 * 4) 输出常见的遗留英文界面文案候选（启发式，仅辅助人工复核）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const feSrc = path.join(root, 'Frontend', 'src');
const zhDir = path.join(feSrc, 'i18n', 'locales', 'zh-CN');
const enDir = path.join(feSrc, 'i18n', 'locales', 'en');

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

function readDict(dir) {
  const entries = new Map();
  const duplicates = [];
  const shardStats = {};
  if (!fs.existsSync(dir)) return { entries, duplicates, shardStats, files: [] };
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').sort();
  for (const f of files) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const shard = f.replace(/\.ts$/, '');
    const re = /^\s*(['"])([^'"]+)\1\s*:\s*(['"`])((?:\\.|(?!\3).)*)\3\s*,?\s*$/gm;
    let n = 0;
    for (const m of src.matchAll(re)) {
      const key = m[2];
      const value = m[4].replace(/\\(['"`\\])/g, '$1');
      n++;
      if (entries.has(key)) duplicates.push({ key, first: entries.get(key).file, again: f });
      entries.set(key, { key, file: f, value });
    }
    shardStats[shard] = n;
  }
  return { entries, duplicates, shardStats, files };
}

const zh = readDict(zhDir);
const en = readDict(enDir);

const missingInEn = [...zh.entries.keys()].filter((k) => !en.entries.has(k)).sort();
const missingInZh = [...en.entries.keys()].filter((k) => !zh.entries.has(k)).sort();
const placeholders = (v) => [...v.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const placeholderMismatches = [];
for (const [key, z] of zh.entries) {
  const e = en.entries.get(key);
  if (!e) continue;
  const pz = placeholders(z.value).join(',');
  const pe = placeholders(e.value).join(',');
  if (pz !== pe) placeholderMismatches.push({ key, zh: pz, en: pe });
}
const shardKeyMismatch = [];
for (const shard of Object.keys(zh.shardStats)) {
  const zhKeys = [...zh.entries.values()].filter((v) => v.file === shard + '.ts').map((v) => v.key);
  const enKeys = [...en.entries.values()].filter((v) => v.file === shard + '.ts').map((v) => v.key);
  if (zhKeys.length !== enKeys.length || zhKeys.some((k, i) => enKeys[i] !== k)) {
    shardKeyMismatch.push({ shard, zh: zhKeys.length, en: enKeys.length });
  }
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
    if (!zh.entries.has(key)) missing.push({ key, file: rel(f) });
  }
}
const quotedKeyRefs = new Set();
for (const f of sourceFiles) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/['"]([A-Za-z0-9_.-]+)['"]/g)) {
    if (zh.entries.has(m[1]) || en.entries.has(m[1])) quotedKeyRefs.add(m[1]);
  }
}
const unused = [...new Set([...zh.entries.keys(), ...en.entries.keys()])]
  .filter((k) => !used.has(k) && !quotedKeyRefs.has(k))
  .sort();

// 后端文案类统计
const locDir = path.join(root, 'Backend', 'Localization');
const backend = {};
for (const f of fs.readdirSync(locDir).filter((x) => x.endsWith('.cs') && x !== 'AppLocale.cs').sort()) {
  const src = fs.readFileSync(path.join(locDir, f), 'utf8');
  const members = [...src.matchAll(/public\s+(?:const\s+string|static\s+string)\s+(\w+)/g)].length;
  const appLocaleGet = [...src.matchAll(/AppLocale\.Get\(/g)].length;
  backend[f] = { members, appLocaleGet };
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

const report = {
  zhShardStats: zh.shardStats,
  enShardStats: en.shardStats,
  totalKeysZh: zh.entries.size,
  totalKeysEn: en.entries.size,
  duplicatesZh: zh.duplicates,
  duplicatesEn: en.duplicates,
  usedKeys: used.size,
  missingInZh: missing,
  missingInEn,
  missingInZhDictionaryOnly: missingInZh,
  shardKeyMismatch,
  placeholderMismatches,
  unused,
  backend,
  locRefs,
  residualSample: residual.slice(0, 80),
  residualCount: residual.length,
};

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log('zh-CN 词典分片:', JSON.stringify(zh.shardStats));
  console.log('en 词典分片:', JSON.stringify(en.shardStats));
  console.log('词条总数 zh-CN:', zh.entries.size, ' en:', en.entries.size, ' 源码引用到的 key 数:', used.size);
  console.log('重复 key zh-CN:', zh.duplicates.length, zh.duplicates.slice(0, 10));
  console.log('重复 key en:', en.duplicates.length, en.duplicates.slice(0, 10));
  console.log('中文缺词条:', missing.length, missing.slice(0, 20));
  console.log('英文缺词条 (missingInEn):', missingInEn.length, missingInEn.slice(0, 40));
  console.log('英文多出词条 (missingInZh):', missingInZh.length, missingInZh.slice(0, 20));
  console.log('分片 key 不一致:', shardKeyMismatch);
  console.log('中英占位符不一致:', placeholderMismatches.length, placeholderMismatches.slice(0, 20));
  console.log('未使用词条:', unused.length, unused.slice(0, 30));
  console.log('后端文案类:', JSON.stringify(backend));
  console.log('后端引用文案类的文件数:', locRefs.length);
  console.log('前端遗留英文候选行数:', residual.length);
}
process.exitCode =
  missing.length || zh.duplicates.length || en.duplicates.length || missingInEn.length || missingInZh.length || shardKeyMismatch.length || placeholderMismatches.length
    ? 1
    : 0;
