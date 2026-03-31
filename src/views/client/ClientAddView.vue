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
              <form v-on:submit.prevent="submitForm" class="card card-md">
                <div v-if="form_errors" class="invalid-feedback">
                  {{ form_errors.non_field_errors }}
                </div>
                <div class="card-header">
                  <h4 class="card-title">بيانات العميل</h4>
                </div>
                <div class="card-body">
                  <div v-if="form.moderation_status == 0" class="row">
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
                    <div class="col-12 col-lg-6">
                      <div class="row">
                        <div class="col-12">
                          <label class="form-label">بيانات المكتب </label>

                          <fieldset
                            class="office-details form-fieldset col-12 mb-4"
                            ref="officeDetails"
                          >
                            <div class="row divide-y">
                              <div class="col-12 mb-3">
                                <label class="form-label">رقم الطلب</label>
                                <input
                                  autocomplete="off"
                                  name="application_no"
                                  class="form-control"
                                  :class="form_errors.application_no ? 'is-invalid' : ''"
                                  v-model="form.application_no"
                                  placeholder="رقم الطلب"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.application_no?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">رقم الخطاب</label>
                                <input
                                  autocomplete="off"
                                  name="letter_no"
                                  class="form-control"
                                  :class="form_errors.letter_no ? 'is-invalid' : ''"
                                  v-model="form.letter_no"
                                  placeholder="رقم الخطاب"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.letter_no?.[0] }}
                                </div>
                              </div>
                              <div class="col-12 mb-3">
                                <label class="form-label">تاريخ الخطاب</label>
                                <input
                                  autocomplete="off"
                                  name="letter_date"
                                  type="date"
                                  class="form-control"
                                  :class="form_errors.letter_date ? 'is-invalid' : ''"
                                  v-model="form.letter_date"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.letter_date?.[0] }}
                                </div>
                              </div>
                              <!-- Use the vue-select component -->
                              <div class="col-12 mb-3">
                                <label class="form-label">اسم المكتب</label>
                                <v-select
                                  v-model="form.office"
                                  :options="offices"
                                  :reduce="(opt) => opt.id"
                                  label="name"
                                  @search="searchOffices"
                                  @option:selected="(obj) => (currentOfficeObj = obj)"
                                  @update:modelValue="handleClearSelect($event, 'office')"
                                  :loading="loading"
                                />
                                <div class="invalid-feedback">
                                  {{ form_errors.office?.[0] }}
                                </div>
                              </div>

                              <!-- Use the vue-select component -->
                              <div class="col-12 mb-3">
                                <label class="form-label">اسم المندوب</label>
                                <v-select
                                  v-model="form.agent"
                                  :options="agents"
                                  :reduce="(agent) => agent.id"
                                  label="name"
                                  @search="searchAgents"
                                  @option:selected="(obj) => (currentAgentObj = obj)"
                                  @update:modelValue="handleClearSelect($event, 'agent')"
                                  :loading="loading"
                                />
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

                          <fieldset class="form-fieldset col-12 mb-4">
                            <div class="row divide-y">
                              <div class="col-12 mb-3">
                                <textarea
                                  class="form-control"
                                  :class="form_errors.notes ? 'is-invalid' : ''"
                                  v-model="form.notes"
                                />

                                <div class="invalid-feedback">
                                  {{ form_errors.notes?.[0] }}
                                </div>
                              </div>
                            </div>
                          </fieldset>
                        </div>
                      </div>
                    </div>

                    <div class="col-12 col-lg-6">
                      <label class="form-label">البيانات الأساسية</label>
                      <fieldset class="form-fieldset col-12 mb-4">
                        <div class="row divide-y">
                          <div class="col-12 mb-3">
                            <label class="form-label">الاسم</label>
                            <input
                              autocomplete="off"
                              class="form-control"
                              :class="form_errors.name ? 'is-invalid' : ''"
                              v-model="form.name"
                              placeholder="الأسم"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.name?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label text-end">English Name</label>
                            <input
                              autocomplete="off"
                              class="form-control text-end"
                              :class="form_errors.name_en ? 'is-invalid' : ''"
                              v-model="form.name_en"
                              placeholder="Name in English"
                            />
                            <div class="invalid-feedback text-end">
                              {{ form_errors.name_en?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label">تاريخ الميلاد</label>
                            <input
                              autocomplete="off"
                              type="date"
                              class="form-control"
                              :class="form_errors.dob ? 'is-invalid' : ''"
                              v-model="form.dob"
                            />
                            <div class="invalid-feedback">{{ form_errors.dob?.[0] }}</div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label">الحالة الاجتماعية</label>
                            <select
                              class="form-control"
                              :class="form_errors.marital_status ? 'is-invalid' : ''"
                              v-model="form.marital_status"
                              placeholder="الحالةالإجتماعية .."
                            >
                              <option value="" disabled hidden>
                                الحالة الإجتماعية ..
                              </option>
                              <option
                                v-for="choice in marital_status_choices"
                                :value="choice.value"
                                :key="choice.value"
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
                              class="form-control"
                              :class="form_errors.nationality ? 'is-invalid' : ''"
                              v-model="form.nationality"
                            >
                              <option value="" disabled hidden>الجنسية ..</option>
                              <option
                                v-for="choice in nationality_choices"
                                :value="choice.value"
                                :key="choice.value"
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
                              v-model="form.occupation_ref"
                              :options="occupations"
                              :reduce="(opt) => opt.id"
                              label="name"
                              @search="searchOccupations"
                              @option:selected="(obj) => (currentOccupationObj = obj)"
                              @update:modelValue="
                                handleClearSelect($event, 'occupation_ref')
                              "
                              :loading="loading"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.occupation_ref?.[0] }}
                            </div>
                          </div>
                          <div class="col-6 mb-3">
                            <label class="form-label">رقم الهاتف</label>
                            <input
                              autocomplete="off"
                              class="form-control"
                              :class="form_errors.mobile ? 'is-invalid' : ''"
                              v-model="form.mobile"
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
                            <div
                              v-if="form_errors.photo"
                              class="invalid-feedback d-block"
                            >
                              {{ form_errors.photo[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>

                      <label class="form-label">جواز العميل</label>
                      <fieldset class="form-fieldset col-12 mb-4">
                        <div class="row">
                          <div class="col-12 col-lg-6 mb-3">
                            <label class="form-label">رقم الجواز</label>
                            <input
                              autocomplete="off"
                              class="form-control"
                              :class="form_errors.passport_no ? 'is-invalid' : ''"
                              v-model="form.passport_no"
                              placeholder="رقم الجواز"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.passport_no?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 col-lg-6 mb-3">
                            <label class="form-label">مكان الإصدار</label>
                            <select
                              class="form-control"
                              :class="form_errors.place_of_issue ? 'is-invalid' : ''"
                              v-model="form.place_of_issue"
                            >
                              <option value="" disabled hidden>مكان الإصدار ..</option>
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
                              autocomplete="off"
                              v-if="
                                form.place_of_issue === 'other' ||
                                form.place_of_issue === customPlace
                              "
                              class="form-control"
                              v-model="customPlace"
                              :class="form_errors.place_of_issue ? 'is-invalid' : ''"
                              placeholder="ادخل مكان الاصدار ..."
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.place_of_issue?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label">تاريخ الإصدار</label>
                            <input
                              autocomplete="off"
                              type="date"
                              class="form-control"
                              :class="form_errors.date_of_issue ? 'is-invalid' : ''"
                              v-model="form.date_of_issue"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.date_of_issue?.[0] }}
                            </div>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-12">
                            <label class="form-label">صورة الجواز</label>
                            <ImageUpload
                              v-model="form.passport"
                              :has-error="!!form_errors.passport"
                            />
                            <div
                              v-if="form_errors.passport"
                              class="invalid-feedback d-block"
                            >
                              {{ form_errors.passport[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                </div>

                <div class="card-footer text-end">
                  <div class="d-flex order-reversed">
                    <a href="#" onclick="history.back()" class="btn">إلغاء</a>
                    <button
                      :disabled="!isFormChanged"
                      type="submit"
                      class="btn btn-primary ms-auto"
                    >
                      حفظ
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- footer -->
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";

import vSelect from "vue3-select";
import "vue3-select/dist/vue3-select.css";
import * as utilis from "@/utils/utils.js";
import api from "@/services/api";
import ImageUpload from "@/components/common/ImageUpload.vue";

// --- State ---
const route = useRoute();
const ui = useUiStore();
const router = useRouter();

const loading = ref(false);
const form_errors = ref({});
const initialForm = ref(null);

const customPlace = ref("");
const placeOfIssueOptions = ref([]);
const nationality_choices = ref([]);
const marital_status_choices = ref([]);

// Select Box Data
const offices = ref([]);
const agents = ref([]);
const occupations = ref([]);

// Selection Tracking Objects (to keep labels visible during search)
const currentOfficeObj = ref(null);
const currentAgentObj = ref(null);
const currentOccupationObj = ref(null);

const form = ref({
  name: "",
  name_en: "",
  dob: "",
  passport_no: "",
  date_of_issue: "",
  place_of_issue: "عدن",
  nationality: "YE",
  marital_status: 0,
  occupation_ref: "",
  occupation: "",
  mobile: "",
  photo: "",
  passport: "",
  letter_date: "",
  application_no: "",
  letter_no: "",
  office: "",
  agent: 1,
  notes: "",
});

// --- Helpers ---
const isFormChanged = computed(() => {
  return JSON.stringify(form.value) !== JSON.stringify(initialForm.value);
});

/**
 * Generic search helper for v-select
 */
const genericSearch = async (query, endpoint, targetRef, currentObj) => {
  if (query.length < 3) {
    targetRef.value = currentObj.value ? [currentObj.value] : [];
    return;
  }

  loading.value = true;
  try {
    const { data } = await api.get(endpoint, { params: { search: query } });
    let results = data.results;

    // Ensure currently selected item remains in the list so label stays visible
    if (currentObj.value && !results.find((i) => i.id === currentObj.value.id)) {
      results.push(currentObj.value);
    }
    targetRef.value = results;
  } catch (e) {
    console.error(`Search error for ${endpoint}:`, e);
  } finally {
    loading.value = false;
  }
};

const searchOffices = (q) =>
  genericSearch(q, "/api/office/active/", offices, currentOfficeObj);
const searchAgents = (q) =>
  genericSearch(q, "/api/agent/active/", agents, currentAgentObj);
const searchOccupations = (q) =>
  genericSearch(q, "/api/occupation/active/", occupations, currentOccupationObj);

/**
 * Handles clearing select boxes to ensure "" is sent instead of null
 */
const handleClearSelect = (val, fieldName, currentObjRef) => {
  if (val === null || val === undefined) {
    form.value[fieldName] = "";
    if (currentObjRef) currentObjRef.value = null;
  } else {
    // Optional: Update currentObjRef if you want to track selection for label persistence
    // currentObjRef.value = ... (logic to find object in options)
  }
};

// --- Form Actions ---
const submitForm = async () => {
  form_errors.value = {};

  // Create payload copy to avoid mutating UI state
  const payload = { ...form.value };

  // Sanitize dates
  payload.date_of_issue = utilis.removeTime(payload.date_of_issue);
  payload.dob = utilis.removeTime(payload.dob);
  payload.letter_date = utilis.removeTime(payload.letter_date);

  // Handle "Other" place of issue
  if (payload.place_of_issue === "other") {
    if (!customPlace.value.trim()) {
      form_errors.value.place_of_issue = ["يرجى إدخال المكان"];
      return;
    }
    payload.place_of_issue = customPlace.value;
  }

  // Final Cleanup: Force select fields to "" if null, and remove old file strings
  ["office", "agent", "occupation_ref"].forEach((key) => {
    if (!payload[key]) payload[key] = "";
  });

  // Handle file fields: if it's a string, it means no change, so remove it from payload to avoid re-uploading
  const handleFileField = (key) => {
    if (typeof payload[key] === "string") {
      delete payload[key]; // No change, don't send anything
    } else if (payload[key] === null) {
      payload[key] = ""; // This usually tells the backend to clear the file
    }
    // If it's a File object, it stays as is to be uploaded
  };

  handleFileField("photo");
  handleFileField("passport");

  const isUpdate = !!payload.id;
  const method = isUpdate ? api.put : api.post;
  const url = isUpdate ? `/api/client/${payload.id}/` : `/api/client/`;

  try {
    await method(url, payload, { headers: { "Content-Type": "multipart/form-data" } });
    ui.notify({
      message: isUpdate ? "تحديث العميل في انتظار الموافقة" : "تمت اضافة عميل جديد",
      type: "success",
    });
    router.replace({ name: "client" });
  } catch (error) {
    if (error.response?.data?.fields) {
      form_errors.value = error.response.data.fields;
    }
  }
};

const getData = async () => {
  // Parallel fetch for initial data
  const [choices, options] = await Promise.all([
    api.get(`/api/place-of-issue-choices/`),
    api.options("/api/client/"),
  ]);

  placeOfIssueOptions.value = choices.data;
  if (options?.data?.actions?.POST) {
    nationality_choices.value = options.data.actions.POST.nationality.choices;
    marital_status_choices.value = options.data.actions.POST.marital_status.choices;
  }

  if (form.value.id) {
    const { data } = await api.get(`/api/client/${form.value.id}/`);
    form.value = data;

    // Map related objects for v-select labels
    const relationships = [
      { id: data.office, name: data.office_name, ref: currentOfficeObj, list: offices },
      { id: data.agent, name: data.agent_name, ref: currentAgentObj, list: agents },
      {
        id: data.occupation_ref,
        name: data.occupation_name,
        ref: currentOccupationObj,
        list: occupations,
      },
    ];

    relationships.forEach((rel) => {
      if (rel.id) {
        const obj = { id: rel.id, name: rel.name };
        rel.ref.value = obj;
        rel.list.value = [obj];
      }
    });

    // Handle place of issue logic
    const exists = placeOfIssueOptions.value.some((o) => o.value === data.place_of_issue);
    if (!exists && data.place_of_issue) {
      placeOfIssueOptions.value.push({
        value: data.place_of_issue,
        label: data.place_of_issue,
      });
    }
  }
};

onMounted(async () => {
  form.value.id = route.params.id;
  await getData();
  initialForm.value = JSON.parse(JSON.stringify(form.value));
});
</script>
