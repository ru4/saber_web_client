<template>
  <MainLayout>
    <template #page-title>
      <h2 v-if="form.id" class="page-title">تعديل عميل</h2>
      <h2 v-else class="page-title">إضافة عميل جديد</h2>
    </template>

    <template #page-body>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12">
              <form @submit.prevent="handleSubmit" class="card card-md">
                <div class="invalid-feedback">
                  {{ form_errors.non_field_errors }}
                </div>
                <div v-if="isLoading" class="progress progress-sm card-progress">
                  <div class="progress-bar progress-bar-indeterminate"></div>
                </div>
                <div class="card-header d-flex align-items-center">
                  <h4 class="card-title mb-0">بيانات العميل</h4>
                </div>

                <div class="card-body">
                  <div class="row">
                    <div class="col-12 col-lg-6">
                      <div class="row">
                        <div class="col-12">
                          <label class="form-label">بيانات المكتب</label>
                          <fieldset
                            :disabled="isLoading"
                            class="office-details form-fieldset col-12 mb-4"
                          >
                            <div class="row divide-y">
                              <div class="col-12 mb-3">
                                <label class="form-label">رقم الطلب</label>
                                <input
                                  v-model="form.application_no"
                                  class="form-control"
                                  :class="{ 'is-invalid': form_errors.application_no }"
                                  placeholder="رقم الطلب"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.application_no?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">رقم الخطاب</label>
                                <input
                                  v-model="form.letter_no"
                                  class="form-control"
                                  :class="{ 'is-invalid': form_errors.letter_no }"
                                  placeholder="رقم الخطاب"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.letter_no?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">تاريخ الخطاب</label>
                                <input
                                  type="date"
                                  v-model="form.letter_date"
                                  class="form-control"
                                  :class="{ 'is-invalid': form_errors.letter_date }"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.letter_date?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">اسم المكتب</label>
                                <v-select
                                  :disabled="isLoading"
                                  dir="rtl"
                                  :class="[
                                    'v-select-bootstrap',
                                    { 'is-invalid': form_errors.office },
                                  ]"
                                  v-model="form.office"
                                  :options="offices"
                                  :reduce="(opt) => opt.id"
                                  label="name"
                                  :filterable="false"
                                  :internal-search="false"
                                  @search="
                                    (query, loading) => fetchOptions(query, loading, 'offices')
                                  "
                                  ><template #no-options="{ search, searching }">
                                    <div v-if="searching" class="p-2">
                                      جاري البحث عن "{{ search }}"...
                                    </div>
                                    <div v-else class="p-2">ابدأ الكتابة للبحث...</div>
                                  </template>
                                </v-select>
                                <div class="invalid-feedback">
                                  {{ form_errors.office?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">اسم المندوب</label>
                                <v-select
                                  :disabled="isLoading"
                                  dir="rtl"
                                  :class="[
                                    'v-select-bootstrap',
                                    { 'is-invalid': form_errors.agent },
                                  ]"
                                  v-model="form.agent"
                                  :options="agents"
                                  :reduce="(agent) => agent.id"
                                  label="name"
                                  :filterable="false"
                                  :internal-search="false"
                                  @search="
                                    (query, loading) => fetchOptions(query, loading, 'agents')
                                  "
                                  ><template #no-options="{ search, searching }">
                                    <div v-if="searching" class="p-2">
                                      جاري البحث عن "{{ search }}"...
                                    </div>
                                    <div v-else class="p-2">ابدأ الكتابة للبحث...</div>
                                  </template>
                                </v-select>
                                <div class="invalid-feedback">
                                  {{ form_errors.agent?.[0] }}
                                </div>
                              </div>
                            </div>
                          </fieldset>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-12">
                          <label class="form-label">ملاحظات</label>
                          <fieldset :disabled="isLoading" class="form-fieldset col-12 mb-4">
                            <textarea
                              v-model="form.notes"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.notes }"
                            ></textarea>
                            <div class="invalid-feedback">
                              {{ form_errors.notes?.[0] }}
                            </div>
                          </fieldset>
                        </div>
                      </div>
                    </div>

                    <div class="col-12 col-lg-6">
                      <label class="form-label">البيانات الأساسية</label>
                      <fieldset :disabled="isLoading" class="form-fieldset col-12 mb-4">
                        <div class="row divide-y">
                          <div class="col-12 mb-3">
                            <label class="form-label">الاسم</label>
                            <input
                              v-model="form.name"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.name }"
                              placeholder="الأسم"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.name?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label text-end">English Name</label>
                            <input
                              v-model="form.name_en"
                              class="form-control text-end"
                              :class="{ 'is-invalid': form_errors.name_en }"
                              placeholder="Name in English"
                            />
                            <div class="invalid-feedback text-end">
                              {{ form_errors.name_en?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label">تاريخ الميلاد</label>
                            <input
                              type="date"
                              v-model="form.dob"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.dob }"
                            />
                            <div class="invalid-feedback">{{ form_errors.dob?.[0] }}</div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label required">الحالة الاجتماعية</label>
                            <select
                              v-model="form.marital_status"
                              class="form-select"
                              :class="{ 'is-invalid': form_errors.marital_status }"
                            >
                              <option value="" disabled hidden>الحالة الإجتماعية ..</option>
                              <option
                                v-for="choice in marital_status_choices"
                                :key="choice.value"
                                :value="choice.value"
                              >
                                {{ choice.display_name }}
                              </option>
                            </select>
                            <div class="invalid-feedback">
                              {{ form_errors.marital_status?.[0] }}
                            </div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label required">الجنسية</label>
                            <select
                              v-model="form.nationality"
                              class="form-select"
                              :class="{ 'is-invalid': form_errors.nationality }"
                            >
                              <option value="" disabled hidden>الجنسية ..</option>
                              <option
                                v-for="choice in nationality_choices"
                                :key="choice.value"
                                :value="choice.value"
                              >
                                {{ choice.display_name }}
                              </option>
                            </select>
                            <div class="invalid-feedback">
                              {{ form_errors.nationality?.[0] }}
                            </div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label required">المهنة</label>
                            <v-select
                              :disabled="isLoading"
                              dir="rtl"
                              :class="[
                                'v-select-bootstrap',
                                { 'is-invalid': form_errors.occupation_ref },
                              ]"
                              v-model="form.occupation_ref"
                              :options="occupations"
                              :reduce="(opt) => opt.id"
                              label="name"
                              :filterable="false"
                              :internal-search="false"
                              @search="
                                (query, loading) => fetchOptions(query, loading, 'occupations')
                              "
                              ><template #no-options="{ search, searching }">
                                <div v-if="searching" class="p-2">
                                  جاري البحث عن "{{ search }}"...
                                </div>
                                <div v-else class="p-2">ابدأ الكتابة للبحث...</div>
                              </template>
                            </v-select>
                            <div class="invalid-feedback">
                              {{ form_errors.occupation_ref?.[0] }}
                            </div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label">رقم الهاتف</label>
                            <div class="input-group">
                              <span class="input-group-text"
                                ><svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  class="icon icon-xs"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  stroke-width="2"
                                  stroke="currentColor"
                                  fill="none"
                                >
                                  <path
                                    d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"
                                  /></svg
                              ></span>
                              <input
                                v-model="form.mobile"
                                class="form-control"
                                :class="{ 'is-invalid': form_errors.mobile }"
                                dir="ltr"
                                placeholder="7xxxxxxxx"
                                name="mobile"
                              />
                              <div class="invalid-feedback">
                                {{ form_errors.mobile?.[0] }}
                              </div>
                            </div>
                          </div>
                          <div class="col-12">
                            <label class="form-label">الصورة الشخصية للعميل</label>
                            <TempFileUpload
                              id="avatar-photo"
                              :key="form.id ? `edit-photo-${form.id}` : 'new-photo'"
                              field-name="photo"
                              v-model="form.photo"
                              @key-ready="onFileKey"
                              @loading-change="isPhotoUploading = $event"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.photo?.[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>

                      <label class="form-label">جواز العميل</label>
                      <fieldset :disabled="isLoading" class="form-fieldset col-12 mb-4">
                        <div class="row">
                          <div class="col-12 col-lg-6 mb-3">
                            <label class="form-label required">رقم الجواز</label>
                            <input
                              v-model="form.passport_no"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.passport_no }"
                              placeholder="رقم الجواز"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.passport_no?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 col-lg-6 mb-3">
                            <label class="form-label required">مكان الإصدار</label>
                            <select
                              v-model="form.place_of_issue"
                              class="form-select"
                              :class="{ 'is-invalid': form_errors.place_of_issue }"
                            >
                              <option
                                v-for="choice in placeOfIssueOptions"
                                :key="choice.value"
                                :value="choice.value"
                              >
                                {{ choice.display_name }}
                              </option>
                              <option value="other">أضف مكان اخر</option>
                            </select>
                            <input
                              v-if="
                                form.place_of_issue === 'other' ||
                                form.place_of_issue === customPlace
                              "
                              v-model="customPlace"
                              class="form-control mt-2"
                              placeholder="ادخل مكان الاصدار ..."
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.place_of_issue?.[0] }}
                            </div>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-12 mb-3">
                            <label class="form-label required">تاريخ الإصدار</label>
                            <input
                              type="date"
                              v-model="form.date_of_issue"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.date_of_issue }"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.date_of_issue?.[0] }}
                            </div>
                          </div>
                          <div class="col-12">
                            <label class="form-label">صورة الجواز</label>
                            <TempFileUpload
                              id="passport-photo"
                              :key="form.id ? `edit-passport-${form.id}` : 'new-passport'"
                              field-name="passport"
                              v-model="form.passport"
                              @key-ready="onFileKey"
                              @loading-change="isPassportUploading = $event"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.passport?.[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                </div>

                <div class="card-footer d-flex justify-content-between">
                  <button type="button" @click="router.back()" :disabled="isLoading" class="btn">
                    إلغاء
                  </button>
                  <button
                    :disabled="!isFormChanged || isLoading || isAnyFileUploading"
                    type="submit"
                    class="btn btn-primary ms-auto px-5"
                  >
                    <span
                      v-if="isLoading || isAnyFileUploading"
                      class="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    حفظ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </template>
  </MainLayout>
</template>

<script setup>
import 'vue3-select/dist/vue3-select.css';

import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import vSelect from 'vue3-select';

import TempFileUpload from '@/components/common/TempFileUpload.vue';
import { useDetail } from '@/composables/useDetail';
import MainLayout from '@/layouts/MainLayout.vue';
import api from '@/services/api';
import { useUiStore } from '@/store/ui';
import { debounce } from '@/utils/utils';

const router = useRouter();
const ui = useUiStore();

// --- Metadata State ---
const nationality_choices = ref([]);
const marital_status_choices = ref([]);
const placeOfIssueOptions = ref([]);

// --- Search Dropdown State ---
const offices = ref([]);
const agents = ref([]);
const occupations = ref([]);
const customPlace = ref('');

// --- Form Defaults ---
const clientDefaults = {
  application_no: '',
  letter_no: '',
  letter_date: '',
  office: null,
  agent: 1,
  notes: '',
  name: '',
  name_en: '',
  dob: '',
  marital_status: '0',
  nationality: 'YE',
  occupation_ref: null,
  mobile: '',
  photo: null,
  passport_no: '',
  place_of_issue: 'عدن',
  date_of_issue: '',
  passport: null,

  photo_key: null,
  passport_key: null,
};

// Track whether files are currently uploading
const isPhotoUploading = ref(false);
const isPassportUploading = ref(false);

// A simple computed property to check if ANY file is uploading
const isAnyFileUploading = computed(() => isPhotoUploading.value || isPassportUploading.value);

// --- Composable ---
const {
  form,
  errors: form_errors,
  isLoading,
  isFormChanged,
  save,
} = useDetail('/api/client/', clientDefaults, {
  onSuccess: (data) => {
    // Pre-fill the v-select lists so the selected names show up immediately
    if (data.office) offices.value = [{ id: data.office, name: data.office_name }];
    if (data.agent) agents.value = [{ id: data.agent, name: data.agent_name }];
    if (data.occupation_ref)
      occupations.value = [{ id: data.occupation_ref, name: data.occupation_name }];

    // Handle Custom Place logic
    if (data.place_of_issue) {
      const exists = placeOfIssueOptions.value.some((opt) => opt.value === data.place_of_issue);
      if (!exists && data.place_of_issue !== 'other') {
        placeOfIssueOptions.value.push({
          value: data.place_of_issue,
          display_name: data.place_of_issue,
        });
      }
    }
  },
  onSaveSuccess: (data, isEdit) => {
    ui.notify({
      message: isEdit ? 'تم تحديث بيانات العميل' : 'تمت اضافة عميل جديد',
      type: 'success',
    });
    router.replace({ name: 'detail_client', params: { id: data.id } });
  },
});

// --- Generic Search Logic ---
const fetchOptions = debounce(async (search, loading, type) => {
  if (search.length < 2) return;
  loading(true);
  const endpoints = {
    offices: '/api/office/active/',
    agents: '/api/agent/active/',
    occupations: '/api/occupation/active/',
  };

  const { data } = await api.get(endpoints[type], { params: { search } });
  const collections = { offices, agents, occupations };
  collections[type].value = data.results;
  loading(false);
}, 300);

// --- File Upload Handler ---
const onFileKey = ({ field, key }) => {
  form.value[`${field}_key`] = key;
};

// --- Metadata Fetching ---
const fetchMetadata = async () => {
  try {
    const { data } = await api.get('/api/choices/');
    nationality_choices.value = data.nationality;
    marital_status_choices.value = data.marital_status;
    placeOfIssueOptions.value = data.place_of_issue;

    // Set default agent name for new clients
    if (!form.value.id) {
      agents.value = [{ id: 1, name: 'المركز الرئيسي' }];
    }
  } catch (e) {
    console.error('Failed to load metadata', e);
  }
};

const handleSubmit = async () => {
  const originalPlace = form.value.place_of_issue;
  if (form.value.place_of_issue === 'other') {
    form.value.place_of_issue = customPlace.value;
  }

  // Now save() will natively see form.value.photo_key and form.value.passport_key
  const result = await save();

  if (!result.success) {
    form.value.place_of_issue = originalPlace;
  }
};

onMounted(fetchMetadata);
</script>
<style scoped>
/* Custom styling to make v-select look like a Bootstrap form-control */
:deep(.vs__dropdown-toggle) {
  border: 1px solid #dadcde; /* Standard Bootstrap/Tabler border color */
  border-radius: 4px;
  background: #ffffff;
  min-height: 36px; /* Matches standard Bootstrap input height */

  padding: 0 4px 4px 4px; /* Internal spacing for the box */
  direction: rtl; /* Forces the browser to handle RTL layout for the icons */
}

/* Fix the search input alignment */
:deep(.vs__search) {
  margin: 4px 8px 0 0 !important; /* Matches the selected text padding */
  text-align: right;
}

/* Align the text to the right for Arabic (RTL) */
:deep(.vs__selected) {
  margin: 4px 8px 0 0 !important; /* 8px padding on the right */
  padding: 0;
  text-align: right;
  width: 100%;
}

/* Match the focus state blue glow */
:deep(.vs--open .vs__dropdown-toggle) {
  border-color: #90b1e1;
  outline: 0;
  box-shadow: 0 0 0 0.25rem rgba(32, 107, 196, 0.25);
}

/* Remove the default v-select border when open to prevent "double borders" */
:deep(.vs__dropdown-menu) {
  border: 1px solid #dadcde;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}
:deep(.vs__actions) {
  padding: 0 4px 0 8px; /* Moves the icons slightly away from the left edge */
}
</style>
