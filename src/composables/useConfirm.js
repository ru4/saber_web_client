import { ask } from '@tauri-apps/plugin-dialog';

export const useConfirm = () => {
  // Check if we are running inside the Tauri shell
  const isTauri = !!window.__TAURI_INTERNALS__;

  const confirmAction = async (message, title = 'Confirm') => {
    if (isTauri) {
      // Native Desktop Dialog
      return await ask(message, {
        title,
        kind: 'warning',
      });
    } else {
      // Standard Browser Dialog
      return window.confirm(message);
    }
  };

  return { confirmAction };
};
