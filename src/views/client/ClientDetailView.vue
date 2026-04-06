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
              <h2 class="page-title">عرض عميل</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12 col-lg-6">
              <div class="card">
                <div class="card-header">
                  <h4 class="card-title">نظرة عامة حول العميل</h4>
                  <span
                    v-if="isLoading"
                    class="spinner-border spinner-border-sm ms-auto"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  <div class="btn-list flex-nowrap card-actions">
                    <button
                      v-if="
                        role == ROLES.ADMIN || role == ROLES.RECEPTIONIST || role == ROLES.DOCTOR
                      "
                      @click="$router.push({ name: 'edit_client', params: { id: client.id } })"
                      class="btn d-sm-inline-block"
                    >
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
                        <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"></path>
                        <path
                          d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                        ></path>
                        <path d="M16 5l3 3"></path>
                      </svg>
                      <span class="mx-1">تعديل</span>
                    </button>
                    <button
                      v-if="role == ROLES.ADMIN"
                      @click="
                        $router.push({
                          name: 'moderations_object',
                          params: { content_type_id: 5, object_id: client.id },
                        })
                      "
                      class="btn d-sm-inline-block"
                    >
                      <!-- Download SVG icon from http://tabler-icons.io/i/history -->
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
                        <polyline points="12 8 12 12 14 14" />
                        <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                      </svg>
                      <span class="mx-1">تاريخ التعديل</span>
                    </button>

                    <template v-if="client.status == 1">
                      <button
                        :disabled="actionLoading"
                        v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR"
                        @click="openModal(client.id)"
                        class="btn btn-danger d-sm-inline-block"
                      >
                        <span class="mx-1">حظر</span>
                      </button>
                    </template>
                  </div>
                </div>
                <div class="card-body">
                  <div v-if="client?.status == 0" class="row">
                    <div class="col-12">
                      <div class="alert alert-danger alert-dismissible" role="alert">
                        <div class="d-flex">
                          <div>
                            <!-- Download SVG icon from http://tabler-icons.io/i/info-circle -->
                            <!-- SVG icon code with class="alert-icon" -->
                          </div>
                          <div>
                            <h4 class="alert-title">محظور</h4>
                            <div class="text-muted">هذا العميل تم حظره!</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div v-if="client?.moderation_status == 0" class="row">
                    <div class="col-12">
                      <div class="alert alert-info alert-dismissible" role="alert">
                        <div class="d-flex">
                          <div>
                            <!-- Download SVG icon from http://tabler-icons.io/i/info-circle -->
                            <!-- SVG icon code with class="alert-icon" -->
                          </div>
                          <div>
                            <h4 class="alert-title">تحت الموافقة</h4>
                            <div class="text-muted">
                              هذا العنصر لازال يتطلب موافقة المدير على التعديلات
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12">
                      <div class="row">
                        <div class="card-body p-1 text-center">
                          <span class="avatar avatar-xl mb-3">
                            <img
                              v-if="client.photo"
                              :src="client.photo"
                              style="max-width: 2.5cm; max-height: 2.5cm"
                            />
                          </span>
                          <h3 v-if="client.name" class="m-0 mb-3">{{ client.name }}</h3>
                          <h3 v-else-if="client.name_en" class="m-0 mb-3">
                            {{ client.name_en }}
                          </h3>
                          <a
                            class="input-group-text"
                            v-if="client.passport && !client.passport?.name"
                            :href="client.passport"
                            target="_blank"
                          >
                            <span
                              class="avatar avatar-md ms-2"
                              :style="{ backgroundImage: `url(${client.passport})` }"
                            ></span>
                          </a>
                        </div>
                      </div>
                      <div class="row divide-y">
                        <br />
                        <div class="col-3">
                          <label class="form-label">تاريخ الميلاد</label>
                          <div class="form-control-plaintext">{{ client.dob }}</div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">الجنسية</label>
                          <div class="form-control-plaintext">
                            {{ client.nationality_display }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">المهنة</label>
                          <div class="form-control-plaintext">
                            {{ client.occupation_name }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">الحالة الاجتماعية</label>
                          <div class="form-control-plaintext">
                            {{ client.marital_status_display }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-3">
                          <label class="form-label">رقم الهاتف</label>
                          <div class="form-control-plaintext">{{ client.mobile }}</div>
                        </div>

                        <div class="col-3">
                          <label class="form-label">رقم الجواز</label>
                          <div class="form-control-plaintext">
                            {{ client.passport_no }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">مكان الإصدار</label>
                          <div class="form-control-plaintext">
                            {{ client.place_of_issue }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">تاريخ الإصدار</label>
                          <div class="form-control-plaintext">
                            {{ client.date_of_issue }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-4">
                          <label class="form-label"> طول العميل </label>
                          <div class="form-control-plaintext">
                            <template v-if="client.height">{{ client.height }} سم</template>
                            <template v-else>-</template>
                          </div>
                        </div>
                        <div class="col-8">
                          <label class="form-label">تاريخ آخر فحص</label>
                          <div class="form-control-plaintext">
                            {{ get_last_date_tests() || '-' }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div v-if="client.notes" class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-12">
                          <label class="form-label"> ملاحظات</label>
                          <div class="form-control-plaintext">
                            {{ client.notes || '-' }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div class="card">
                <div class="card-header">
                  <h4 class="card-title">بيانات المكتب</h4>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-12">
                      <div class="row">
                        <br />
                        <div class="col-4">
                          <label class="form-label">رقم الطلب</label>
                          <div class="form-control-plaintext">
                            {{ client.application_no || '-' }}
                          </div>
                        </div>
                        <div class="col-4">
                          <label class="form-label">رقم الخطاب</label>
                          <div class="form-control-plaintext">
                            {{ client.letter_no || '-' }}
                          </div>
                        </div>
                        <div class="col-4">
                          <label class="form-label">تاريخ الخطاب</label>
                          <div class="form-control-plaintext">
                            {{ get_letter_date() || '-' }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-6">
                          <label class="form-label"> اسم المكتب</label>
                          <div class="form-control-plaintext">
                            {{ client.office_name || '-' }}
                          </div>
                        </div>
                        <div class="col-6">
                          <label class="form-label"> اسم المندوب</label>
                          <div class="form-control-plaintext">
                            {{ client.agent_name || '-' }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-12 col-lg-6">
              <InternalNote :clientID="clientID"></InternalNote>
              <br />
              <div
                v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR || role == ROLES.LAB"
                class="col-12"
              >
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">عينات الدم</h4>
                    <div class="card-actions">
                      <button
                        v-if="role == ROLES.ADMIN || role == ROLES.LAB"
                        @click="
                          $router.push({
                            name: 'height_client',
                            params: { id: client.id },
                          })
                        "
                        class="btn-sm btn btn-primary"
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
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        عينة دم جديدة
                      </button>
                    </div>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div class="table-responsive">
                          <ClientSamplesTable
                            :samples="clientSamples"
                            :loading="isSamplesLoading"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR" class="col-12">
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">فحوصات العميل</h4>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div
                          class="client-logs-table table-responsive"
                          ref="reportsScrollContainer"
                        >
                          <table class="table card-table table-vcenter table-striped table-hover">
                            <thead>
                              <tr>
                                <th class="w-1 text-center">الحالة</th>

                                <th class="text-center">كود العينة</th>
                                <th class="text-center">تاريخ الفحص</th>
                                <th class="text-center">التقارير الصادرة</th>
                                <th class="w-1 text-end">الإجراءات</th>
                              </tr>
                            </thead>
                            <tbody>
                              <infinite-scroll
                                :api-endpoint="`/api/report/?report_client=${clientID}`"
                                :container="$refs.reportsScrollContainer"
                              >
                                <template v-slot="{ item }">
                                  <ClientReportsTable
                                    :report="item"
                                    :show-report-uid="false"
                                    :can-create-issue-ar="!!client.name"
                                    :can-create-issue-en="!!client.name_en"
                                  />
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

              <br />
              <div v-if="role == ROLES.ADMIN" class="col-12">
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">سجل العميل</h4>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div class="client-logs-table table-responsive" ref="scrollContainer">
                          <table class="table card-table table-vcenter table-striped table-hover">
                            <thead>
                              <tr>
                                <th>المستخدم</th>
                                <th>الإجراء / الوصف</th>
                                <th class="w-1 text-center">التاريخ</th>
                              </tr>
                            </thead>
                            <tbody>
                              <infinite-scroll
                                :api-endpoint="`/api/activity/?target_object_id=${clientID}`"
                                :container="$refs.scrollContainer"
                              >
                                <template v-slot="{ item }">
                                  <tr>
                                    <td class="text-nowrap">
                                      <div class="d-flex align-items-center">
                                        <span class="avatar avatar-xs me-2 bg-muted-lt">
                                          {{ item.actor?.charAt(0) || 'U' }}
                                        </span>
                                        <div class="font-weight-medium">
                                          {{ item.actor }}
                                        </div>
                                      </div>
                                    </td>

                                    <td>
                                      <div class="text-dark">
                                        <span class="fw-bold text-muted">{{ item.verb }}</span>
                                      </div>
                                      <div class="text-muted small mt-1">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          class="icon icon-inline me-1"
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
                                        منذ {{ item.timesince }}
                                      </div>
                                    </td>

                                    <td class="text-nowrap text-center">
                                      <div
                                        class="text-muted small d-flex align-items-center justify-content-center"
                                      >
                                        {{ formate_datetime(item.timestamp) }}
                                      </div>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Use the existing ModalWindow component -->

  <ModalWindow :visible="showModal" @close="showModal = false">
    <form id="blockNoteForm" v-on:submit.prevent="block_client">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">حظر العميل</h5>
        </div>
        <div class="modal-body">
          <div class="mb-3">
            <label for="blockNoteText" class="form-label">ملاحظة</label>
            <textarea
              v-model="note"
              class="form-control"
              :class="form_errors.note ? 'is-invalid' : ''"
              id="blockNoteText"
              rows="3"
            ></textarea>
            <div class="invalid-feedback">{{ form_errors.note?.[0] }}</div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary ms-auto" :disabled="actionLoading" type="submit">
            تأكيد
          </button>
          <button class="btn" @click="showModal = false">إلغاء</button>
        </div>
      </div>
    </form>
  </ModalWindow>
</template>
<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';

import ClientReportsTable from '@/components/client/ClientReportsTable.vue';
import ClientSamplesTable from '@/components/client/ClientSamplesTable.vue';
import InternalNote from '@/components/client/InternalNote.vue';
import InfiniteScroll from '@/components/ui/InfiniteScroll.vue';
import ModalWindow from '@/components/ui/ModalWindow.vue';
import { useApiAction } from '@/composables/useApiAction';
import { useDetail } from '@/composables/useDetail'; // 1. Import useDetail
import { useFormErrors } from '@/composables/useFormErrors';
import { useList } from '@/composables/useList';
import { ROLES } from '@/constants.js';
import { useAuthStore } from '@/store/auth';
import { formate_datetime } from '@/utils/utils';

// --- Composables ---
const route = useRoute();
const auth = useAuthStore();
const { performAction, isLoading: actionLoading } = useApiAction();
const { form_errors, setErrors, clearErrors } = useFormErrors();

// --- State ---
const showModal = ref(false);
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
  showModal.value = true;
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
    showModal.value = false;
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
</style>
