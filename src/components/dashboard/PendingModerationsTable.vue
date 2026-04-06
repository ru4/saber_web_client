<template>
  <div class="card card-sm flex-fill">
    <div class="card-header">
      <h3 class="card-title">طلبات الموافقة المعلقة</h3>
      <div class="card-actions">
        <router-link :to="{ name: 'moderations' }" class="btn btn-sm btn-primary"
          >عرض الكل</router-link
        >
      </div>
    </div>
    <div class="table-responsive">
      <table class="table card-table table-vcenter table-striped table-hover">
        <thead>
          <tr>
            <th>العميل</th>
            <th class="text-center">الحقول المعدلة</th>
            <th class="text-center">بواسطة</th>
            <th class="text-center">التاريخ</th>
            <th class="w-1"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="mod in pending_moderations" :key="mod.id">
            <td class="font-weight-medium text-dark">{{ mod.name }}</td>
            <td class="text-center">
              <div class="d-flex flex-wrap gap-1 justify-content-center">
                <span
                  v-for="(field, key) in mod.proposed_data"
                  :key="key"
                  class="badge bg-yellow-lt border-0"
                >
                  {{ field.verbose_name || key }}
                </span>
              </div>
            </td>
            <td class="text-center text-muted small">
              {{ mod.created_by }}
            </td>
            <td class="text-center text-muted small">
              {{ get_date(mod.created_at) }}
            </td>
            <td class="text-end">
              <router-link
                :to="{
                  name: 'moderations_object',
                  params: { content_type_id: mod.content_type_id, object_id: mod.object_id },
                }"
                class="btn btn-icon btn-white"
                title="مراجعة التعديلات"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="icon icon-tabler-file-search"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  fill="none"
                >
                  <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                  <path d="M12 21h-5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v4.5" />
                  <circle cx="16.5" cy="17.5" r="2.5" />
                  <line x1="18.5" y1="19.5" x2="21" y2="22" />
                </svg>
              </router-link>
            </td>
          </tr>
          <tr v-if="!pending_moderations.length && !isLoading">
            <td colspan="100%" class="py-5">
              <div
                class="empty d-flex flex-column align-items-center justify-content-center text-center"
              >
                <div class="empty-icon mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="icon icon-lg text-muted-light"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9 12l2 2l4 -4" />
                  </svg>
                </div>
                <p class="empty-title h4 fw-bold mb-1 text-dark">لا توجد طلبات معلقة</p>
                <p class="empty-subtitle text-muted small">
                  لقد قمت بإنجاز جميع المهام المطلوبة حالياً.
                </p>
              </div>
            </td>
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
import { RouterLink } from 'vue-router';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useList } from '@/composables/useList'; // 1. Import useList
import { get_date } from '@/utils/utils.js';

// 2. Initialize with the endpoint (including the limit)
// items will automatically map to response.data.results
const { items: pending_moderations, isLoading } = useList(
  '/api/moderations/pending_moderations/?limit=10'
);
</script>
<style scoped>
.table-responsive {
  overflow: auto;
  height: 300px;
  min-width: 300px;
}
.table-responsive td {
  max-width: 205px;
  overflow-x: auto;
}
</style>
