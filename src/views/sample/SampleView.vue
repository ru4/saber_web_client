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
              <h2 class="page-title">قائمة العينات</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <LoadingIndicator :active="isLoading" />
              <SearchBar :dataUrl="dataUrl" />
              <!-- search -->
              <div v-if="samples.length" class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">#</th>
                      <th>كود العينة</th>
                      <th>تاريخ العينة</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="sample in samples" :key="sample.id">
                      <td>
                        <span class="text-muted small">{{ sample.id }}</span>
                      </td>

                      <td>
                        <code class="text-azure fw-bold font-monospace">
                          {{ sample.blood_test_uid }}
                        </code>
                      </td>

                      <td class="text-muted small">
                        {{ formate_datetime(sample.created) }}
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            v-if="
                              sample.has_report == 0 &&
                              (role == ROLES.ADMIN || role == ROLES.DOCTOR)
                            "
                            class="btn btn-icon btn-primary"
                            title="إضافة فحص"
                            @click="
                              $router.push({
                                name: 'add_report_for_blood_sample',
                                params: {
                                  height_blood_sample_uid: sample.blood_test_uid,
                                },
                              })
                            "
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-file-plus"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                              <path
                                d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                              />
                              <path d="M12 11l0 6" />
                              <path d="M9 14l6 0" />
                            </svg>
                          </button>

                          <button
                            class="btn btn-icon btn-white"
                            title="كود العينة"
                            @click="open_sample_code(sample)"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-barcode"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M4 7v-1a2 2 0 0 1 2 -2h2" />
                              <path d="M4 17v1a2 2 0 0 0 2 2h2" />
                              <path d="M16 4h2a2 2 0 0 1 2 2v1" />
                              <path d="M16 20h2a2 2 0 0 0 2 -2v-1" />
                              <path d="M5 11h1v2h-1z" />
                              <path d="M10 11l0 2" />
                              <path d="M14 11h1v2h-1z" />
                              <path d="M19 11l0 2" />
                            </svg>
                          </button>

                          <button
                            class="btn btn-icon btn-white"
                            title="تعديل"
                            @click="
                              $router.push({
                                name: 'edit_height_client',
                                params: {
                                  id: sample.client,
                                  blood_test_uid: sample.blood_test_uid,
                                },
                              })
                            "
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-edit"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path
                                d="M9 7h-3a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-3"
                              />
                              <path d="M9 15h3l8.5 -8.5a1.5 1.5 0 0 0 -3 -3l-8.5 8.5v3" />
                              <line x1="16" y1="5" x2="19" y2="8" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
import { ref, computed, watch, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";
import api from "@/services/api";
import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import SearchBar from "@/components/ui/SearchBar.vue";
import { formate_datetime } from "@/utils/utils.js";

import { ROLES } from "@/constants.js";

// --- State ---
const auth = useAuthStore();
const route = useRoute();
const router = useRouter();
const ui = useUiStore();

const samples = ref([]);
const dataUrl = "/api/sample/";
const pagination_data = ref(null);
const urlArgs = ref("");
const isLoading = ref(false);

// --- Helpers ---
const role = computed(() => auth.user?.role);

// --- Actions ---
const open_sample_code = (sample) => {
  let url = router.resolve({
    name: "examination_label",
    params: { height_blood_sample_uid: sample.blood_test_uid },
  });
  window.open(url.href, "_blank");
};

const getData = async (url) => {
  isLoading.value = true;
  try {
    const response = await api.get(url);
    if (response && response.data) {
      samples.value = response.data.results;
      pagination_data.value = response.data;

      const urlParams = new URL(response.request.responseURL);
      urlArgs.value = urlParams.search;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Error fetching samples:", error);
  } finally {
    isLoading.value = false;
  }
};

// --- Lifecycle ---

watch(
  () => route.query,
  (newQuery) => {
    // When search/pagination changes the URL, we fetch new data
    const params = new URLSearchParams(newQuery).toString();
    const finalUrl = dataUrl + (params ? `?${params}` : "");
    getData(finalUrl);
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
