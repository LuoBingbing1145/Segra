import { t } from '../i18n';

/**
 * 编码器的 friendlyName / internalEncoderId 是后端持久化与比较用的数据，不能改动；
 * 仅在显示层把软件编码器的英文友好名映射为简体中文，硬件编码器名称保持原样。
 */
export function formatEncoderName(codec: {
  internalEncoderId: string;
  friendlyName: string;
}): string {
  if (codec.internalEncoderId === 'obs_x264')
    return t('settingsRecording.video.encoder.softwareX264');
  if (codec.internalEncoderId === 'ffmpeg_openh264')
    return t('settingsRecording.video.encoder.softwareOpenH264');
  return codec.friendlyName;
}
