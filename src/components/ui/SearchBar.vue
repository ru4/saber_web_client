<template>
  <div class="card-body border-bottom py-3">
    <div class="d-flex align-items-center">
      <div v-if="legends" class="d-flex align-items-center me-3">
        <div class="d-flex align-items-center me-3">
          <span class="status-dot bg-success me-2"></span>
          <span class="text-muted small">جاهز</span>
        </div>
        <div class="d-flex align-items-center me-3">
          <span class="status-dot bg-warning status-dot-animated me-2"></span>
          <span class="text-muted small">تحت الموافقة</span>
        </div>
        <div class="d-flex align-items-center me-3">
          <span class="status-dot bg-danger status-dot-animated me-2"></span>
          <span class="text-muted small">محظور</span>
        </div>
        <div class="d-flex align-items-center">
          <span class="status-dot bg-info me-2"></span>
          <span class="text-muted small">ملاحظة نشطة</span>
        </div>
      </div>

      <div class="ms-auto">
        <form @submit.prevent="searchForm" class="input-icon">
          <input
            type="text"
            v-model="searchTerm"
            class="form-control form-control-sm form-control-flush"
            :placeholder="t('Search') + '...'"
            aria-label="Search"
            autocomplete="off"
          />
          <span class="input-icon-addon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon icon-tabler-search"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <circle cx="10" cy="10" r="7"></circle>
              <line x1="21" y1="21" x2="15" y2="15"></line>
            </svg>
          </span>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Optional: Makes the search input look a bit more modern and subtle */
.form-control-flush {
  border-color: transparent;
  background: rgba(var(--tblr-muted-rgb), 0.05);
  transition: all 0.2s ease;
  padding-right: 2.5rem; /* Space for the icon */
}

.form-control-flush:focus {
  background: var(--tblr-bg-surface);
  border-color: var(--tblr-border-color);
  box-shadow: none;
}

/* Ensure icons align correctly in RTL */
[dir="rtl"] .input-icon-addon {
  right: auto;
  left: 0;
  padding-left: 0.5rem;
}
</style>
<script setup>
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

// --- Props Definition ---
// This tells Vue to expect 'legends' from the parent component
defineProps({
  legends: {
    type: Boolean,
    default: false,
  },
  dataUrl: {
    type: String,
    required: true,
  },
});

const { t } = useI18n();
const router = useRouter();
const route = useRoute();

// --- State ---
const searchTerm = ref("");

// --- Methods ---
const searchForm = () => {
  // Use the route query object instead of manual string replacement
  router.push({
    path: route.path, // Stay on the current page (e.g., /client/ or /report/)
    query: {
      ...route.query,
      search: searchTerm.value || undefined,
      offset: 0, // Always reset to page 1 on new search
    },
  });
};

// --- Lifecycle ---
watch(
  () => route.query.search,
  (search) => {
    if (!search) searchTerm.value = "";
    else searchTerm.value = search;
  },
  { immediate: true }
);
</script>
