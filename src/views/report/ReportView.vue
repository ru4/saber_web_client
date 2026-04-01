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
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">الحالة</th>
                      <th>كود الفحص</th>
                      <th class="text-center">كود العينة</th>
                      <th class="text-center">تاريخ الفحص</th>
                      <th class="text-center">التقارير الصادرة</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="report in reports" :key="report.id">
                      <td>
                        <div class="d-flex align-items-center justify-content-center">
                          <span
                            :class="[
                              'status-dot',
                              report.moderation_status == 0 ? 'bg-warning' : 'bg-success',
                            ]"
                            :title="
                              report.moderation_status == 0
                                ? 'قيد المراجعة'
                                : 'تم الاعتماد'
                            "
                          ></span>
                        </div>
                      </td>

                      <td>
                        <code class="text-azure fw-bold font-monospace">
                          {{ report.report_uid }}
                        </code>
                      </td>

                      <td class="text-center">
                        <span class="badge badge-outline text-muted font-monospace">
                          {{ report.sample_data.blood_test_uid }}
                        </span>
                      </td>

                      <td class="text-center text-muted small">
                        {{ report.report_date }}
                      </td>

                      <td class="text-center">
                        <DropDown :count="report.reports_issues?.length">
                          <div class="dropdown-header">قائمة التقارير المصدرة</div>

                          <a
                            v-for="issue in report.reports_issues"
                            :key="issue.id"
                            @click.prevent="open_report_issue(issue)"
                            class="dropdown-item d-flex align-items-center"
                            href="#"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              :class="[
                                'icon me-2',
                                issue.status == 1 ? 'text-green' : 'text-red',
                              ]"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path
                                d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"
                              />
                              <path d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4" />
                              <rect x="7" y="13" width="10" height="8" rx="2" />
                            </svg>

                            <span
                              :class="[
                                'badge badge-sm me-2',
                                issue.is_english ? 'bg-info-lt' : 'bg-success-lt',
                              ]"
                            >
                              {{ issue.is_english ? "EN" : "AR" }}
                            </span>

                            <span class="flex-fill">تقرير {{ issue.created }}</span>
                          </a>

                          <div class="dropdown-divider"></div>

                          <button @click="creat_new_issue(report)" class="dropdown-item">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon me-2 text-muted"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                              <path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5" />
                              <path
                                d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73"
                              />
                              <line x1="6" y1="9" x2="18" y2="9" />
                              <line x1="6" y1="12" x2="9" y2="12" />
                              <line x1="6" y1="15" x2="8" y2="15" />
                            </svg>
                            إصدار تقرير جديد (AR)
                          </button>

                          <button
                            @click="creat_new_issue(report, true)"
                            class="dropdown-item"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon me-2 text-info"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                              <path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5" />
                              <path
                                d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73"
                              />
                              <line x1="6" y1="9" x2="18" y2="9" />
                              <line x1="6" y1="12" x2="9" y2="12" />
                              <line x1="6" y1="15" x2="8" y2="15" />
                            </svg>
                            إصدار تقرير إنجليزي (EN)
                          </button>
                        </DropDown>
                      </td>

                      <td>
                        <div class="btn-list flex-nowrap justify-content-end">
                          <button
                            v-if="role == ROLES.ADMIN"
                            @click="
                              $router.push({
                                name: 'moderations_object',
                                params: { content_type_id: 7, object_id: report.id },
                              })
                            "
                            class="btn btn-white btn-icon"
                            title="سجل المراجعة"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler-history"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                            >
                              <path d="M12 8l0 4l2 2" />
                              <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                            </svg>
                          </button>

                          <button
                            @click="
                              $router.push({
                                name: 'edit_report',
                                params: { id: report.report_uid },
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
import { ref, watch, nextTick, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";
import { ROLES } from "@/constants.js";

import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import SearchBar from "@/components/ui/SearchBar.vue";

import DropDown from "@/components/ui/DropDown.vue";
import api from "@/services/api";

// --- State ---
const router = useRouter();
const route = useRoute();
const ui = useUiStore();
const reports = ref([]);
const dataUrl = "/api/report/";
const pagination_data = ref(null);
const urlArgs = ref("");
const auth = useAuthStore();
const isLoading = ref(false);

// --- Helpers ---
const role = computed(() => auth.user?.role);

// --- Actions ---
const open_report_issue = (issue) => {
  const routeName = issue.is_english
    ? "report_issue_with_pin_en"
    : "report_issue_with_pin";

  const url = router.resolve({
    name: routeName,
    params: { pin: issue.random_pin, issue_uid: issue.issue_uid },
  });
  window.open(url.href, "_blank");
};

const creat_new_issue = async (report, is_english = false) => {
  if (
    (await confirm(
      "إذا أصدرت تقرير جديد سيتم إلغاء التقرير السابق لهذا الفحص بدون عودة."
    )) !== true
  )
    return false;
  ui.setLoading(true);
  try {
    const issue_response = await api.post("/api/report-issue/", {
      report: report.id,
      is_english: is_english,
    });
    report.reports_issues.forEach(function (issue) {
      issue.status = 0;
    });
    report.reports_issues.unshift(issue_response.data);
    ui.notify({ message: "تم إصدار التقرير بنجاح", type: "success" });
  } catch {
    //
  } finally {
    ui.setLoading(false);
  }
};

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
