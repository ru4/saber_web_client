import { ref } from 'vue';

import api from '@/services/api';
import { useUiStore } from '@/store/ui';

import { useConfirm } from './useConfirm';

// reusable "Action" helper
export const useApiAction = () => {
  const isLoading = ref(false);
  const ui = useUiStore();
  const { confirmAction } = useConfirm();

  const performAction = async (
    url,
    { method = 'post', body = {}, confirmMsg = null, successMsg = '' }
  ) => {
    if (confirmMsg) {
      const confirmed = await confirmAction(confirmMsg);
      if (!confirmed) return null;
    }

    isLoading.value = true;
    try {
      const response = await api[method](url, body);
      if (successMsg) ui.notify({ message: successMsg, type: 'success' });
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error performing action:', error);
      return { success: false, error };
    } finally {
      isLoading.value = false;
    }
  };

  return { performAction, isLoading };
};
