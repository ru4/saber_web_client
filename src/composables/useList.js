// composables/useList.js
import { onMounted,ref } from "vue";

import api from "@/services/api";

export function useList(url) {
    const items = ref([]);
    const isLoading = ref(false);


    const getData = async (url) => {
        isLoading.value = true;
        try {
            const response = await api.get(url);
            if (response) {
                items.value = response.data.results || response.data;
            }
        } catch (error) {
            console.error("Error fetching internal notes:", error);
        } finally {
            isLoading.value = false;
        }
    };

    onMounted(() => {
        getData(url);
    });

    return { items, isLoading, getData };

}