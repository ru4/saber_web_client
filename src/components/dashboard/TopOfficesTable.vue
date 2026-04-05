<template>
  <div class="card card-sm flex-fill">
    <div class="card-header">
      <h3 class="card-title">أكثر المكاتب نشاطاً هذا الشهر</h3>
    </div>
    <div class="table-responsive">
      <table class="table card-table table-vcenter table-striped table-hover">
        <thead>
          <tr>
            <th class="w-1">#</th>
            <th>اسم المكتب</th>
            <th class="text-center">عدد العملاء</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(office, index) in top_offices" :key="office.id">
            <td>
              <span class="text-muted small">{{ index + 1 }}</span>
            </td>
            <td>
              <div class="d-flex align-items-center">
                <span class="avatar avatar-xs me-2 bg-primary-lt">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="icon icon-tabler-building-skyscraper"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    fill="none"
                  >
                    <path d="M3 21l18 0" />
                    <path d="M5 21v-14l8 -4v18" />
                    <path d="M19 21v-10l-6 -4" />
                  </svg>
                </span>
                <div class="font-weight-medium">{{ office.name }}</div>
              </div>
            </td>
            <td class="text-center">
              <span class="badge badge-outline text-primary fw-bold">
                {{ office.client_count }}
              </span>
            </td>
          </tr>
          <tr v-if="!top_offices.length && !isLoading">
            <td colspan="100%" class="py-4 text-center text-muted">لا توجد بيانات متاحة</td>
          </tr>
          <tr v-if="isLoading">
            <td colspan="100%" class="text-center">
              <LoadingIndicator :active="isLoading" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useList } from '@/composables/useList'; // 1. Import useList

// 2. Initialize useList
// items will automatically map to response.data (or response.data.results)
const { items: top_offices, isLoading } = useList('/api/top-offices/');
</script>

<style scoped>
.table-responsive {
  overflow: auto;
  height: 300px;
}
.table-responsive td {
  max-width: 205px;
  overflow-x: auto;
}
</style>
