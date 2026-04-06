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
              <h2 class="page-title">قائمة الحظر</h2>
            </div>
            <!-- Page title actions -->
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <SearchBar :dataUrl="searchUrl" :legends="false" />

              <div class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th>الاسم</th>
                      <th>رقم الجواز</th>
                      <th>الملاحظات</th>
                      <th>آخر تعديل</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="client in clients" :key="client.id">
                      <td>
                        <div class="d-flex align-items-center">
                          <span class="status-dot bg-red me-2"></span>
                          <a
                            href="#"
                            @click.prevent="
                              $router.push({
                                name: 'detail_client',
                                params: { id: client.id },
                              })
                            "
                            class="text-reset font-weight-medium"
                          >
                            {{ client.name }}
                          </a>
                        </div>
                      </td>
                      <td>
                        <code class="text-muted">{{ client.passport_no }}</code>
                      </td>
                      <td class="text-muted small">
                        <div class="text-truncate" style="max-width: 250px" :title="client.notes">
                          {{ client.notes || '—' }}
                        </div>
                      </td>
                      <td class="text-muted small">
                        {{ formate_datetime(client.modified) }}
                      </td>
                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            class="btn btn-icon btn-white"
                            title="عرض"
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
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <circle cx="12" cy="12" r="2" />
                              <path
                                d="M22 12c-2.4 4 -5.4 6 -10 6s-7.6 -2 -10 -6c2.4 -4 5.4 -6 10 -6s7.6 2 10 6"
                              />
                            </svg>
                          </button>
                          <button
                            :disabled="actionLoading"
                            class="btn btn-icon btn-outline-success"
                            title="إلغاء الحظر"
                            @click="unblock_client(client.id)"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-user-check"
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
                              <circle cx="9" cy="7" r="4" />
                              <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                              <path d="M16 11l2 2l4 -4" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr v-if="!clients?.length && !isLoading">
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

      <!-- footer -->
    </div>
  </div>
</template>

<script setup>
import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import PaginationBar from '@/components/ui/PaginationBar.vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import { useApiAction } from '@/composables/useApiAction';
import { usePagination } from '@/composables/usePagination';
import { formate_datetime } from '@/utils/utils.js';

// --- State ---
const dataUrl = '/api/client/blocked_clients/';
const searchUrl = '/admin/block-list/';
const { performAction, isLoading: actionLoading } = useApiAction();

// ---- Composables -----
const { items: clients, pagination_data, isLoading } = usePagination(dataUrl);

// --- Actions ---

/**
 * Unblocks a client and removes them from the current view
 */
const unblock_client = async (id) => {
  const result = await performAction(`/api/client/${id}/unblock/`, {
    confirmMsg: 'هل أنت متأكد من إلغاء حظر العميل؟',
    successMsg: 'تم إلغاء حظر العميل بنجاح',
  });

  if (result && result.success) {
    // remove the client from the list
    clients.value = clients.value.filter((client) => client.id !== id);
  }
};
</script>
