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
                <router-link :to="{ name: 'add_agent' }" class="btn btn-primary d-sm-inline-block">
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
              <SearchBar :dataUrl="dataUrl" />
              <!-- search -->
              <div class="table-responsive">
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
                          <span :class="agent.status == 1 ? 'text-success' : 'text-danger'">
                            {{ agent.status == 1 ? 'نشط' : 'معطل' }}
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
                            :disabled="actionLoading"
                            @click="change_status(agent)"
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
                            :disabled="actionLoading"
                            @click="change_status(agent)"
                            class="btn btn-icon btn-outline-info"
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
                    <tr v-if="!agents.length && !isLoading">
                      <td colspan="100%" class="py-4 text-center text-muted">لا توجد بيانات</td>
                    </tr>
                    <tr v-if="isLoading">
                      <td colspan="100%" class="text-center">
                        <LoadingIndicator :active="isLoading" />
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
import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import PaginationBar from '@/components/ui/PaginationBar.vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import { useApiAction } from '@/composables/useApiAction';
import { usePagination } from '@/composables/usePagination';

// --- State ---
const dataUrl = '/api/agent/';

// ---- Composables -----
const { items: agents, pagination_data, isLoading } = usePagination(dataUrl);
const { performAction, isLoading: actionLoading } = useApiAction();

/**
 * Toggles the agent's status (Active/Inactive)
 */
const change_status = async (agent) => {
  const newStatus = !agent.status;

  const result = await performAction(`${dataUrl}${agent.id}/change_status/`, {
    confirmMsg: 'هل أنت متأكد من تغيير حالة المندوب؟',
    successMsg: newStatus == 1 ? 'تم تفعيل المندوب بنجاح' : 'تم تعطيل المندوب بنجاح',
    method: 'post',
    body: { status: newStatus },
  });

  if (result && result.success) {
    agent.status = newStatus;
  }
};
</script>
