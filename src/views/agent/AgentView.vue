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
              <h2 class="page-title">قائمة المندوبين</h2>
            </div>
            <!-- Page title actions -->
            <div class="col-auto ms-auto d-print-none">
              <div class="btn-list">
                <router-link to="/agent/add/" class="btn btn-primary d-sm-inline-block">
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
                  إضافة مندوب جديد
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
              <div v-if="agents.length" class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">#</th>
                      <th>المندوب</th>
                      <th>الحالة</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="agent in agents"
                      :key="agent.id"
                      :class="{ 'opacity-75': agent.status == 0 }"
                    >
                      <td>
                        <span class="text-muted small">#{{ agent.id }}</span>
                      </td>

                      <td>
                        <div class="d-flex align-items-center">
                          <span
                            :class="[
                              'avatar avatar-sm me-2',
                              agent.status == 1 ? 'bg-blue-lt' : 'bg-gray-lt',
                            ]"
                          >
                            {{ agent.name.charAt(0) }}
                          </span>
                          <div class="font-weight-medium">{{ agent.name }}</div>
                        </div>
                      </td>

                      <td>
                        <div class="d-flex align-items-center">
                          <span
                            :class="[
                              'status-dot',
                              agent.status == 1 ? 'bg-success' : 'bg-danger',
                              'me-2',
                            ]"
                          ></span>
                          <span
                            :class="agent.status == 1 ? 'text-success' : 'text-danger'"
                          >
                            {{ agent.status == 1 ? "نشط" : "معطل" }}
                          </span>
                        </div>
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            @click="
                              $router.push({
                                name: 'edit_agent',
                                params: { id: agent.id },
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
                            v-if="agent.status == 1"
                            @click="change_status(agent.id, agent.status)"
                            class="btn btn-icon btn-outline-warning"
                            title="تعطيل"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-player-pause"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path
                                d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"
                              />
                              <path
                                d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"
                              />
                            </svg>
                          </button>

                          <button
                            v-else
                            @click="change_status(agent.id, agent.status)"
                            class="btn btn-icon btn-outline-info"
                            title="تفعيل"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-player-play"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M7 4v16l13 -8z" />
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
const isLoading = ref(false);

const agents = ref([]);
const dataUrl = "/api/agent/";
const pagination_data = ref(null);
const form_errors = ref([]);

// --- Actions ---

const getData = async () => {
  isLoading.value = true;
  const queryString = new URLSearchParams(route.query).toString();
  const finalUrl = dataUrl + (queryString ? `?${queryString}` : "");

  try {
    const response = await api.get(finalUrl);
    if (response?.data) {
      agents.value = response.data.results;
      pagination_data.value = response.data;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Failed to fetch agents:", error);
  } finally {
    isLoading.value = false;
  }
};

const change_status = async (id, status) => {
  // Uses the Tauri-friendly confirm override from App.vue
  if ((await confirm("تغيير حالة المندوب؟")) !== true) return false;

  const url = `${dataUrl}${id}/change_status/`;
  ui.setLoading(true);
  try {
    await api.post(url, { status: !status });
    const index = agents.value.findIndex((item) => item.id === id);
    if (index !== -1) {
      agents.value[index].status = !status;
    }
  } catch (error) {
    form_errors.value = error.response?.data || "Error updating status";
  } finally {
    ui.setLoading(false);
  }
};

// --- The Watcher  ---

watch(
  () => route.query,
  () => {
    getData();
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
