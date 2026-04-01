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
              <h2 class="page-title">قائمة المستخدمين</h2>
            </div>
            <!-- Page title actions -->
            <div class="col-auto ms-auto d-print-none">
              <div class="btn-list">
                <router-link
                  to="/admin/users/add/"
                  class="btn btn-primary d-sm-inline-block"
                >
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
                  إضافة مستخدم جديد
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
              <!-- <div class="card-header"> -->
              <!-- <h3 class="card-title">العملاء</h3> -->
              <!-- </div> -->
              <SearchBar :dataUrl="dataUrl" />

              <div class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th>المستخدم</th>
                      <th>حالة الحساب</th>
                      <th>الدور</th>
                      <th>التحقق (2FA)</th>
                      <th>النشاط</th>
                      <th>الهاتف</th>
                      <th class="w-1"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="user in users" :key="user.id">
                      <td>
                        <div class="d-flex align-items-center">
                          <span class="avatar avatar-sm me-2">{{
                            user.username.charAt(0).toUpperCase()
                          }}</span>
                          <div class="flex-fill">
                            <div class="font-weight-medium">{{ user.username }}</div>
                            <div class="text-muted small">
                              {{ user.first_name }} {{ user.last_name }}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td>
                        <div class="d-flex align-items-center">
                          <span
                            :class="[
                              'status-dot',
                              user.is_active ? 'bg-success' : 'bg-danger',
                              'me-2',
                            ]"
                          ></span>
                          {{ user.is_active ? "نشط" : "موقف" }}
                        </div>
                      </td>

                      <td>
                        <span class="badge badge-outline text-muted">{{
                          user.role_display
                        }}</span>
                      </td>

                      <td>
                        <span
                          :class="[
                            'badge',
                            user.two_step_ver ? 'bg-green-lt' : 'bg-red-lt',
                          ]"
                        >
                          {{ user.two_step_ver ? "مفعل" : "معطل" }}
                        </span>
                      </td>

                      <td class="text-nowrap">
                        <div class="text-muted small" title="آخر دخول">
                          <strong>دخول:</strong> {{ formate_datetime(user.last_login) }}
                        </div>
                        <div class="text-muted small" title="تاريخ الإنشاء">
                          <strong>إنشاء:</strong> {{ formate_datetime(user.date_joined) }}
                        </div>
                      </td>

                      <td class="font-monospace text-muted" style="direction: ltr">
                        {{ user.mobile }}
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap">
                          <button
                            class="btn btn-white btn-icon"
                            title="تعديل"
                            @click="
                              $router.push({ name: 'edit_user', params: { id: user.id } })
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

                          <DropDown>
                            <button
                              class="dropdown-item"
                              @click="$router.push(`/admin/logs/?actor=${user.id}`)"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="icon icon-tabler icon-tabler-history"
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

                                <polyline points="12 8 12 12 14 14"></polyline>

                                <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"></path>
                              </svg>
                              سجل الحركة
                            </button>

                            <button
                              v-if="user.two_step_ver"
                              @click="reset2fa(user)"
                              class="dropdown-item text-danger"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="icon icon-tabler icon-tabler-2fa"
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
                                  d="M7 16h-4l3.47 -4.66a2 2 0 1 0 -3.47 -1.54"
                                ></path>

                                <path d="M10 16v-8h4"></path>

                                <line x1="10" y1="12" x2="13" y2="12"></line>

                                <path d="M17 16v-6a2 2 0 0 1 4 0v6"></path>

                                <line x1="17" y1="13" x2="21" y2="13"></line>
                              </svg>
                              إعادة تعيين 2FA
                            </button>

                            <button
                              @click="force_change_password(user)"
                              class="dropdown-item"
                              :disabled="user.must_change_password"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="icon icon-tabler icon-tabler-lock-access"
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

                                <path d="M4 8v-2a2 2 0 0 1 2 -2h2"></path>

                                <path d="M4 16v2a2 2 0 0 0 2 2h2"></path>

                                <path d="M16 4h2a2 2 0 0 1 2 2v2"></path>

                                <path d="M16 20h2a2 2 0 0 0 2 -2v-2"></path>

                                <rect x="8" y="8" width="8" height="8" rx="1"></rect>
                              </svg>
                              {{
                                user.must_change_password
                                  ? "تغيير المرور مفعل"
                                  : "إجبار تغيير المرور"
                              }}
                            </button>
                          </DropDown>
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

<style>
.users .dropdown-menu {
  inset: auto auto 0px 0px;
}
</style>

<script setup>
import { ref, watch, nextTick } from "vue";
import { useUiStore } from "@/store/ui";
import { useRoute } from "vue-router";
import PaginationBar from "@/components/ui/PaginationBar.vue";
import SearchBar from "@/components/ui/SearchBar.vue";

import DropDown from "@/components/ui/DropDown.vue";
import { formate_datetime } from "@/utils/utils.js";
import api from "@/services/api";

// --- State ---
const uiStore = useUiStore();
const route = useRoute();
const users = ref([]);
const dataUrl = "/api/user/"; // The dataUrl should be a constant or reactive
const pagination_data = ref(null);

const form_errors = ref([]);

// --- Actions ---
const force_change_password = async (user) => {
  // 1. Native or custom confirmation
  const isConfirmed = await confirm(
    "سيتم إجبار المستخدم على تغيير كلمة المرور عند الدخول التالي!"
  );

  if (isConfirmed !== true) return false;

  // 2. Use the 'api' instance we configured
  // Assuming dataUrl is something like '/api/users/'
  await api.post(`${dataUrl}${user.id}/force_password_change/`);

  // 3. Success: Update the local user object immediately
  // This provides instant UI feedback (disabling the button)
  user.must_change_password = true;

  uiStore.notify("تم تحديث حالة المستخدم بنجاح");
};

/**
 * Resets 2FA for a specific user
 */
const reset2fa = async (user) => {
  const isConfirmed = await confirm("سيتم اعادة ضبط جهاز التحقق بخطوتين!");
  if (!isConfirmed) return false;

  try {
    // Logic: We send a patch to the user endpoint with reset2fa instruction
    await api.post(`${dataUrl}${user.id}/reset_2fa/`);

    // Success: Update the local UI state immediately
    user.two_step_ver = false;

    // If you have a notification system:
    uiStore.notify("تم إعادة ضبط التحقق بخطوتين بنجاح");
  } catch (error) {
    // Handle error directly from the response
    if (error.response?.data) {
      form_errors.value = error.response.data.fields;
    }
    console.error("2FA Reset Error:", error);
  }
};

/**
 * Fetches user list with pagination/search support
 */

const getData = async (url) => {
  try {
    const response = await api.get(url);
    if (response && response.data) {
      users.value = response.data.results;
      pagination_data.value = response.data;

      await nextTick();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } catch (error) {
    console.error("Failed to fetch users:", error);
  }
};
// --- Lifecycle ---
watch(
  () => route.query,
  (newQuery) => {
    const searchParams = new URLSearchParams(newQuery).toString();
    const finalUrl = dataUrl + (searchParams ? `?${searchParams}` : "");
    getData(finalUrl);
  },
  { deep: true, immediate: true } // handles initial load too
);
</script>
