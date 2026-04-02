<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <!-- Page title -->
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <!-- Page pre-title -->
              <div class="page-pretitle"></div>
              <h2 class="page-title">قائمة الفحوصات</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <SearchBar :dataUrl="dataUrl" :legends="true" />
              <!-- search -->
              <div class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1 text-center">الحالة</th>
                      <th class="text-center">كود الفحص</th>
                      <th class="text-center">كود العينة</th>
                      <th class="text-center">تاريخ الفحص</th>
                      <th class="text-center">التقارير الصادرة</th>
                      <th class="w-1 text-end">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <ClientReportsTable
                      v-for="report in reports"
                      :key="report.report_uid || report.id"
                      :report="report"
                      :show-report-uid="true"
                      :can-create-issue-ar="true"
                      :can-create-issue-en="true"
                    />
                  </tbody>
                </table>
                <LoadingIndicator :active="isLoading" />
              </div>
              <!-- pagination -->
              <PaginationBar :pagination_data="pagination_data" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from "vue";
import { useRoute } from "vue-router";

import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import SearchBar from "@/components/ui/SearchBar.vue";

import ClientReportsTable from "@/components/client/ClientReportsTable.vue";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const reports = ref([]);
const dataUrl = "/api/report/";
const pagination_data = ref(null);
const urlArgs = ref("");
const isLoading = ref(false);

// --- Helpers ---

// --- Actions ---
const getData = async (url) => {
  isLoading.value = true;
  try {
    const response = await api.get(url);
    if (response && response.data) {
      reports.value = response.data.results;
      pagination_data.value = response.data;

      const urlParams = new URL(response.request.responseURL);
      urlArgs.value = urlParams.search;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Error fetching reports:", error);
  } finally {
    isLoading.value = false;
  }
};

// --- Lifecycle ---

watch(
  () => route.query,
  (newQuery) => {
    const params = new URLSearchParams(newQuery).toString();
    const finalUrl = dataUrl + (params ? `?${params}` : "");
    getData(finalUrl);
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
