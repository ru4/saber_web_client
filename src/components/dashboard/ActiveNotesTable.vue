<template>
  <div class="card card-sm flex-fill">
    <div class="card-header">
      <h3 class="card-title">عملاء بملاحظات نشطة</h3>
    </div>
    <div class="table-responsive">
      <table class="table card-table table-vcenter table-striped table-hover">
        <thead>
          <tr>
            <th>العميل</th>
            <th>الملاحظة</th>
            <th class="w-1"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="note in active_notes" :key="note.id">
            <td class="font-weight-medium">
              <div class="d-flex align-items-center">
                <span class="status-dot bg-info me-2"></span>
                {{ note.client_name }}
              </div>
            </td>
            <td class="text-muted small">
              <div class="text-truncate" style="max-width: 300px" :title="note.note">
                {{ note.note }}
              </div>
            </td>
            <td class="text-end">
              <router-link
                :to="`/client/detail/${note.client}/`"
                class="btn btn-icon btn-white"
                title="عرض العميل"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="icon icon-tabler-eye"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  fill="none"
                >
                  <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                  <path
                    d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                  />
                </svg>
              </router-link>
            </td>
          </tr>
          <tr v-if="!active_notes.length">
            <td colspan="3" class="py-4 text-center text-muted">لا توجد ملاحظات نشطة</td>
          </tr>
        </tbody>
      </table>
      <LoadingIndicator :active="isLoading" :fullScreen="false" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import api from "@/services/api";

import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

const active_notes = ref([]);
const isLoading = ref(false);

const fetchData = async () => {
  isLoading.value = true;
  try {
    const response = await api.get("/api/active-notes/");
    active_notes.value = response?.data || [];
  } catch (error) {
    console.error("Error fetching active notes:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchData);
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
