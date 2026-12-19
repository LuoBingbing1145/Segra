/**
 * 简体中文词典总表。每个功能域一个分片文件，新增词条时写入对应分片即可。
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

export const zhCN = {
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
} as const;
