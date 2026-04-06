// composables/useList.js
import { ref, unref, watch } from 'vue';

import api from '@/services/api';

export function useList(url, options = {}) {
  const items = ref([]);
  const isLoading = ref(false);

  // Default 'enabled' to true if not provided
  const enabled = options.enabled ?? ref(true);

  const getData = async () => {
    // Use unref to handle both plain strings and refs/computeds
    const path = unref(url);

    if (!path || !unref(enabled)) return;

    isLoading.value = true;
    try {
      const response = await api.get(path);
      if (response) {
        items.value = response.data.results || response.data;
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      isLoading.value = false;
    }
  };

  // Watch both the URL and the enabled flag
  // If the role changes to ADMIN, it will trigger automatically
  watch(
    [() => unref(url), () => unref(enabled)],
    ([newUrl, isEnabled]) => {
      if (isEnabled && newUrl) {
        getData();
      }
    },
    { immediate: true } // This replaces the need for onMounted
  );

  return { items, isLoading, getData };
}
