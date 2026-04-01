<template>
  <tbody>
    <slot v-for="item in items" :key="item.id" :item="item"></slot>
  </tbody>
  <LoadingIndicator :active="isLoading" :fullScreen="false" />
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import api from "@/services/api";

import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

const props = defineProps({
  id: { default: null },
  apiEndpoint: { type: String, required: true },
  initialOffset: { type: Number, default: 0 },
  container: { type: Object, default: null },
});

// --- State ---
const items = ref([]);
const offset = ref(props.initialOffset);
const allLoaded = ref(false);
const limit = ref(0);
const isLoading = ref(false);

// --- Methods ---
const attachScrollListener = (container) => {
  container.addEventListener("scroll", handleScroll);
};

const handleScroll = () => {
  const scrollContainer = props.container;
  if (
    scrollContainer.scrollTop + scrollContainer.clientHeight >=
      scrollContainer.scrollHeight - 10 &&
    !isLoading.value
  ) {
    loadItems();
  }
};

const loadItems = async () => {
  if (allLoaded.value || isLoading.value) return;
  isLoading.value = true;
  try {
    const response = await api.get(props.apiEndpoint, {
      params: {
        offset: offset.value,
        id: props.id,
      },
    });
    const data = response.data;
    if (!limit.value) limit.value = data.results.length;

    items.value = [...items.value, ...data.results];

    if (data.count <= limit.value || data.results.length < limit.value) {
      allLoaded.value = true;
    } else {
      offset.value += limit.value;
    }
  } catch {
    //
  } finally {
    isLoading.value = false;
  }
};

// --- Lifecycle ---
watch(
  () => props.container,
  (newContainer) => {
    if (newContainer) {
      attachScrollListener(newContainer);
    }
  }
);

onMounted(() => {
  if (props.container) {
    attachScrollListener(props.container);
  }
  loadItems();
});

onBeforeUnmount(() => {
  if (props.container) {
    props.container.removeEventListener("scroll", handleScroll);
  }
});
</script>

<style>
.infinite-scroll-container {
  overflow-y: scroll;
  border: 1px solid #ccc;
}
</style>
