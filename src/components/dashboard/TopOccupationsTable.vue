<template>
  <div class="card card-sm flex-fill">
    <div class="card-header">
      <h3 class="card-title">أكثر المهن شيوعاً</h3>
    </div>
    <div class="table-responsive">
      <table class="table card-table table-vcenter table-striped table-hover">
        <thead>
          <tr>
            <th class="w-1">#</th>
            <th>المهنة</th>
            <th class="text-center">عدد العملاء</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(occupation, index) in top_occupations" :key="occupation.id">
            <td>
              <span class="text-muted small">{{ index + 1 }}</span>
            </td>
            <td>
              <div class="d-flex align-items-center">
                <span class="avatar avatar-xs me-2 bg-purple-lt">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="icon icon-tabler-briefcase"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    fill="none"
                  >
                    <path
                      d="M3 7m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"
                    />
                    <path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </span>
                <div class="font-weight-medium">{{ occupation.name }}</div>
              </div>
            </td>
            <td class="text-center">
              <div class="d-flex align-items-center justify-content-center">
                <span class="badge bg-purple text-purple-fg rounded-pill">
                  {{ occupation.client_count }}
                </span>
              </div>
            </td>
          </tr>
          <tr v-if="!top_occupations.length">
            <td colspan="3" class="py-4 text-center text-muted">لا توجد بيانات متاحة</td>
          </tr>
        </tbody>
      </table>
      <LoadingIndicator :active="isLoading" :fullScreen="false" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "@/services/api";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

const top_occupations = ref([]);
const isLoading = ref(false);

const fetchData = async () => {
  isLoading.value = true;

  try {
    const response = await api.get("/api/top-occupations/");
    top_occupations.value = response?.data || [];
  } catch (error) {
    console.error("Error fetching top occupations:", error);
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
}
.table-responsive td {
  max-width: 205px;
  overflow-x: auto;
}
</style>
