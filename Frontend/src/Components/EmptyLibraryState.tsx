import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ContentType, HotkeyAction } from '../Models/types';
import { useSettings } from '../Context/SettingsContext';
import { useSelectedMenu } from '../Context/SelectedMenuContext';
import { getKeyName } from './Settings/HotkeysSection';
import { formatBufferLength } from '../Utils/ContentFormat';
import { requestSettingsSection } from '../Utils/SettingsNavigation';
import Button from './Button';
import { t } from '../i18n';

interface EmptyLibraryStateProps {
  contentType: ContentType;
  Icon: LucideIcon;
}

interface EmptyCopy {
  title: string;
  body: ReactNode;
  action?: { label: string; section: string };
}

// Explains how recordings end up on this page, using the user's own capture mode and hotkeys
export default function EmptyLibraryState({ contentType, Icon }: EmptyLibraryStateProps) {
  const settings = useSettings();
  const { setSelectedMenu } = useSelectedMenu();

  const hotkey = (action: HotkeyAction) => {
    const binding = settings.keybindings.find(
      (k) => k.action === action && k.enabled && k.keys.length > 0,
    );
    return binding ? (
      <kbd className="kbd kbd-sm text-gray-200">{binding.keys.map(getKeyName).join(' + ')}</kbd>
    ) : null;
  };

  const bufferLength = formatBufferLength(settings.replayBufferDuration);
  const recordHotkey = hotkey(HotkeyAction.ToggleRecording);
  const saveHotkey = hotkey(HotkeyAction.SaveReplayBuffer);
  const changeCaptureMode = {
    label: t('library.empty.changeCaptureMode'),
    section: 'recording',
  };

  const copy = ((): EmptyCopy => {
    switch (contentType) {
      case 'Session':
        if (settings.recordingMode === 'Buffer') {
          return {
            title: t('library.empty.noSessions'),
            body: t('library.empty.sessionInBufferMode'),
            action: changeCaptureMode,
          };
        }
        return {
          title: t('library.empty.noSessions'),
          body: (
            <>
              {settings.autoRecordGames
                ? t('library.empty.sessionAutoRecordOn')
                : t('library.empty.sessionAutoRecordOff')}
              {recordHotkey && (
                <>
                  {t('library.empty.sessionHotkeyBefore')}
                  {recordHotkey}
                  {t('library.empty.sessionHotkeyAfter')}
                </>
              )}
            </>
          ),
        };
      case 'Buffer':
        if (settings.recordingMode === 'Session' && !settings.alwaysOnReplayBuffer) {
          return {
            title: t('library.empty.noReplayBuffers'),
            body: t('library.empty.bufferOff'),
            action: changeCaptureMode,
          };
        }
        return {
          title: t('library.empty.noReplayBuffers'),
          body: saveHotkey ? (
            <>
              {t('library.empty.bufferHotkeyBefore')}
              <span className="whitespace-nowrap">{bufferLength}</span>
              {t('library.empty.bufferHotkeyMiddle')}
              {saveHotkey}
              {t('library.empty.bufferHotkeyAfter')}
            </>
          ) : (
            t('library.empty.bufferNoHotkey', { length: bufferLength })
          ),
          action: saveHotkey
            ? undefined
            : { label: t('library.empty.setUpHotkeys'), section: 'hotkey-settings' },
        };
      case 'Clip':
        return {
          title: t('library.empty.noClips'),
          body: t('library.empty.clipsGuide'),
        };
      case 'Highlight':
        if (!settings.enableAi) {
          return {
            title: t('library.empty.highlightsOff'),
            body: t('library.empty.highlightsOffGuide'),
            action: {
              label: t('library.empty.openHighlightSettings'),
              section: 'highlight-settings',
            },
          };
        }
        return {
          title: t('library.empty.noHighlights'),
          body: settings.autoGenerateHighlights
            ? t('library.empty.highlightsAutoOn')
            : t('library.empty.highlightsAutoOff'),
        };
    }
  })();

  return (
    <div className="flex flex-col items-center pt-16 text-center">
      <Icon size={40} strokeWidth={1.5} className="mb-4 text-gray-500" />
      <h2 className="text-lg font-semibold text-gray-200">{copy.title}</h2>
      <p className="max-w-md mt-2 text-sm leading-relaxed text-gray-400 text-balance">
        {copy.body}
      </p>
      {copy.action && (
        <Button
          variant="primary"
          size="sm"
          className="mt-5"
          onClick={() => {
            requestSettingsSection(copy.action!.section);
            setSelectedMenu('Settings');
          }}
        >
          {copy.action.label}
        </Button>
      )}
    </div>
  );
}
