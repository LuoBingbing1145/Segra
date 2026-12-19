import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DropdownSelect from '../DropdownSelect';
import BitrateInput from './BitrateInput';
import EncoderVendorIcon, { getEncoderVendor } from '../EncoderVendorIcon';
import MonitorBrandIcon from '../MonitorBrandIcon';
import { Settings as SettingsType, VideoQualityPreset, GpuVendor } from '../../Models/types';
import { sendMessageToBackend } from '../../Utils/MessageUtils';
import { clampInt } from '../../Utils/NumberUtils';
import { useAppState } from '../../Context/AppStateContext';
import HevcExtensionWarning, { isHevcEncoder } from '../HevcExtensionWarning';
import {
  usePendingRecordingSettings,
  RECORDING_SETTING_GROUPS,
} from '../../Hooks/usePendingRecordingSettings';
import { t } from '../../i18n';
import { formatEncoderName } from '../../Utils/EncoderDisplay';

interface VideoSettingsSectionProps {
  settings: SettingsType;
  updateSettings: (updates: Partial<SettingsType>) => void;
}

export default function VideoSettingsSection({
  settings,
  updateSettings,
}: VideoSettingsSectionProps) {
  const appState = useAppState();
  const getSecondaryGpuLabel = (encoderId: string) => {
    const vendor = getEncoderVendor(encoderId);
    if (!vendor || appState.gpuVendor === GpuVendor.Unknown || vendor === appState.gpuVendor) {
      return null;
    }
    return appState.integratedGpuVendors?.includes(vendor)
      ? t('settingsRecording.video.integratedGpu')
      : t('settingsRecording.video.secondaryGpu');
  };
  const hasHdrDisplay = appState.displays.some((d) => d.isHdr);
  const [localReplayBufferDuration, setLocalReplayBufferDuration] = useState<string>(
    String(settings.replayBufferDuration),
  );
  const [localReplayBufferMaxSize, setLocalReplayBufferMaxSize] = useState<string>(
    String(settings.replayBufferMaxSize),
  );
  const [localCrfValue, setLocalCrfValue] = useState<string>(String(settings.crfValue));
  const [localCqLevel, setLocalCqLevel] = useState<string>(String(settings.cqLevel));

  useEffect(() => {
    setLocalReplayBufferDuration(String(settings.replayBufferDuration));
  }, [settings.replayBufferDuration]);

  useEffect(() => {
    setLocalReplayBufferMaxSize(String(settings.replayBufferMaxSize));
  }, [settings.replayBufferMaxSize]);

  useEffect(() => {
    setLocalCrfValue(String(settings.crfValue));
  }, [settings.crfValue]);

  useEffect(() => {
    setLocalCqLevel(String(settings.cqLevel));
  }, [settings.cqLevel]);
  const hasPendingChanges = usePendingRecordingSettings(RECORDING_SETTING_GROUPS.video);

  const handlePresetChange = (preset: VideoQualityPreset) => {
    sendMessageToBackend('ApplyVideoPreset', { preset });
  };

  const monitorSelectionField = appState.usesScreenSharePicker ? (
    <div className="form-control w-full">
      <label className="label text-base-content px-0 !block">
        <span className="label-text">{t('settingsRecording.video.screen')}</span>
      </label>
      <div className="input input-bordered bg-base-200 w-full flex items-center justify-between gap-2 pr-1.5">
        <span className="truncate font-medium">
          {settings.pipeWireRestoreToken
            ? t('settingsRecording.video.pickedInScreenShareDialog')
            : t('settingsRecording.video.asksOnNextRecording')}
        </span>
        <button
          className="btn btn-sm border-base-400 bg-base-300 hover:bg-base-100 font-semibold shrink-0"
          disabled={!settings.pipeWireRestoreToken}
          onClick={() => sendMessageToBackend('ResetScreenSelection')}
        >
          {t('settingsRecording.video.changeScreen')}
        </button>
      </div>
      <div className="mt-1 px-1 text-xs opacity-70 leading-snug">
        {t('settingsRecording.video.screenUsage')}
      </div>
    </div>
  ) : (
    <div className="form-control">
      <label className="label">
        <span className="label-text text-base-content">
          {t('settingsRecording.video.monitorSelection')}
        </span>
      </label>
      <DropdownSelect
        items={[
          { value: 'Automatic', label: t('settingsRecording.video.automatic') },
          ...appState.displays.map((d, i) => {
            const hasDuplicateName = appState.displays.some(
              (other, j) => j !== i && other.deviceName === d.deviceName,
            );
            const primaryLabel = d.isPrimary ? t('settingsRecording.video.primaryDisplay') : '';
            const label = hasDuplicateName
              ? `${t('settingsRecording.video.displayWithIndex', { name: d.deviceName, index: i + 1 })}${primaryLabel}`
              : `${d.deviceName}${primaryLabel}`;
            return {
              value: d.deviceId,
              label: (
                <span className="flex items-center gap-2">
                  <MonitorBrandIcon display={d} />
                  {label}
                </span>
              ),
            };
          }),
        ]}
        value={settings.selectedDisplay?.deviceId || 'Automatic'}
        onChange={(val) =>
          updateSettings({
            selectedDisplay:
              val === 'Automatic' ? undefined : appState.displays.find((d) => d.deviceId === val),
          })
        }
      />
      <div className="mt-1 px-1 text-xs opacity-70 leading-snug">
        {t('settingsRecording.video.screenUsage')}
      </div>
    </div>
  );

  return (
    <div className="p-4 bg-base-300 rounded-lg shadow-md border border-base-400">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-semibold">{t('settingsRecording.video.title')}</h2>
        {hasPendingChanges && (
          <span className="text-xs text-warning">
            {t('settingsRecording.appliesToNextRecording')}
          </span>
        )}
      </div>

      {/* Quality Preset Selector */}
      <div className="mb-4">
        <div className="grid grid-cols-4 gap-3">
          <div
            className={`bg-base-200 p-3 rounded-lg flex flex-col items-center justify-center transition-all transition-200 border ${
              settings.videoQualityPreset === 'low' ? 'border-primary' : 'border-base-400'
            } cursor-pointer hover:bg-base-300`}
            onClick={() => handlePresetChange('low')}
          >
            <div className="text-sm font-semibold">{t('settingsRecording.video.preset.low')}</div>
            <div className="text-xs opacity-70 mt-1">720p • 30fps</div>
          </div>
          <div
            className={`bg-base-200 p-3 rounded-lg flex flex-col items-center justify-center transition-all transition-200 border ${
              settings.videoQualityPreset === 'standard' ? 'border-primary' : 'border-base-400'
            } cursor-pointer hover:bg-base-300`}
            onClick={() => handlePresetChange('standard')}
          >
            <div className="text-sm font-semibold">
              {t('settingsRecording.video.preset.standard')}
            </div>
            <div className="text-xs opacity-70 mt-1">1080p • 60fps</div>
          </div>
          <div
            className={`bg-base-200 p-3 rounded-lg flex flex-col items-center justify-center transition-all transition-200 border ${
              settings.videoQualityPreset === 'high' ? 'border-primary' : 'border-base-400'
            } cursor-pointer hover:bg-base-300`}
            onClick={() => handlePresetChange('high')}
          >
            <div className="text-sm font-semibold">{t('settingsRecording.video.preset.high')}</div>
            <div className="text-xs opacity-70 mt-1">
              {appState.maxDisplayHeight >= 1440 ? '1440p' : '1080p'} • 60fps
            </div>
          </div>
          <div
            className={`bg-base-200 p-3 rounded-lg flex flex-col items-center justify-center transition-all transition-200 border ${
              settings.videoQualityPreset === 'custom' ? 'border-primary' : 'border-base-400'
            } cursor-pointer hover:bg-base-300`}
            onClick={() => handlePresetChange('custom')}
          >
            <div className="text-sm font-semibold">
              {t('settingsRecording.video.preset.custom')}
            </div>
            <div className="text-xs opacity-70 mt-1">
              {t('settingsRecording.video.preset.customHint')}
            </div>
          </div>
        </div>
      </div>

      {/* Replay Buffer Settings - Only show when a replay buffer is in use */}
      <AnimatePresence initial={false}>
        {(settings.recordingMode === 'Buffer' ||
          settings.recordingMode === 'Hybrid' ||
          settings.alwaysOnReplayBuffer) && (
          <motion.div
            className="bg-base-300"
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: 'fit-content',
              transition: {
                duration: 0.3,
                height: { type: 'spring', stiffness: 300, damping: 30 },
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                duration: 0.2,
              },
            }}
            style={{ overflow: 'visible' }}
          >
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.2 } }}
            >
              {/* Buffer Duration */}
              <div className="form-control w-full">
                <label
                  htmlFor="replayBufferDuration"
                  className="label text-base-content px-0 !block"
                >
                  <span className="label-text">{t('settingsRecording.video.bufferDuration')}</span>
                </label>
                <div className="relative w-full">
                  <input
                    id="replayBufferDuration"
                    type="number"
                    name="replayBufferDuration"
                    value={localReplayBufferDuration}
                    onChange={(e) => setLocalReplayBufferDuration(e.target.value)}
                    onBlur={() => {
                      const val = clampInt(localReplayBufferDuration, 5, 600, 30);
                      setLocalReplayBufferDuration(String(val));
                      updateSettings({ replayBufferDuration: val });
                    }}
                    min="5"
                    max="600"
                    className="input input-bordered bg-base-200 disabled:bg-base-200 disabled:input-bordered disabled:opacity-80 w-full pr-12 outline-none focus:border-base-400"
                  />
                  <span className="absolute inset-y-0 right-3 flex items-center text-sm opacity-60 pointer-events-none">
                    {t('settingsRecording.video.secondsUnit')}
                  </span>
                </div>
              </div>

              {/* Buffer Max Size */}
              <div className="form-control w-full">
                <label
                  htmlFor="replayBufferMaxSize"
                  className="label text-base-content px-0 !block"
                >
                  <span className="label-text">{t('settingsRecording.video.bufferMaxSize')}</span>
                </label>
                <div className="relative w-full">
                  <input
                    id="replayBufferMaxSize"
                    type="number"
                    name="replayBufferMaxSize"
                    value={localReplayBufferMaxSize}
                    onChange={(e) => setLocalReplayBufferMaxSize(e.target.value)}
                    onBlur={() => {
                      const val = clampInt(localReplayBufferMaxSize, 100, 5000, 1000);
                      setLocalReplayBufferMaxSize(String(val));
                      updateSettings({ replayBufferMaxSize: val });
                    }}
                    min="100"
                    max="5000"
                    className="input input-bordered bg-base-200 disabled:bg-base-200 disabled:input-bordered disabled:opacity-80 w-full pr-12 outline-none focus:border-base-400"
                  />
                  <span className="absolute inset-y-0 right-3 flex items-center text-sm opacity-60 pointer-events-none">
                    MB
                  </span>
                </div>
              </div>

              <label className="col-span-2 flex items-center gap-3 cursor-pointer p-3 bg-base-200 rounded-lg border border-base-400">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                  checked={settings.clearReplayBufferAfterSave}
                  onChange={(e) => updateSettings({ clearReplayBufferAfterSave: e.target.checked })}
                />
                <div>
                  <div className="font-semibold">
                    {t('settingsRecording.video.clearAfterSave.title')}
                  </div>
                  <div className="text-sm opacity-70 mt-0.5">
                    {t('settingsRecording.video.clearAfterSave.description')}
                  </div>
                </div>
              </label>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Advanced Settings - Only show when Custom preset is selected */}
      <AnimatePresence initial={false}>
        {settings.videoQualityPreset === 'custom' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: 'fit-content',
              transition: {
                duration: 0.3,
                height: { type: 'spring', stiffness: 300, damping: 30 },
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                duration: 0.2,
              },
            }}
            style={{ overflow: 'visible' }}
          >
            <div className="grid grid-cols-2 gap-4 pb-1 mt-4">
              {/* Resolution */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base-content">
                    {t('settingsRecording.video.resolution')}
                  </span>
                </label>
                <DropdownSelect
                  items={[
                    { value: '720p', label: '720p' },
                    { value: '1080p', label: '1080p' },
                    ...(appState.maxDisplayHeight >= 1440
                      ? [{ value: '1440p', label: '1440p' }]
                      : []),
                    ...(appState.maxDisplayHeight >= 2160 ? [{ value: '4K', label: '4K' }] : []),
                  ]}
                  value={settings.resolution}
                  onChange={(val) =>
                    updateSettings({ resolution: val as '720p' | '1080p' | '1440p' | '4K' })
                  }
                />
              </div>

              {/* Frame Rate */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base-content">
                    {t('settingsRecording.video.frameRate')}
                  </span>
                </label>
                <DropdownSelect
                  items={[24, 30, 60, 120, 144].map((v) => ({
                    value: String(v),
                    label: `${v} FPS`,
                  }))}
                  value={String(settings.frameRate)}
                  onChange={(val) => updateSettings({ frameRate: Number(val) })}
                />
              </div>

              {/* Rate Control */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base-content">
                    {t('settingsRecording.video.rateControl')}
                  </span>
                </label>
                <DropdownSelect
                  items={[
                    { value: 'CBR', label: t('settingsRecording.video.rateControl.cbr') },
                    { value: 'VBR', label: t('settingsRecording.video.rateControl.vbr') },
                    ...(settings.encoder === 'cpu'
                      ? [
                          {
                            value: 'CRF',
                            label: t('settingsRecording.video.rateControl.crf'),
                          },
                        ]
                      : []),
                    ...(settings.encoder !== 'cpu'
                      ? [
                          {
                            value: 'CQP',
                            label: t('settingsRecording.video.rateControl.cqp'),
                          },
                        ]
                      : []),
                  ]}
                  value={settings.rateControl}
                  onChange={(val) => updateSettings({ rateControl: val })}
                />
              </div>

              {/* Bitrate (for CBR) */}
              {settings.rateControl === 'CBR' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text text-base-content">
                      {t('settingsRecording.video.bitrate')}
                    </span>
                  </label>
                  <BitrateInput
                    value={settings.bitrate}
                    onChange={(bitrate) => updateSettings({ bitrate })}
                  />
                </div>
              )}

              {/* VBR Min/Max Bitrate */}
              {settings.rateControl === 'VBR' && (
                <>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text text-base-content">
                        {t('settingsRecording.video.minBitrate')}
                      </span>
                    </label>
                    <BitrateInput
                      value={settings.minBitrate}
                      onChange={(min) =>
                        updateSettings({
                          minBitrate: min,
                          maxBitrate: Math.max(min, settings.maxBitrate),
                        })
                      }
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text text-base-content">
                        {t('settingsRecording.video.maxBitrate')}
                      </span>
                    </label>
                    <BitrateInput
                      value={settings.maxBitrate}
                      onChange={(max) =>
                        updateSettings({
                          maxBitrate: max,
                          minBitrate: Math.min(max, settings.minBitrate),
                        })
                      }
                    />
                  </div>
                </>
              )}

              {/* CRF Value (for CRF) */}
              {settings.rateControl === 'CRF' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text text-base-content">
                      {t('settingsRecording.video.crfValue')}
                    </span>
                  </label>
                  <div className="relative w-full">
                    <input
                      type="number"
                      name="crfValue"
                      value={localCrfValue}
                      onChange={(e) => setLocalCrfValue(e.target.value)}
                      onBlur={() => {
                        const val = clampInt(localCrfValue, 0, 51, 23);
                        setLocalCrfValue(String(val));
                        updateSettings({ crfValue: val });
                      }}
                      min="0"
                      max="51"
                      className="input input-bordered bg-base-200 disabled:bg-base-200 disabled:opacity-80 w-full pr-14 outline-none focus:border-base-400"
                    />
                    <span className="absolute inset-y-0 right-3 flex items-center text-sm opacity-60 pointer-events-none">
                      0-51
                    </span>
                  </div>
                </div>
              )}

              {/* CQ Level (for CQP) */}
              {settings.rateControl === 'CQP' && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text text-base-content">
                      {t('settingsRecording.video.cqLevel')}
                    </span>
                  </label>
                  <div className="relative w-full">
                    <input
                      type="number"
                      name="cqLevel"
                      value={localCqLevel}
                      onChange={(e) => setLocalCqLevel(e.target.value)}
                      onBlur={() => {
                        const val = clampInt(localCqLevel, 0, 30, 20);
                        setLocalCqLevel(String(val));
                        updateSettings({ cqLevel: val });
                      }}
                      min="0"
                      max="30"
                      className="input input-bordered bg-base-200 disabled:bg-base-200 disabled:opacity-80 w-full pr-14 outline-none focus:border-base-400"
                    />
                    <span className="absolute inset-y-0 right-3 flex items-center text-sm opacity-60 pointer-events-none">
                      0-30
                    </span>
                  </div>
                </div>
              )}

              {/* Encoder */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base-content">
                    {t('settingsRecording.video.encoder')}
                  </span>
                </label>
                <DropdownSelect
                  items={[
                    { value: 'gpu', label: 'GPU' },
                    { value: 'cpu', label: 'CPU' },
                  ]}
                  value={settings.encoder}
                  onChange={(val) => updateSettings({ encoder: val as 'gpu' | 'cpu' })}
                />
              </div>

              {/* Codec */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base-content">
                    {t('settingsRecording.video.codec')}
                  </span>
                </label>
                <DropdownSelect
                  items={appState.codecs
                    .filter((codec) =>
                      settings.encoder === 'gpu'
                        ? codec.isHardwareEncoder
                        : !codec.isHardwareEncoder,
                    )
                    .sort((a, b) => {
                      const priorityOrder = ['nvenc', 'amf', 'qsv', 'obs_x264'];
                      const rank = (id: string) => {
                        const index = priorityOrder.findIndex((p) => id.includes(p));
                        return index === -1 ? priorityOrder.length : index;
                      };
                      return rank(a.internalEncoderId) - rank(b.internalEncoderId);
                    })
                    .map((codec) => {
                      const secondaryGpuLabel = getSecondaryGpuLabel(codec.internalEncoderId);
                      return {
                        value: codec.internalEncoderId,
                        label: (
                          <span className="flex items-center gap-2">
                            <EncoderVendorIcon
                              encoderId={codec.internalEncoderId}
                              isHardware={codec.isHardwareEncoder}
                            />
                            {formatEncoderName(codec)}
                            {secondaryGpuLabel && (
                              <span
                                className="text-xs font-normal text-base-content/50"
                                title={t('settingsRecording.video.secondaryGpuTooltip')}
                              >
                                {secondaryGpuLabel}
                              </span>
                            )}
                          </span>
                        ),
                      };
                    })}
                  value={
                    appState.codecs.find(
                      (c) => c.internalEncoderId === settings.codec?.internalEncoderId,
                    )?.internalEncoderId
                  }
                  onChange={(val) =>
                    updateSettings({
                      codec: appState.codecs.find((c) => c.internalEncoderId === val),
                    })
                  }
                  disabled={appState.codecs.length === 0}
                />
              </div>

              {monitorSelectionField}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {settings.videoQualityPreset !== 'custom' && (
        <div className="grid grid-cols-2 gap-4 mt-3">{monitorSelectionField}</div>
      )}

      {isHevcEncoder(settings.codec?.internalEncoderId) && (
        <HevcExtensionWarning className="mt-3" />
      )}

      <div className="flex flex-col gap-3 mt-3">
        <label className="flex items-center gap-3 cursor-pointer p-3 bg-base-200 rounded-lg border border-base-400">
          <input
            type="checkbox"
            checked={settings.stretch4By3}
            onChange={(e) => updateSettings({ stretch4By3: e.target.checked })}
            className="checkbox checkbox-primary checkbox-sm"
          />
          <div>
            <div className="font-semibold">{t('settingsRecording.video.stretch.title')}</div>
            <div className="text-sm opacity-70 mt-0.5">
              {t('settingsRecording.video.stretch.description')}
            </div>
          </div>
        </label>

        {/* Only shown when at least one display is in HDR mode */}
        {hasHdrDisplay && (
          <label className="flex items-center gap-3 cursor-pointer p-3 bg-base-200 rounded-lg border border-base-400">
            <input
              type="checkbox"
              checked={settings.enableHdr}
              onChange={(e) => updateSettings({ enableHdr: e.target.checked })}
              className="checkbox checkbox-primary checkbox-sm"
            />
            <div>
              <div className="font-semibold">{t('settingsRecording.video.hdr.title')}</div>
              <div className="text-sm opacity-70 mt-0.5">
                {t('settingsRecording.video.hdr.description')}
              </div>
            </div>
          </label>
        )}

        {settings.videoQualityPreset === 'custom' &&
          appState.platform !== 'linux' &&
          appState.gpuVendor !== GpuVendor.Intel && (
            <label className="flex items-center gap-3 cursor-pointer p-3 bg-base-200 rounded-lg border border-base-400">
              <input
                type="checkbox"
                checked={settings.gpuPriority === 'Realtime'}
                onChange={(e) =>
                  updateSettings({ gpuPriority: e.target.checked ? 'Realtime' : 'High' })
                }
                className="checkbox checkbox-primary checkbox-sm"
              />
              <div>
                <div className="font-semibold">
                  {t('settingsRecording.video.gpuPriority.title')}
                </div>
                <div className="text-sm opacity-70 mt-0.5">
                  {t('settingsRecording.video.gpuPriority.description')}
                </div>
              </div>
            </label>
          )}
      </div>
    </div>
  );
}
