import { ReactNode, useCallback } from 'react';
import ConfirmationModal from '../Components/ConfirmationModal';
import { useModal } from '../Context/ModalContext';
import { useSettings } from '../Context/SettingsContext';
import { t } from '../i18n';

interface DeleteConfirmationOptions {
  title?: string;
  description: ReactNode;
  confirmText?: string;
  onConfirm: () => void;
}

export function useDeleteConfirmation() {
  const { openModal, closeModal } = useModal();
  const settings = useSettings();

  return useCallback(
    ({
      title = t('misc.deleteConfirmation.title'),
      description,
      confirmText = t('misc.deleteConfirmation.confirm'),
      onConfirm,
    }: DeleteConfirmationOptions) => {
      if (!settings.confirmBeforeDeleting) {
        onConfirm();
        return;
      }

      openModal(
        <ConfirmationModal
          title={title}
          description={description}
          confirmText={confirmText}
          onConfirm={() => {
            onConfirm();
            closeModal();
          }}
          onCancel={closeModal}
        />,
        { size: 'md' },
      );
    },
    [closeModal, openModal, settings.confirmBeforeDeleting],
  );
}
