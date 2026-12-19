/**
 * 轻量界面本地化入口（英文 / 简体中文，运行时即时切换）。
 *
 * - 界面文案按语义 key 存放到 locales/en 与 locales/zh-CN 下的分片词典。
 * - 当前语言由 `setLocale` 更新并通知订阅者；App 根组件通过 `useLocale()` 订阅，
 *   切换后整棵界面树立即重新渲染，无需重启或刷新。
 * - 默认语言为英文（DEFAULT_LOCALE = 'en'）；设置里的 language 字段决定实际语言。
 * - 内部标识、枚举值、JSON 字段、WebSocket 方法名、存储键与样式类名一律不经过 t()。
 */
import { useSyncExternalStore } from 'react';
import { en } from './locales/en';
import { zhCN } from './locales/zh-CN';

export type Locale = 'en' | 'zh-CN';
export type TranslationKey = keyof typeof en;
export type TranslationParams = Record<string, string | number>;

export const DEFAULT_LOCALE: Locale = 'en';

const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  en,
  'zh-CN': zhCN,
};

let currentLocale: Locale = DEFAULT_LOCALE;
const listeners = new Set<() => void>();

/** 把外部传入（设置字段、缓存）的语言值规范为受支持的语言，未知值回退英文。 */
export function normalizeLocale(value: unknown): Locale {
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'zh-cn' || normalized === 'zh') return 'zh-CN';
  }
  return DEFAULT_LOCALE;
}

export function getLocale(): Locale {
  return currentLocale;
}

function syncDocumentLang(locale: Locale): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
}

/**
 * 切换界面语言并通知所有订阅组件重新渲染；同语言重复调用不会触发重渲染。
 * 只改变显示语言，不改任何业务状态。
 */
export function setLocale(locale: string | null | undefined): void {
  const next = normalizeLocale(locale);
  if (next === currentLocale) {
    syncDocumentLang(next);
    return;
  }
  currentLocale = next;
  syncDocumentLang(next);
  listeners.forEach((listener) => listener());
}

export function subscribeLocale(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** React Hook：订阅当前语言，语言变化时触发所在组件重新渲染。 */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribeLocale, getLocale, getLocale);
}

/**
 * 翻译界面文案。模板中的 {name} 占位符会用 params 中同名参数替换；
 * 当前语言缺少词条时回退英文词典，再缺少时返回 key 本身，便于开发阶段发现遗漏。
 */
export function t(key: TranslationKey, params?: TranslationParams): string {
  const template: string =
    dictionaries[currentLocale][key] ?? dictionaries[DEFAULT_LOCALE][key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
  );
}

/** 模块加载时把 HTML lang 同步为当前界面语言（默认英文）；之后随 setLocale 更新。 */
if (typeof document !== 'undefined') {
  syncDocumentLang(currentLocale);
}

export { en, zhCN };
