<template>
  <div v-if="pagination_data?.count" class="card-footer d-flex align-items-center">
    <p class="m-0 text-muted">
      عرض من <span>{{ indexData.from }}</span> إلى <span>{{ indexData.to }}</span> من
      مجموع
      <span>{{ pagination_data.count }}</span>
    </p>

    <ul class="pagination m-0 ms-auto">
      <li class="page-item" :class="{ disabled: !pagination_data.previous }">
        <a
          class="page-link"
          href="#"
          @click.prevent="navigate(pagination_data.previous)"
          tabindex="-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <polyline points="9 6 15 12 9 18" />
          </svg>
          السابق
        </a>
      </li>

      <li class="page-item" :class="{ disabled: !pagination_data.next }">
        <a class="page-link" href="#" @click.prevent="navigate(pagination_data.next)">
          التالي
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <polyline points="15 6 9 12 15 18" />
          </svg>
        </a>
      </li>
    </ul>
  </div>

  <div v-else class="card-footer d-flex align-items-center">
    <p class="m-0 text-muted">لا يوجد بيانات</p>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter, useRoute } from "vue-router";

// Define props
const props = defineProps({
  pagination_data: {
    type: Object,
    default: () => ({ count: 0, next: null, previous: null, results: [] }),
  },
  urlArgs: String,
});

const router = useRouter();
const route = useRoute();

/**
 * COMPUTED: Calculate "From" and "To" indices automatically
 */
const indexData = computed(() => {
  const count = props.pagination_data?.count || 0;
  const resultsLength = props.pagination_data?.results?.length || 0;

  // Parse route queries, defaulting to start of list
  const offset = parseInt(route.query.offset || 0);
  const limit = parseInt(route.query.limit || resultsLength);

  const from = count > 0 ? offset + 1 : 0;
  let to = offset + limit;

  // Ensure "to" doesn't exceed total count
  if (to > count) to = count;

  return { from, to };
});

/**
 * Unified navigation function
 * @param {string|null} fullUrl - The URL provided by the API (next or previous)
 */
const navigate = (fullUrl) => {
  if (!fullUrl) return;

  // Smooth scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });

  try {
    // Extract query parameters from the API URL
    const url = new URL(fullUrl);
    const queryParams = Object.fromEntries(url.searchParams.entries());

    // 1. Start with a copy of current queries
    const newQuery = { ...route.query };

    // 2. Remove the old pagination keys
    delete newQuery.offset;
    delete newQuery.limit;

    // Push to router using the same path but new query params
    router.push({
      path: route.path,
      query: { ...newQuery, ...queryParams },
    });
  } catch (e) {
    console.error("Invalid Pagination URL", e);
  }
};
</script>
