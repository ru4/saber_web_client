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
              <h2 class="page-title">قائمة العملاء</h2>
            </div>
            <!-- Page title actions -->
            <div class="col-auto ms-auto d-print-none">
              <div
                v-if="role == ROLES.ADMIN || role == ROLES.RECEPTIONIST"
                class="btn-list"
              >
                <router-link to="/client/add/" class="btn btn-primary d-sm-inline-block">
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
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  إضافة عميل جديد
                </router-link>
              </div>
            </div>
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
              <div v-if="clients && clients.length" class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">الحالة</th>
                      <th>العميل</th>
                      <th>الجواز</th>
                      <th>المهنة / المكتب</th>
                      <th>الفحص / الإنشاء</th>
                      <th>ملاحظات</th>
                      <th class="w-1"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="client in clients" :key="client.id">
                      <td class="text-center">
                        <span
                          v-if="client.status == 0"
                          class="status-dot status-dot-animated bg-danger"
                          title="محظور"
                        ></span>
                        <span
                          v-else-if="client.moderation_status == 0"
                          class="status-dot status-dot-animated bg-warning"
                          title="قيد المراجعة"
                        ></span>
                        <span
                          v-else-if="client.has_active_internal_note == 1"
                          class="status-dot status-dot-animated bg-info"
                          title="يوجد ملاحظة داخلية"
                        ></span>
                        <span v-else class="status-dot bg-success" title="جاهز"></span>
                      </td>

                      <td
                        class="cursor-pointer"
                        @click="
                          $router.push({
                            name: 'detail_client',
                            params: { id: client.id },
                          })
                        "
                      >
                        <div class="d-flex align-items-center">
                          <span
                            class="avatar avatar-sm me-2"
                            :style="{ backgroundImage: `url(${client.photo})` }"
                          >
                            <span v-if="!client.photo">{{ client.name?.charAt(0) }}</span>
                          </span>
                          <div>
                            <div class="font-weight-medium">
                              {{ client.name || client.name_en || "غير موجود" }}
                            </div>
                            <div class="text-muted small">ID: #{{ client.id }}</div>
                          </div>
                        </div>
                      </td>

                      <td class="font-monospace fw-bold text-nowrap">
                        {{ client.passport_no }}
                      </td>

                      <td>
                        <div class="text-truncate" style="max-width: 150px">
                          {{ client.occupation_name }}
                        </div>
                        <div
                          class="text-muted small text-truncate"
                          style="max-width: 150px"
                        >
                          {{ client.office_name }}
                        </div>
                      </td>

                      <td class="text-nowrap">
                        <div class="small">
                          <strong>فحص:</strong> {{ client.last_report_date || "-" }}
                        </div>
                        <div class="text-muted small">
                          <strong>إنشاء:</strong> {{ get_date(client.created) }}
                        </div>
                      </td>

                      <td
                        class="small text-muted text-truncate"
                        style="max-width: 120px"
                        :title="client.notes"
                      >
                        {{ client.notes }}
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            class="btn btn-white btn-icon"
                            title="عرض التفاصيل"
                            @click="
                              $router.push({
                                name: 'detail_client',
                                params: { id: client.id },
                              })
                            "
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
                          </button>

                          <button
                            v-if="role == ROLES.ADMIN || role == ROLES.RECEPTIONIST"
                            class="btn btn-white btn-icon"
                            title="تعديل"
                            @click="
                              $router.push({
                                name: 'edit_client',
                                params: { id: client.id },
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
import { useRoute } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";
import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

import SearchBar from "@/components/ui/SearchBar.vue";
import { get_date } from "@/utils/utils.js";
import { ROLES } from "@/constants.js";
import api from "@/services/api";

// --- State ---
const auth = useAuthStore();
const ui = useUiStore();
const route = useRoute();
const clients = ref([]);
const dataUrl = "/api/client/";
const pagination_data = ref(null);
const urlArgs = ref("");
const isLoading = ref(false);

// --- Helpers ---
const role = computed(() => auth.user?.role);

// --- Actions ---

const getData = async (url) => {
  isLoading.value = true;
  try {
    const response = await api.get(url);
    if (response && response.data) {
      pagination_data.value = response.data;
      clients.value = response.data.results;

      // Update urlArgs to keep it in sync with the actual API request
      const urlParams = new URL(response.request.responseURL);
      urlArgs.value = urlParams.search;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Error fetching clients:", error);
  } finally {
    isLoading.value = false;
  }
};

// --- Lifecycle ---

watch(
  () => route.query,
  (newQuery) => {
    // When pagination or search changes the URL, re-run getData
    const params = new URLSearchParams(newQuery).toString();
    const finalUrl = dataUrl + (params ? `?${params}` : "");
    getData(finalUrl);
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
