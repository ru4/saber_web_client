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
              <h2 v-if="form.id" class="page-title">طول عميل</h2>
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
                  <div v-if="form?.moderation_status == 0" class="row">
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
                      <label class="form-label">{{ form.name }}</label>
                      <fieldset class="form-fieldset col-12 mb-4">
                        <div class="row divide-y">
                          <div class="col-12 mb-3">
                            <label class="form-label">طول العميل</label>
                            <div class="input-group mb-2">
                              <input
                                autocomplete="off"
                                class="form-control text-right"
                                :class="form_errors.height ? 'is-invalid' : ''"
                                v-model="form.height"
                                type="number"
                              />
                              <span class="input-group-text"> سنتيمتر </span>
                              <div class="invalid-feedback">
                                {{ form_errors.height?.[0] }}
                              </div>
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
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const router = useRouter();
const ui = useUiStore();

const form = ref({
  blood_test_uid: "",
  height: "",
  client: "",
  has_report: false,
});

const form_errors = ref([]);
const initialForm = ref(null);

// --- Helpers ---
const isFormChanged = computed(() => {
  return JSON.stringify(form.value) !== JSON.stringify(initialForm.value);
});

// --- Actions ---
const submitForm = async () => {
  let post_method = api.post;
  let url = `/api/sample/`;
  ui.setLoading(true);
  if (form.value.blood_test_uid) {
    post_method = api.put;
    url = `/api/sample/${form.value.blood_test_uid}/`;
  }

  try {
    const response = await post_method(url, form.value);
    ui.notify({
      message: form.value.id ? "تم تحديث البيانات" : "تمت اخذ عينة جديدة",
      type: "success",
    });

    router.replace({
      name: "examination_label",
      params: { height_blood_sample_uid: response.data.blood_test_uid },
    });
  } catch (error) {
    form_errors.value = error.response.data.fields;
  } finally {
    ui.setLoading(false);
  }
};

const getData = async () => {
  if (form.value.blood_test_uid) {
    const response = await api.get(`/api/sample/${form.value.blood_test_uid}/`);
    if (response) {
      form.value.height = response.data.height;
      form.value.moderation_status = response.data.moderation_status;
      form.value.has_report = response.data.has_report;
    }
  }
};

// --- Lifecycle ---
onMounted(async () => {
  form.value.blood_test_uid = route.params.blood_test_uid;
  form.value.client = route.params.id;
  await getData();
  initialForm.value = { ...form.value };
});
</script>
