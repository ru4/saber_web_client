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

// --- Props & Setup ---
const props = defineProps({
  pagination_data: {
    type: Object,
    default: () => ({ count: 0, next: null, previous: null, results: [] }),
  },
  urlArgs: String,
});

const router = useRouter();
const route = useRoute();

// --- Computed ---
/**
 * Calculates "From" and "To" indices for the display text
 * based on current route offset and limit.
 */
const indexData = computed(() => {
  const count = props.pagination_data?.count || 0;
  const resultsLength = props.pagination_data?.results?.length || 0;

  const offset = parseInt(route.query.offset || 0);
  const limit = parseInt(route.query.limit || resultsLength);

  const from = count > 0 ? offset + 1 : 0;
  let to = offset + limit;

  // Cap "to" at total count
  if (to > count) to = count;

  return { from, to };
});

// --- Actions ---
/**
 * Handles navigation by parsing the API's full URL
 * and updating the Vue Router state.
 */
const navigate = (fullUrl) => {
  if (!fullUrl) return;

  // UI: Smooth scroll to top on page change
  window.scrollTo({ top: 0, behavior: "smooth" });

  try {
    // Parse the full URL string from the API
    const url = new URL(fullUrl);
    const queryParams = Object.fromEntries(url.searchParams.entries());

    // Merge new pagination params with existing search/filter params
    const newQuery = { ...route.query };

    // Clean up old keys to ensure fresh replacement
    delete newQuery.offset;
    delete newQuery.limit;

    router.push({
      path: route.path,
      query: { ...newQuery, ...queryParams },
    });
  } catch (e) {
    console.error("Invalid Pagination URL", e);
  }
};
</script>
