<template>
  <LoadingIndicator :active="isLoading" />
  <div class="table-responsive">
    <table class="table card-table table-vcenter table-striped table-hover">
      <thead>
        <tr>
          <th class="w-1 text-center">الحالة</th>
          <th v-if="showReportUid" class="text-center">كود الفحص</th>
          <th class="text-center">كود العينة</th>
          <th class="text-center">تاريخ الفحص</th>
          <th class="text-center">التقارير الصادرة</th>
          <th class="w-1 text-end">الإجراءات</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="report in reports" :key="report.report_uid || report.id">
          <td>
            <div class="d-flex justify-content-center">
              <span
                :class="[
                  'status-dot status-dot-animated',
                  report.moderation_status == 0 ? 'bg-warning' : 'bg-success',
                ]"
                :title="report.moderation_status == 0 ? 'قيد المراجعة' : 'تم الاعتماد'"
              ></span>
            </div>
          </td>

          <td v-if="showReportUid" class="text-center">
            <code class="text-azure fw-bold font-monospace">{{ report.report_uid }}</code>
          </td>

          <td class="text-center">
            <code class="text-monospace text-muted fw-bold font-monospace">
              {{ report.sample_data?.blood_test_uid || "-" }}
            </code>
          </td>

          <td class="text-center text-muted small">{{ report.report_date || "-" }}</td>

          <td class="text-center">
            <DropDown :count="report.reports_issues?.length">
              <div class="dropdown-header">قائمة التقارير المصدرة</div>

              <a
                v-for="issue in report.reports_issues"
                :key="issue.id"
                @click.prevent="handleOpenReportIssue(issue)"
                href="#"
                class="dropdown-item d-flex align-items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  :class="['icon me-2', issue.status == 1 ? 'text-green' : 'text-red']"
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

              <button
                v-if="canCreateIssueAr"
                @click="handleCreateNewIssue(report, false)"
                class="dropdown-item"
              >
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
                إصدار تقرير (AR)
              </button>

              <button
                v-if="canCreateIssueEn"
                @click="handleCreateNewIssue(report, true)"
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
                إصدار تقرير (EN)
              </button>
            </DropDown>
          </td>

          <td class="text-end">
            <div class="btn-list flex-nowrap justify-content-end">
              <button
                v-if="role === ROLES.ADMIN"
                @click="handleModerationClick(report)"
                class="btn btn-white btn-icon"
                title="سجل المراجعة"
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
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <polyline points="12 8 12 12 14 14" />
                  <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                </svg>
              </button>

              <button
                @click="handleEditReport(report)"
                class="btn btn-white btn-icon"
                title="تعديل"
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
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
                  <path
                    d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                  />
                  <path d="M16 5l3 3" />
                </svg>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="!reports.length" class="text-center text-muted py-4">
      لا توجد فحوصات للعرض
    </div>
  </div>
</template>

<script setup>
import DropDown from "@/components/ui/DropDown.vue";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";
import { useAuthStore } from "@/store/auth";
import { ROLES } from "@/constants.js";

import api from "@/services/api";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

const router = useRouter();
const ui = useUiStore();
const auth = useAuthStore();
const isLoading = ref(false);
const role = computed(() => auth.user?.role);

defineProps({
  reports: {
    type: Array,
    default: () => [],
  },

  showReportUid: {
    type: Boolean,
    default: true,
  },

  canCreateIssueAr: {
    type: Boolean,
    default: true,
  },
  canCreateIssueEn: {
    type: Boolean,
    default: true,
  },
});

// --- Actions ---
const handleOpenReportIssue = (issue) => {
  const routeName = issue.is_english
    ? "report_issue_with_pin_en"
    : "report_issue_with_pin";

  const url = router.resolve({
    name: routeName,
    params: { pin: issue.random_pin, issue_uid: issue.issue_uid },
  });
  window.open(url.href, "_blank");
};

const handleCreateNewIssue = async (report, isEnglish = false) => {
  if (
    (await confirm(
      "إذا أصدرت تقرير جديد سيتم إلغاء التقرير السابق لهذا الفحص بدون عودة."
    )) !== true
  )
    return false;

  ui.setLoading(true);

  try {
    const issueResponse = await api.post("/api/report-issue/", {
      report: report.id,
      is_english: isEnglish,
    });

    report.reports_issues.forEach(function (issue) {
      issue.status = 0;
    });
    ui.notify("تم إصدار التقرير بنجاح", "success");

    report.reports_issues.unshift(issueResponse.data);
  } catch (error) {
    console.error("Error creating new issue:", error);
  } finally {
    ui.setLoading(false);
  }
};

const handleModerationClick = (report) => {
  router.push({
    name: "moderations_object",
    params: { content_type_id: 7, object_id: report.id },
  });
};

const handleEditReport = (report) => {
  router.push({
    name: "edit_report",
    params: { id: report.report_uid },
  });
};
</script>
