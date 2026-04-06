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
                      <label class="form-label">{{ form.name }}</label>
                      <fieldset :disabled="isLoading" class="form-fieldset col-12 mb-4">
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
                      :disabled="!isFormChanged || isLoading"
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
import { useRoute, useRouter } from 'vue-router';

import { useDetail } from '@/composables/useDetail';
import { useUiStore } from '@/store/ui';

const router = useRouter();
const route = useRoute();
const ui = useUiStore();

// --- Initial State ---
const sampleDefaults = {
  blood_test_uid: '', // This is the ID for the Sample
  height: '',
  client: '', // This is the ID for the Client
  has_report: false,
};

// --- Using the Composable ---
const {
  form,
  errors: form_errors,
  isLoading,
  isFormChanged,
  save,
} = useDetail('/api/sample/', sampleDefaults, {
  // 1. Tell it to look specifically for blood_test_uid in the route/form
  idKey: 'blood_test_uid',

  // 2. This runs before any data is fetched
  onLoadDefault: () => {
    // If we have a blood_test_uid in the URL, the composable handles it.
    // IF NOT, we are adding a NEW sample for a specific CLIENT.
    if (!route.params.blood_test_uid && route.params.id) {
      form.value.client = route.params.id;
    }
  },

  onSaveSuccess: (data, isEdit) => {
    ui.notify({
      message: isEdit ? 'تم تحديث البيانات' : 'تمت اخذ عينة جديدة',
      type: 'success',
    });

    // Redirect to the label using the Sample's UID
    router.replace({
      name: 'examination_label',
      params: { height_blood_sample_uid: data.blood_test_uid },
    });
  },
});

const submitForm = async () => {
  await save();
};
</script>
