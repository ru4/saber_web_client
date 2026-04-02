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
            <!-- Page title actions -->
            <!-- <div class="col-auto ms-auto d-print-none">
                            <div class="btn-list">
                                <router-link to="/report/add/" class="btn btn-primary d-sm-inline-block">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="icon" width="24" height="24"
                                        viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                        stroke-linecap="round" stroke-linejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    إضافة فحص جديد
                                </router-link>
                            </div>
                        </div> -->
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <LoadingIndicator :active="isLoading" />
              <SearchBar :dataUrl="dataUrl" :legends="true" />
              <!-- search -->
              <div v-if="reports.length" class="table-responsive">
                <ClientReportsTable
                  :reports="reports"
                  :show-report-uid="true"
                  :can-create-issue-ar="true"
                  :can-create-issue-en="true"
                />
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
