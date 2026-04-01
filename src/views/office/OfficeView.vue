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
              <h2 class="page-title">قائمة المكاتب</h2>
            </div>
            <!-- Page title actions -->
            <div class="col-auto ms-auto d-print-none">
              <div class="btn-list">
                <router-link to="/office/add/" class="btn btn-primary d-sm-inline-block">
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
                  إضافة مكتب جديد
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
              <SearchBar :dataUrl="dataUrl" />
              <!-- search -->
              <div v-if="offices.length" class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">#</th>
                      <th>المكتب</th>
                      <th>الحالة</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="office in offices"
                      :key="office.id"
                      :class="{ 'opacity-75': office.status == 0 }"
                    >
                      <td>
                        <span class="text-muted small">#{{ office.id }}</span>
                      </td>

                      <td>
                        <div class="d-flex align-items-center">
                          <span
                            :class="[
                              'avatar avatar-sm me-2',
                              office.status == 1 ? 'bg-primary-lt' : 'bg-gray-lt',
                            ]"
                          >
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
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M3 21l18 0" />
                              <path d="M5 21v-14l8 -4v18" />
                              <path d="M19 21v-10l-6 -4" />
                              <path d="M9 9l0 .01" />
                              <path d="M9 12l0 .01" />
                              <path d="M9 15l0 .01" />
                              <path d="M9 18l0 .01" />
                            </svg>
                          </span>
                          <div class="font-weight-medium text-dark">
                            {{ office.name }}
                          </div>
                        </div>
                      </td>

                      <td>
                        <div class="d-flex align-items-center">
                          <span
                            :class="[
                              'status-dot',
                              office.status == 1 ? 'bg-success' : 'bg-danger',
                              'me-2',
                            ]"
                          ></span>
                          <span
                            :class="[
                              'small',
                              office.status == 1 ? 'text-success' : 'text-danger',
                            ]"
                          >
                            {{ office.status == 1 ? "نشط" : "موقف" }}
                          </span>
                        </div>
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            @click="
                              $router.push({
                                name: 'edit_office',
                                params: { id: office.id },
                              })
                            "
                            class="btn btn-white btn-icon"
                            title="تعديل"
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

                          <button
                            v-if="office.status == 1"
                            @click="change_status(office.id, office.status)"
                            class="btn btn-icon btn-outline-warning"
                            title="تعطيل"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-ban"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <line x1="5.7" y1="5.7" x2="18.3" y2="18.3" />
                            </svg>
                          </button>

                          <button
                            v-else
                            @click="change_status(office.id, office.status)"
                            class="btn btn-icon btn-outline-success"
                            title="تفعيل"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-check"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M5 12l5 5l10 -10" />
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
import { ref, watch, nextTick } from "vue";
import { useRoute } from "vue-router";
import { useUiStore } from "@/store/ui";
import api from "@/services/api";
import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import SearchBar from "@/components/ui/SearchBar.vue";

// --- State ---
const route = useRoute();
const ui = useUiStore();

const offices = ref([]);
const dataUrl = "/api/office/";
const pagination_data = ref(null);
const urlArgs = ref("");
const form_errors = ref([]);
const isLoading = ref(false);

// --- Actions ---
const change_status = async (id, status) => {
  if ((await confirm("تغيير حالة المكتب؟")) !== true) return false;

  const url = dataUrl + id + "/change_status/";
  ui.setLoading(true);

  try {
    await api.post(url, { status: !status });

    const index = offices.value.findIndex((item) => item.id === id);
    if (index !== -1) {
      offices.value[index].status = !status; // Update the specific item
    }
  } catch (error) {
    form_errors.value = error.response.data.fields;
  } finally {
    ui.setLoading(false);
  }
};

const getData = async (url) => {
  isLoading.value = true;
  try {
    const response = await api.get(url);

    if (response && response.data) {
      offices.value = response.data.results;
      pagination_data.value = response.data;

      // Sync urlArgs with what the API actually returned
      const urlParams = new URL(response.request.responseURL);
      urlArgs.value = urlParams.search;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Failed to fetch offices:", error);
  } finally {
    isLoading.value = false;
  }
};

// --- Lifecycle ---

watch(
  () => route.query,
  (newQuery) => {
    // Build search string from the current route state
    const params = new URLSearchParams(newQuery).toString();
    const finalUrl = dataUrl + (params ? `?${params}` : "");

    getData(finalUrl);
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
