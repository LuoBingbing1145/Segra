import { useState } from 'react';
import { motion } from 'framer-motion';
import { VolumeX, Volume2, SkipBack, SkipForward, Heart } from 'lucide-react';
import { DiscordIcon } from '../icons/BrandIcons';
import WumpusOverlay from './WumpusOverlay';
import CloudBadge from '../CloudBadge';
import DropdownSelect from '../DropdownSelect';
import RangeSlider from '../RangeSlider';
import {
  AppLanguage,
  CloseButtonAction,
  Settings as SettingsType,
  StartupWindowMode,
} from '../../Models/types';
import { useAppState } from '../../Context/AppStateContext';
import { normalizeLocale, t } from '../../i18n';

// Offsets in px from the Discord icon, fanning upward
const DISCORD_HEARTS = [
  { x: -30, y: -10, scale: 0.9, rotate: -25, delay: 0.05 },
  { x: -20, y: -26, scale: 1.2, rotate: -15, delay: 0 },
  { x: -6, y: -34, scale: 0.8, rotate: -5, delay: 0.1 },
  { x: 8, y: -30, scale: 1.3, rotate: 8, delay: 0.03 },
  { x: 22, y: -24, scale: 0.9, rotate: 18, delay: 0.12 },
  { x: 32, y: -8, scale: 1.1, rotate: 28, delay: 0.07 },
];

interface PreferencesSectionProps {
  settings: SettingsType;
  updateSettings: (updates: Partial<SettingsType>) => void;
}

export default function PreferencesSection({ settings, updateSettings }: PreferencesSectionProps) {
  const appState = useAppState();
  const [draggingSoundVolume, setDraggingSoundVolume] = useState<number | null>(null);
  // Set while the Wumpus clip plays over the window; a new number restarts it
  const [wumpusRun, setWumpusRun] = useState<number | null>(null);
  // Counts the times Discord Rich Presence was switched on here, to replay the icon shake and hearts
  const [discordBurst, setDiscordBurst] = useState(0);
  const soundVolume = draggingSoundVolume ?? settings.soundEffectsVolume;

  const interfaceToggles: {
    key:
      | 'showGameBackground'
      | 'showLiveSessionCard'
      | 'showNewBadgeOnVideos'
      | 'confirmBeforeDeleting'
      | 'showAudioWaveformInTimeline'
      | 'showClipToolsOnClips'
      | 'showVideoNavigation'
      | 'showBookmarksInFullscreen';
    label: React.ReactNode;
    description: React.ReactNode;
  }[] = [
    {
      key: 'showGameBackground',
      label: (
        <>
          {t('settings.preferences.showGameCovers.label')} <CloudBadge />
        </>
      ),
      description: t('settings.preferences.showGameCovers.description'),
    },
    {
      key: 'showLiveSessionCard',
      label: t('settings.preferences.showLiveSessionCard.label'),
      description: t('settings.preferences.showLiveSessionCard.description'),
    },
    {
      key: 'showAudioWaveformInTimeline',
      label: t('settings.preferences.showAudioWaveform.label'),
      description: t('settings.preferences.showAudioWaveform.description'),
    },
    {
      key: 'showBookmarksInFullscreen',
      label: t('settings.preferences.showBookmarksInFullscreen.label'),
      description: t('settings.preferences.showBookmarksInFullscreen.description'),
    },
    {
      key: 'showNewBadgeOnVideos',
      label: t('settings.preferences.showNewBadge.label'),
      description: (
        <>
          {t('settings.preferences.showNewBadge.description.before')}
          <span className="badge badge-primary badge-xs text-base-300 mx-1 align-middle relative -top-[1.5px]">
            {t('settings.preferences.showNewBadge.badge')}
          </span>
          {t('settings.preferences.showNewBadge.description.after')}
        </>
      ),
    },
    {
      key: 'confirmBeforeDeleting',
      label: t('settings.preferences.confirmBeforeDeleting.label'),
      description: t('settings.preferences.confirmBeforeDeleting.description'),
    },
    {
      key: 'showClipToolsOnClips',
      label: t('settings.preferences.showClipTools.label'),
      description: t('settings.preferences.showClipTools.description'),
    },
    {
      key: 'showVideoNavigation',
      label: t('settings.preferences.showVideoNavigation.label'),
      description: (
        <>
          {t('settings.preferences.showVideoNavigation.description.before')}{' '}
          <SkipBack className="inline w-3.5 h-3.5 align-[-2px]" aria-hidden="true" />{' '}
          {t('settings.preferences.showVideoNavigation.description.between')}{' '}
          <SkipForward className="inline w-3.5 h-3.5 align-[-2px]" aria-hidden="true" />{' '}
          {t('settings.preferences.showVideoNavigation.description.after')}
        </>
      ),
    },
  ];

  return (
    <>
      <div className="p-4 bg-base-300 rounded-lg shadow-md border border-base-400">
        <h2 className="text-xl font-semibold mb-4">{t('settings.preferences.app.title')}</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text text-base-content">
                {t('settings.preferences.language')}
              </span>
            </label>
            <DropdownSelect
              items={[
                { value: 'en', label: 'English' },
                { value: 'zh-CN', label: '简体中文' },
              ]}
              value={normalizeLocale(settings.language)}
              onChange={(val) => updateSettings({ language: val as AppLanguage })}
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text text-base-content">
                {t('settings.preferences.runOnStartup')}
              </span>
            </label>
            <DropdownSelect
              items={[
                { value: 'Off', label: t('settings.preferences.startup.off') },
                { value: 'Minimized', label: t('settings.preferences.startup.minimized') },
                { value: 'Normal', label: t('settings.preferences.startup.normal') },
              ]}
              value={settings.runOnStartup ? settings.startupWindowMode : 'Off'}
              onChange={(val) =>
                val === 'Off'
                  ? updateSettings({ runOnStartup: false })
                  : updateSettings({
                      runOnStartup: true,
                      startupWindowMode: val as StartupWindowMode,
                    })
              }
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text text-base-content">
                {t('settings.preferences.closeButton')}
              </span>
            </label>
            <DropdownSelect
              items={[
                {
                  value: 'Minimize',
                  // Linux has no tray; launching Segra again brings the window back
                  label:
                    appState.platform === 'linux'
                      ? t('settings.preferences.closeButton.keepRunning')
                      : t('settings.preferences.closeButton.minimizeToTray'),
                },
                { value: 'Exit', label: t('settings.preferences.closeButton.closeApp') },
              ]}
              value={settings.closeButtonAction}
              onChange={(val) => updateSettings({ closeButtonAction: val as CloseButtonAction })}
            />
          </div>
        </div>

        <label className="label mt-4">
          <span className="label-text text-base-content">
            {t('settings.preferences.soundEffectsVolume')}
            {draggingSoundVolume !== null && ` (${Math.round(draggingSoundVolume * 100)}%)`}
          </span>
        </label>
        <div className="flex items-center gap-3">
          <VolumeX className="w-4 h-4 opacity-70 shrink-0" />
          <RangeSlider
            name="soundEffectsVolume"
            min="0"
            max="2"
            step="0.02"
            value={soundVolume}
            onChange={(e) => {
              setDraggingSoundVolume(parseFloat(e.target.value));
            }}
            onMouseDown={(e) => setDraggingSoundVolume(parseFloat(e.currentTarget.value))}
            onMouseUp={(e) => {
              updateSettings({ soundEffectsVolume: parseFloat(e.currentTarget.value) });
              setDraggingSoundVolume(null);
            }}
            onTouchEnd={() => {
              updateSettings({
                soundEffectsVolume: draggingSoundVolume ?? settings.soundEffectsVolume,
              });
              setDraggingSoundVolume(null);
            }}
            className="w-48"
          />
          <Volume2 className="w-4 h-4 opacity-70 shrink-0" />
        </div>

        <label className="flex items-center gap-3 cursor-pointer p-3 mt-4 bg-base-200 rounded-lg border border-base-400">
          <input
            type="checkbox"
            name="discordRichPresence"
            checked={settings.discordRichPresence}
            onChange={(e) => {
              updateSettings({ discordRichPresence: e.target.checked });
              if (!e.target.checked) return;
              setDiscordBurst((count) => count + 1);
              // WebKitGTK does not reliably keep the alpha channel of a WebM
              if (appState.platform !== 'linux') setWumpusRun((run) => (run ?? 0) + 1);
            }}
            className="checkbox checkbox-primary checkbox-sm"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 font-semibold">
              {t('settings.preferences.discord.title')}
              <span className="relative inline-flex text-white">
                <motion.span
                  key={discordBurst}
                  className="inline-flex"
                  animate={
                    discordBurst > 0 ? { scale: [1, 1.4, 1], rotate: [0, -14, 12, 0] } : undefined
                  }
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <DiscordIcon size={16} aria-hidden="true" />
                </motion.span>
                {/* Hearts fly out of the icon each time the setting is switched on */}
                {discordBurst > 0 && settings.discordRichPresence && (
                  <span
                    key={`hearts-${discordBurst}`}
                    className="pointer-events-none absolute left-1/2 top-1/2"
                    aria-hidden="true"
                  >
                    {DISCORD_HEARTS.map((heart, index) => (
                      <motion.span
                        key={index}
                        className="absolute -ml-[5px] -mt-[5px] text-red-500"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                        animate={{
                          x: heart.x,
                          y: heart.y,
                          scale: [0, heart.scale, heart.scale * 0.7],
                          opacity: [0, 1, 0],
                          rotate: heart.rotate,
                        }}
                        transition={{ duration: 0.9, delay: heart.delay, ease: 'easeOut' }}
                      >
                        <Heart size={10} fill="currentColor" />
                      </motion.span>
                    ))}
                  </span>
                )}
              </span>
            </div>
            <div className="text-sm opacity-70 mt-0.5">
              {t('settings.preferences.discord.description')}
            </div>
          </div>
        </label>
        {wumpusRun !== null && <WumpusOverlay key={wumpusRun} onDone={() => setWumpusRun(null)} />}
      </div>

      <div className="p-4 bg-base-300 rounded-lg shadow-md border border-base-400">
        <h2 className="text-xl font-semibold mb-4">{t('settings.preferences.interface.title')}</h2>
        <div className="grid grid-cols-2 gap-3">
          {interfaceToggles.map(({ key, label, description }) => (
            <label
              key={key}
              className="flex items-center gap-3 cursor-pointer p-3 bg-base-200 rounded-lg border border-base-400"
            >
              <input
                type="checkbox"
                name={key}
                checked={settings[key]}
                onChange={(e) => updateSettings({ [key]: e.target.checked })}
                className="checkbox checkbox-primary checkbox-sm"
              />
              <div>
                <div className="flex items-center gap-1 font-semibold">{label}</div>
                <div className="text-sm opacity-70 mt-0.5">{description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </>
  );
}
