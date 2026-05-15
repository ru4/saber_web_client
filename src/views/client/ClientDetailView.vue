<template>
  <MainLayout>
    <template #page-title>
      <h2 class="page-title">ملف العميل</h2>
    </template>

    <template #page-body>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12 col-lg-6">
              <div class="card shadow-sm">
                <div v-if="isLoading" class="progress progress-sm card-progress">
                  <div class="progress-bar progress-bar-indeterminate"></div>
                </div>

                <div class="card-header">
                  <h4 class="card-title">البيانات الشخصية</h4>
                  <div class="card-actions btn-list">
                    <button
                      v-if="[ROLES.ADMIN, ROLES.RECEPTIONIST, ROLES.DOCTOR].includes(role)"
                      @click="$router.push({ name: 'edit_client', params: { id: client.id } })"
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
                        <path d="M9 7h-3a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-3" />
                        <path d="M9 15h3l8.5 -8.5a1.5 1.5 0 0 0 -3 -3l-8.5 8.5v3" />
                        <line x1="16" y1="5" x2="19" y2="8" />
                      </svg>
                    </button>

                    <button
                      v-if="[ROLES.ADMIN, ROLES.DOCTOR].includes(role)"
                      @click="
                        $router.push({
                          name: 'moderations_object',
                          params: { content_type_id: 5, object_id: client.id },
                        })
                      "
                      class="btn btn-white btn-icon"
                      title="سجل التعديلات"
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
                      v-if="client.status == 1 && [ROLES.ADMIN, ROLES.DOCTOR].includes(role)"
                      @click="openModal"
                      class="btn btn-white btn-icon text-danger"
                      title="حظر"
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
                  </div>
                </div>

                <div class="card-body">
                  <WarningCard
                    v-if="client?.status == 0 || client?.moderation_status == 0"
                    :message="
                      client?.status == 0
                        ? 'هذا العميل محظور حالياً.'
                        : 'هناك تعديلات قيد الانتظار لم تتم الموافقة عليها بعد.'
                    "
                    :warningType="client?.status == 0 ? 'alert-danger' : 'alert-info'"
                  />

                  <div class="row align-items-center mb-4">
                    <div class="col-auto">
                      <span
                        class="avatar avatar-xl rounded shadow-sm border"
                        :style="client.photo ? { backgroundImage: `url(${client.photo})` } : {}"
                      >
                        <!-- <img v-if="!client.photo" src="/static/default-avatar.png" /> -->
                      </span>
                    </div>
                    <div class="col">
                      <h2 class="m-0">{{ client.name || client.name_en }}</h2>
                      <div class="text-muted small">
                        رقم الجواز: <code>{{ client.passport_no }}</code>
                      </div>
                    </div>
                    <div class="col-auto" v-if="client.passport">
                      <a
                        :href="client.passport"
                        target="_blank"
                        class="btn btn-sm btn-ghost-primary"
                        >عرض الجواز</a
                      >
                    </div>
                  </div>

                  <div class="row g-3 mb-4">
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">تاريخ الميلاد</label>
                      <div class="fw-medium">{{ client.dob }}</div>
                    </div>
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">الجنسية</label>
                      <div class="fw-medium">{{ client.nationality_display }}</div>
                    </div>
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">المهنة</label>
                      <div class="fw-medium">{{ client.occupation_name }}</div>
                    </div>
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">الحالة الاجتماعية</label>
                      <div class="fw-medium">{{ client.marital_status_display }}</div>
                    </div>
                  </div>

                  <div class="row g-3 border-top mb-4">
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">رقم الجواز</label>
                      <div class="fw-medium">
                        {{ client.passport_no }}
                      </div>
                    </div>

                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">مكان الاصدار</label>
                      <div class="fw-medium">
                        {{ client.place_of_issue }}
                      </div>
                    </div>

                    <div class="col-12 col-md-6">
                      <label class="form-label text-muted small">تاريخ الاصدار</label>

                      <div class="fw-medium">
                        {{ client.date_of_issue }}
                      </div>
                    </div>
                  </div>

                  <div class="row g-3 border-top">
                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">رقم الهاتف</label>
                      <div class="fw-medium font-monospace">
                        {{ client.mobile }}
                      </div>
                    </div>

                    <div class="col-6 col-md-3">
                      <label class="form-label text-muted small">طول العميل</label>
                      <div class="fw-medium text-muted">
                        {{ client.height ? client.height + ' سم' : 'غير مسجل' }}
                      </div>
                    </div>

                    <div class="col-12 col-md-6">
                      <label class="form-label text-muted small">تاريخ آخر فحص</label>
                      <div class="d-flex align-items-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          class="icon icon-tabler-calendar-stats me-2 text-muted"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          stroke-width="2"
                          stroke="currentColor"
                          fill="none"
                        >
                          <path
                            d="M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4"
                          />
                          <path d="M18 14v4h4" />
                          <circle cx="18" cy="18" r="4" />
                          <path d="M15 3v4" />
                          <path d="M7 3v4" />
                          <path d="M3 11h16" />
                        </svg>
                        <span class="fw-bold">{{
                          get_last_date_tests() || 'لا يوجد فحوصات سابقة'
                        }}</span>
                      </div>
                    </div>
                  </div>

                  <div v-if="client.notes" class="mt-4 p-3 bg-muted-lt rounded">
                    <label class="form-label text-muted small mb-1">ملاحظات عامة</label>
                    <p class="mb-0 small text-dark">{{ client.notes }}</p>
                  </div>
                </div>
              </div>

              <div class="card mt-3 shadow-sm border-start">
                <div class="card-header py-2">
                  <h4 class="card-title">بيانات المكتب والخطاب</h4>
                </div>
                <div class="card-body">
                  <div class="row g-3">
                    <div class="col-4">
                      <label class="form-label text-muted small">رقم الطلب</label>
                      <div class="fw-bold">{{ client.application_no || '-' }}</div>
                    </div>
                    <div class="col-4">
                      <label class="form-label text-muted small">رقم الخطاب</label>
                      <div class="fw-bold">{{ client.letter_no || '-' }}</div>
                    </div>
                    <div class="col-4">
                      <label class="form-label text-muted small">تاريخ الخطاب</label>
                      <div class="fw-bold">{{ get_letter_date() || '-' }}</div>
                    </div>
                    <div class="col-6">
                      <label class="form-label text-muted small">اسم المكتب</label>
                      <div class="fw-medium">{{ client.office_name || '-' }}</div>
                    </div>
                    <div class="col-6">
                      <label class="form-label text-muted small">اسم المندوب</label>
                      <div class="fw-medium">{{ client.agent_name || '-' }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-12 col-lg-6">
              <InternalNote :clientID="clientID"></InternalNote>

              <div
                v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR || role == ROLES.LAB"
                class="card mt-3 shadow-sm"
              >
                <div class="card-header">
                  <h4 class="card-title">عينات الدم</h4>
                  <div class="card-actions">
                    <button
                      v-if="role == ROLES.ADMIN || role == ROLES.LAB"
                      @click="$router.push({ name: 'height_client', params: { id: client.id } })"
                      class="btn btn-sm btn-primary"
                    >
                      عينة جديدة +
                    </button>
                  </div>
                </div>
                <div class="table-responsive">
                  <ClientSamplesTable :samples="clientSamples" :loading="isSamplesLoading" />
                </div>
              </div>

              <div v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR" class="card mt-3 shadow-sm">
                <div class="card-header">
                  <h4 class="card-title">الفحوصات والتقارير</h4>
                </div>
                <div
                  ref="scrollContainerReports"
                  class="table-responsive"
                  style="max-height: 400px; overflow-y: auto"
                >
                  <table class="table card-table table-vcenter">
                    <thead>
                      <tr>
                        <th>الحالة</th>
                        <th>كود العينة</th>
                        <th>تاريخ الفحص</th>
                        <th>التقارير الصادرة</th>
                        <th>الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      <infinite-scroll
                        :container="$refs.scrollContainerReports"
                        :api-endpoint="`/api/report/?report_client=${clientID}`"
                      >
                        <template v-slot="{ item }">
                          <ClientReportsTable :report="item" :show-report-uid="false" />
                        </template>
                      </infinite-scroll>
                    </tbody>
                  </table>
                </div>
              </div>

              <div v-if="role == ROLES.ADMIN" class="card mt-3 shadow-sm">
                <div class="card-header py-2 bg-muted-lt">
                  <h4 class="card-title">سجل العمليات</h4>
                </div>
                <div
                  ref="scrollContainerLogs"
                  class="table-responsive"
                  style="max-height: 400px; overflow-y: auto"
                >
                  <table class="table card-table table-vcenter">
                    <tbody>
                      <infinite-scroll
                        :api-endpoint="`/api/activity/?target_object_id=${clientID}`"
                        :container="$refs.scrollContainerLogs"
                      >
                        <template v-slot="{ item }">
                          <tr>
                            <td class="w-1">
                              <span class="avatar avatar-xs rounded-circle bg-muted-lt">{{
                                item.actor?.charAt(0)
                              }}</span>
                            </td>
                            <td>
                              <div class="small fw-bold">{{ item.actor }}</div>
                              <div class="text-muted extra-small">{{ item.verb }}</div>
                            </td>
                            <td class="text-end">
                              <div class="fw-medium small text-dark">
                                {{ formate_datetime(item.timestamp) }}
                              </div>
                              <div class="text-muted extra-small">منذ {{ item.timesince }}</div>
                            </td>
                          </tr>
                        </template>
                      </infinite-scroll>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ModalWindow :visible="showModalBlockClient" @close="showModalBlockClient = false">
        <form id="blockNoteForm" v-on:submit.prevent="block_client">
          <div class="modal-content border-0">
            <div class="modal-header bg-danger-lt">
              <h5 class="modal-title text-danger">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="icon icon-tabler-ban me-2"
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
                تأكيد حظر العميل
              </h5>
              <button
                type="button"
                class="btn-close"
                @click="showModalBlockClient = false"
              ></button>
            </div>
            <div class="modal-body">
              <div class="alert alert-warning">
                سيتم منع إصدار أي تقارير جديدة لهذا العميل فور تأكيد الحظر.
              </div>
              <div class="mb-3">
                <label for="blockNoteText" class="form-label fw-bold">سبب الحظر (ملاحظة)</label>
                <textarea
                  v-model="note"
                  class="form-control"
                  :class="form_errors.note ? 'is-invalid' : ''"
                  id="blockNoteText"
                  placeholder="اكتب سبب الحظر هنا..."
                  rows="3"
                ></textarea>
                <div class="invalid-feedback">{{ form_errors.note?.[0] }}</div>
              </div>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-link link-secondary me-auto"
                @click="showModalBlockClient = false"
              >
                إلغاء
              </button>
              <button class="btn btn-danger" :disabled="actionLoading" type="submit">
                تأكيد الحظر
              </button>
            </div>
          </div>
        </form>
      </ModalWindow>
    </template>
  </MainLayout>
</template>
<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

import ClientReportsTable from '@/components/client/ClientReportsTable.vue';
import ClientSamplesTable from '@/components/client/ClientSamplesTable.vue';
import InternalNote from '@/components/client/InternalNote.vue';
import InfiniteScroll from '@/components/ui/InfiniteScroll.vue';
import ModalWindow from '@/components/ui/ModalWindow.vue';
import WarningCard from '@/components/ui/WarningCard.vue';
import { useApiAction } from '@/composables/useApiAction';
import { useDetail } from '@/composables/useDetail'; // 1. Import useDetail
import { useFormErrors } from '@/composables/useFormErrors';
import { useList } from '@/composables/useList';
import { ROLES } from '@/constants.js';
import MainLayout from '@/layouts/MainLayout.vue';
import { useAuthStore } from '@/store/auth';
import { formate_datetime } from '@/utils/utils';

// --- Composables ---
const route = useRoute();
const auth = useAuthStore();
const { performAction, isLoading: actionLoading } = useApiAction();
const { form_errors, setErrors, clearErrors } = useFormErrors();

// --- State ---
const showModalBlockClient = ref(false);
const note = ref('');

const canAccessSamples = computed(() =>
  [ROLES.ADMIN, ROLES.DOCTOR, ROLES.LAB].includes(role.value)
);

// --- Helpers ---
const role = computed(() => auth.user?.role);
const clientID = computed(() => route.params.id);

// --- Composables ---
const { form: client, isLoading } = useDetail(
  '/api/client/',
  {},
  {
    // We can pass an onSuccess if we need to do something extra after fetch
    onSuccess: (data) => {
      console.log('Client data loaded:', data.name);
    },
  }
);

const { items: clientSamples, isLoading: isSamplesLoading } = useList(
  `/api/sample/?client=${clientID.value}`,
  { enabled: canAccessSamples }
);

// --- Actions ---

const openModal = () => {
  showModalBlockClient.value = true;
};

const block_client = async () => {
  if (!note.value) {
    alert('يجب عليك تقديم ملاحظة قبل حظر العميل.');
    return;
  }
  clearErrors();

  const result = await performAction(`/api/client/${client.value.id}/block/`, {
    method: 'post',
    body: { note: note.value },
    confirmMsg: 'هل أنت متأكد من حظر العميل؟',
    successMsg: 'تم حظر العميل بنجاح',
  });

  if (result === null) {
    // User cancelled
    return;
  }

  if (result.success) {
    client.value.status = 0; // Update local state
    showModalBlockClient.value = false;
    note.value = '';
  } else {
    setErrors(result.error);
  }
};

// These can now access client.value directly from useDetail
const get_last_date_tests = () => client.value.last_report_date;
const get_letter_date = () => client.value.letter_date;
</script>

<style scoped>
.client-logs-table {
  max-height: 583px;
}
.avatar {
  background-size: contain;
}
</style>
