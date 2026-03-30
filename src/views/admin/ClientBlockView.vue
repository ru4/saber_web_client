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
                <table
                  class="table card-table table-vcenter text-nowrap datatable table-hover"
                >
                  <thead>
                    <tr>
                      <th class="text-right">
                        الاسم
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          class="icon icon-sm text-dark icon-thick"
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
                          <polyline points="6 15 12 9 18 15" />
                        </svg>
                      </th>
                      <th class="text-right">رقم الجواز</th>
                      <th class="text-right">ملاحظة</th>
                      <th class="text-right">آخر تعديل</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="client in clients" :key="client.id">
                      <td
                        @click="
                          $router.push({
                            name: 'detail_client',
                            params: { id: client.id },
                          })
                        "
                        class="cursor-pointer text-right"
                      >
                        {{ client.name }}
                      </td>
                      <td class="text-right">
                        {{ client.passport_no }}
                      </td>
                      <td>
                        {{ client.notes }}
                      </td>
                      <td class="text-right">
                        {{ client.modified }}
                      </td>
                      <td class="text-start">
                        <div class="btn-list flex-nowrap">
                          <button
                            class="btn d-sm-inline-block"
                            @click="
                              $router.push({
                                name: 'detail_client',
                                params: { id: client.id },
                              })
                            "
                          >
                            <span class="mx-1">عرض</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-arrow-left"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                              <line x1="5" y1="12" x2="11" y2="18"></line>
                              <line x1="5" y1="12" x2="11" y2="6"></line>
                            </svg>
                          </button>
                          <button
                            class="btn d-sm-inline-block"
                            @click="unblock_client(client.id)"
                          >
                            <span class="mx-1">الغاء الحظر</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-edit"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                              <path
                                d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                              ></path>
                              <path
                                d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                              ></path>
                              <path d="M16 5l3 3"></path>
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

      <!-- footer -->
    </div>
  </div>
</template>

<style>
.users .dropdown-menu {
  inset: auto auto 0px 0px;
}
</style>

<script setup>
import { ref, watch, nextTick } from "vue";
import { useRoute } from "vue-router";
import { useUiStore } from "@/store/ui";
import PaginationBar from "@/components/ui/PaginationBar.vue";
import SearchBar from "@/components/ui/SearchBar.vue";

import api from "@/services/api";

// --- State ---
const route = useRoute();
const uiStore = useUiStore();
const clients = ref([]);
const dataUrl = "/api/client/blocked_clients/";
const searchUrl = "/admin/block-list/";
const pagination_data = ref(null);
const msg = ref(""); // Define msg as a reactive variable
const form_errors = ref({}); // Define form_errors as a reactive variable

// --- Actions ---

/**
 * Fetches the list of blocked clients
 */
const getData = async (url) => {
  try {
    const response = await api.get(url);
    clients.value = response.data.results;
    pagination_data.value = response.data;
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Fetch Data Error:", error);
  }
};

/**
 * Unblocks a client and removes them from the current view
 */
const unblock_client = async (id) => {
  const isConfirmed = await confirm("هل أنت متأكد من إلغاء حظر العميل؟");
  if (!isConfirmed) return false;

  const url = `/api/client/${id}/unblock/`;

  try {
    // Use await directly instead of .then()
    await api.post(url, { status: 1 });

    // SUCCESS: Remove the client from the local array immediately
    // This provides a fast, "snappy" UI experience
    clients.value = clients.value.filter((client) => client.id !== id);

    // Optional: notify success
    uiStore.notify("تم إلغاء حظر العميل بنجاح");
  } catch (error) {
    // If the request fails, the code jumps here
    if (error.response?.data) {
      form_errors.value = error.response.data.fields;
      msg.value = error.response.data.detail || "فشل إلغاء الحظر";
    }
    console.error("Unblock Error:", error);
  }
};

watch(
  () => route.query,
  (newQuery) => {
    // Convert the query object { page: 2 } into a string "?page=2"
    const searchParams = new URLSearchParams(newQuery).toString();
    getData(dataUrl + (searchParams ? `?${searchParams}` : ""));
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
