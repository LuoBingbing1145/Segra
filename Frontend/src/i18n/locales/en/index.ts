/**
 * English dictionary (default language). Each shard mirrors the same-named zh-CN shard key-for-key.
 * The satisfies check makes any missing key a compile-time error; the reverse direction is enforced
 * by Record<TranslationKey, string> in ../index.ts (every en key must exist in zh-CN as well).
 */
import { common } from './common';
import { navigation } from './navigation';
import { settingsGeneral } from './settingsGeneral';
import { settingsRecording } from './settingsRecording';
import { settingsLibrary } from './settingsLibrary';
import { settingsGames } from './settingsGames';
import { library } from './library';
import { cards } from './cards';
import { video } from './video';
import { audio } from './audio';
import { auth } from './auth';
import { misc } from './misc';
import type { zhCN } from '../zh-CN';

export const en = {
  ...common,
  ...navigation,
  ...settingsGeneral,
  ...settingsRecording,
  ...settingsLibrary,
  ...settingsGames,
  ...library,
  ...cards,
  ...video,
  ...audio,
  ...auth,
  ...misc,
} satisfies Record<keyof typeof zhCN, string>;
