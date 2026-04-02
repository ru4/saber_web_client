<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <div class="page-pretitle"></div>
              <h2 v-if="form.id" class="page-title">تعديل عميل</h2>
              <h2 v-else class="page-title">إضافة عميل جديد</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12">
              <form @submit.prevent="handleSubmit" class="card card-md">
                <div class="invalid-feedback">
                  {{ form_errors.non_field_errors }}
                </div>

                <div class="card-header d-flex align-items-center">
                  <h4 class="card-title mb-0">بيانات العميل</h4>
                  <span
                    v-if="isLoading"
                    class="spinner-border spinner-border-sm ms-auto"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </div>

                <div class="card-body">
                  <div class="row">
                    <div class="col-12 col-lg-6">
                      <div class="row">
                        <div class="col-12">
                          <label class="form-label">بيانات المكتب</label>
                          <fieldset
                            :disabled="ui.isLoading"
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
                                  :disabled="ui.isLoading"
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
                                  :loading="searchLoading.offices"
                                  @search="
                                    (q) =>
                                      handleSearch(q, '/api/office/active/', 'offices')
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
                                  :disabled="ui.isLoading"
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
                                  :loading="searchLoading.agents"
                                  @search="
                                    (q) => handleSearch(q, '/api/agent/active/', 'agents')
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
                          <fieldset
                            :disabled="ui.isLoading"
                            class="form-fieldset col-12 mb-4"
                          >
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
                      <fieldset
                        :disabled="ui.isLoading"
                        class="form-fieldset col-12 mb-4"
                      >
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
                            <label class="form-label">الحالة الاجتماعية</label>
                            <select
                              v-model="form.marital_status"
                              class="form-select"
                              :class="{ 'is-invalid': form_errors.marital_status }"
                            >
                              <option value="" disabled hidden>
                                الحالة الإجتماعية ..
                              </option>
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
                            <label class="form-label">الجنسية</label>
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
                            <label class="form-label">المهنة</label>
                            <v-select
                              :disabled="ui.isLoading"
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
                              :loading="searchLoading.occupations"
                              @search="
                                (q) =>
                                  handleSearch(
                                    q,
                                    '/api/occupation/active/',
                                    'occupations'
                                  )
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
                            <input
                              v-model="form.mobile"
                              class="form-control"
                              :class="{ 'is-invalid': form_errors.mobile }"
                              placeholder="رقم الهاتف"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.mobile?.[0] }}
                            </div>
                          </div>
                          <div class="col-12">
                            <label class="form-label">الصورة الشخصية للعميل</label>
                            <ImageUpload
                              v-model="form.photo"
                              :has-error="!!form_errors.photo"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.photo?.[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>

                      <label class="form-label">جواز العميل</label>
                      <fieldset
                        :disabled="ui.isLoading"
                        class="form-fieldset col-12 mb-4"
                      >
                        <div class="row">
                          <div class="col-12 col-lg-6 mb-3">
                            <label class="form-label">رقم الجواز</label>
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
                            <label class="form-label">مكان الإصدار</label>
                            <select
                              v-model="form.place_of_issue"
                              class="form-select"
                              :class="{ 'is-invalid': form_errors.place_of_issue }"
                            >
                              <option
                                v-for="(option, index) in placeOfIssueOptions"
                                :key="index"
                                :value="option.value"
                              >
                                {{ option.label }}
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
                            <label class="form-label">تاريخ الإصدار</label>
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
                            <ImageUpload
                              v-model="form.passport"
                              :has-error="!!form_errors.passport"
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

                <div class="card-footer text-end">
                  <div class="d-flex order-reversed">
                    <button
                      type="button"
                      @click="router.back()"
                      :disabled="ui.isLoading"
                      class="btn"
                    >
                      إلغاء
                    </button>
                    <button
                      :disabled="!isDirty || ui.isLoading"
                      type="submit"
                      class="btn btn-primary ms-auto"
                    >
                      <span
                        v-if="ui.isLoading"
                        class="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      حفظ
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useUiStore } from "@/store/ui";
import { useClientFormStore } from "@/store/clientForm";
import { debounce } from "@/utils/utils";
import vSelect from "vue3-select";
import "vue3-select/dist/vue3-select.css";
import ImageUpload from "@/components/common/ImageUpload.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

const route = useRoute();
const router = useRouter();
const ui = useUiStore();
const clientStore = useClientFormStore();
const isLoading = ref(false);
// This is used when adding a new client, to set the default agent to المركز الرئيسي
const DEFAULT_AGENT = { id: 1, name: "المركز الرئيسي" };

// Destructuring while keeping reactivity
const {
  form,
  form_errors,
  nationality_choices,
  marital_status_choices,
  placeOfIssueOptions,
  isDirty,
  searchLoading,
  offices,
  agents,
  occupations,
} = storeToRefs(clientStore);

const customPlace = ref("");

const currentOfficeObj = ref(null);
const currentAgentObj = ref(null);
const currentOccupationObj = ref(null);

// This function handles both "Fresh enters" and "Switching while inside"
const syncPageData = async () => {
  const id = route.params.id;
  await clientStore.fetchMetadata();
  isLoading.value = true;
  if (id) {
    // We are on an Edit route: Load the client
    await clientStore.fetchClient(id);
    syncLabels(); // Your function to set v-select labels
  } else {
    // We are on the Add route: Wipe everything clean
    clientStore.$reset();

    // Set defaults if needed (like agent=1)
    currentAgentObj.value = { ...DEFAULT_AGENT };
    clientStore.form.agent = DEFAULT_AGENT.id;
    agents.value = [{ ...DEFAULT_AGENT }];

    // Also clear your local UI refs
    currentOfficeObj.value = null;
    currentAgentObj.value = null;
    currentOccupationObj.value = null;
    customPlace.value = "";
  }
  isLoading.value = false;
};

onMounted(() => {
  syncPageData();
});

/**
 * Syncs the v-select labels when data is loaded from API
 */
const syncLabels = () => {
  customPlace.value = "";

  if (form.value.office_name) {
    currentOfficeObj.value = { id: form.value.office, name: form.value.office_name };
    offices.value = [currentOfficeObj.value];
  }
  if (form.value.agent_name) {
    currentAgentObj.value = { id: form.value.agent, name: form.value.agent_name };
    agents.value = [currentAgentObj.value];
  }
  if (form.value.occupation_name) {
    currentOccupationObj.value = {
      id: form.value.occupation_ref,
      name: form.value.occupation_name,
    };
    occupations.value = [currentOccupationObj.value];
  }
};

const handleSubmit = async () => {
  ui.setLoading(true);
  try {
    const result = await clientStore.submit(customPlace.value);
    if (result.success) {
      ui.notify({
        message: result.isUpdate ? "تم تحديث بيانات العميل" : "تمت اضافة عميل جديد",
        type: "success",
      });
      router.replace({ name: "client" });
    }
  } catch (error) {
    console.error("Error submitting client form:", error);
  } finally {
    ui.setLoading(false);
  }
};

const handleSearch = (query, endpoint, stateKey) => {
  debounce(clientStore.searchData(query, endpoint, stateKey), 300);
};

watch(
  () => route.path,
  () => {
    syncPageData();
  }
);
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
