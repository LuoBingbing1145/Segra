import { History } from 'lucide-react';
import ContentPage from '../Components/ContentPage';
import { t } from '../i18n';

export default function ReplayBuffer() {
  return (
    <ContentPage
      contentType="Buffer"
      sectionId="replayBuffer"
      title={t('library.page.replayBuffer')}
      Icon={History}
    />
  );
}
