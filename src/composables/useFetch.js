// composables/useFetch.js
import { onMounted, ref } from 'vue';

import api from '@/services/api';

// composables/useFetch.js
export function useFetch(url, initialData = {}, options = {}) {
  const data = ref(initialData);
  const isLoading = ref(false);

  const fetchData = async () => {
    isLoading.value = true;
    try {
      const response = await api.get(url);
      data.value = response?.data || response;
      // Trigger callback if provided
      if (options.onSuccess) options.onSuccess(data.value);
    } catch (err) {
      console.error(`Error fetching from ${url}:`, err);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => fetchData());
  return { data, isLoading, refresh: fetchData };
}
