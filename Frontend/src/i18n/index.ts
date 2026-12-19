/**
 * 轻量界面本地化入口。
 *
 * 界面默认显示简体中文：所有用户可见文案以语义化的 key 存放到 locales/zh-CN 下的分片词典中，
 * 组件通过 t('命名空间.key') 取值，不再在 JSX/逻辑里散落硬编码英文。
 * 内部标识、枚举值、JSON 字段、WebSocket 方法名、存储键与样式类名一律不经过 t()。
 */
import { zhCN } from './locales/zh-CN';

export type TranslationKey = keyof typeof zhCN;
export type TranslationParams = Record<string, string | number>;

/**
 * 翻译界面文案。模板中的 {name} 占位符会用 params 中同名参数替换；
 * 缺少词条时返回 key 本身，便于开发阶段发现遗漏。
 */
export function t(key: TranslationKey, params?: TranslationParams): string {
  const template: string = zhCN[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
  );
}

export { zhCN };
