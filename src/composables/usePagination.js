// composables/usePagination.js

import { nextTick,ref, watch } from 'vue';
import { useRoute } from 'vue-router';

import api from "@/services/api";

// composables/usePagination.js
export function usePagination(dataUrl, options = {}) {
    const items = ref([]);
    const pagination_data = ref({});
    const urlArgs = ref('');
    const isLoading = ref(false);

    const route = useRoute();


    const getData = async (url) => {
        isLoading.value = true;
        try {
            const response = await api.get(url);
            if (response?.data) {
                items.value = response.data.results;
                pagination_data.value = response.data;

                await nextTick();
                window.scrollTo({ top: 0, behavior: "smooth" });
                // run any extra logic the caller needs
                if (options.onSuccess) {
                    await options.onSuccess(response.data);
                }
            }
        } catch (error) {
            console.error('Failed to fetch:', error);
            if (options.onError) options.onError(error);
        } finally {
            isLoading.value = false;
        }
    };


    watch(
        () => route.query,
        (newQuery) => {
            const searchParams = new URLSearchParams(newQuery).toString();
            // Check if dataUrl already has a '?' to decide whether to use '&' or '?'
            const separator = dataUrl.includes('?') ? '&' : '?';
            const finalUrl = dataUrl + (searchParams ? `${separator}${searchParams}` : "");
            getData(finalUrl);
        },
        { deep: true, immediate: true }
    );

    return { items, pagination_data, urlArgs, isLoading, getData };
}