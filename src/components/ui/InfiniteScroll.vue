<template>
  <slot v-for="item in items" :key="item.id" :item="item"></slot>
  <tr v-if="isLoading">
    <td colspan="100%" class="text-center">
      <LoadingIndicator :active="isLoading" />
    </td>
  </tr>

  <tr v-if="!items.length && !isLoading">
    <td colspan="100%" class="text-center py-4">لا توجد بيانات</td>
  </tr>
  <tr v-if="allLoaded && items.length > 20">
    <td colspan="100%" class="text-center py-2 text-muted small">نهاية القائمة</td>
  </tr>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import api from '@/services/api';

const props = defineProps({
  apiEndpoint: { type: String, required: true },
  container: { type: Object, default: null }, // The element that scrolls
});

const items = ref([]);
const offset = ref(0);
const isLoading = ref(false);
const allLoaded = ref(false);
const limit = 10;

const loadItems = async () => {
  if (isLoading.value || allLoaded.value) return;

  isLoading.value = true;
  try {
    const { data } = await api.get(props.apiEndpoint, {
      params: { offset: offset.value, limit: limit },
    });

    items.value.push(...data.results);

    // DRF returns null for 'next' when there's no more data
    if (!data.next) {
      allLoaded.value = true;
    } else {
      offset.value += limit;
    }
  } catch (error) {
    console.error('Fetch error:', error);
  } finally {
    isLoading.value = false;
  }
};

const handleScroll = () => {
  const el = props.container;
  if (!el || isLoading.value || allLoaded.value) return;

  // If we are 20px from the bottom, load more
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 20) {
    loadItems();
  }
};

// Handle attaching/detaching the scroll listener
watch(
  () => props.container,
  (newEl, oldEl) => {
    oldEl?.removeEventListener('scroll', handleScroll);
    newEl?.addEventListener('scroll', handleScroll);
  },
  { immediate: true }
);

onMounted(loadItems);

onBeforeUnmount(() => {
  props.container?.removeEventListener('scroll', handleScroll);
});
</script>

<style>
.infinite-scroll-container {
  overflow-y: scroll;
  border: 1px solid #ccc;
}
</style>
