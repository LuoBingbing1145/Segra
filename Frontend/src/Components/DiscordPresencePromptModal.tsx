import { DiscordIcon } from './icons/BrandIcons';
import Button from './Button';
import DiscordPresencePreview from './DiscordPresencePreview';
import { t } from '../i18n';

interface DiscordPresencePromptModalProps {
  onAnswer: (enable: boolean) => void;
}

// Asked once after updating to a version that has Discord Rich Presence
export default function DiscordPresencePromptModal({ onAnswer }: DiscordPresencePromptModalProps) {
  return (
    <>
      <div className="modal-header pb-4 border-b border-gray-700">
        <div className="flex items-center">
          <span className="mr-3 flex items-center">
            <DiscordIcon size={32} className="text-white" aria-hidden="true" />
          </span>
          <h2 className="font-bold text-3xl mb-0 text-white">
            {t('settingsGames.discordPrompt.title')}
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          icon
          className="absolute right-4 top-4 z-10"
          onClick={() => onAnswer(false)}
          aria-label={t('settingsGames.discordPrompt.keepDisabled')}
        >
          ✕
        </Button>
      </div>

      <div className="modal-body py-2 mt-4">
        <div className="text-gray-300 text-lg">{t('settingsGames.discordPrompt.description')}</div>
        <div className="mt-4">
          <DiscordPresencePreview />
        </div>
        <div className="text-sm text-gray-400 mt-3">
          {t('settingsGames.discordPrompt.settingsHint')}
        </div>
      </div>

      <div className="modal-action mt-6 flex justify-end gap-3">
        <Button variant="primary" onClick={() => onAnswer(false)}>
          {t('settingsGames.discordPrompt.keepDisabled')}
        </Button>
        <Button variant="primary" onClick={() => onAnswer(true)}>
          {t('settingsGames.discordPrompt.enable')}
        </Button>
      </div>
    </>
  );
}
