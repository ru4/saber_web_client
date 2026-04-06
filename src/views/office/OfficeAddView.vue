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
              <h2 v-if="form.id" class="page-title">تعديل مكتب</h2>
              <h2 v-else class="page-title">إضافة مكتب جديد</h2>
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
                  <h4 class="card-title">بيانات المكتب</h4>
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
                      <label class="form-label">البيانات الأساسية</label>
                      <fieldset :disabled="isLoading" class="form-fieldset col-12 mb-4">
                        <div class="row">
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
                        </div>
                      </fieldset>
                    </div>
                  </div>
                </div>

                <div class="card-footer text-end">
                  <div class="d-flex order-reversed">
                    <!-- <a href="#" class="btn btn-link">إلغاء</a> -->
                    <button
                      type="submit"
                      class="btn btn-primary ms-auto"
                      :disabled="!isFormChanged || isLoading"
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
import { useRouter } from 'vue-router';

import { useDetail } from '@/composables/useDetail';
import { useUiStore } from '@/store/ui';

const router = useRouter();
const ui = useUiStore();

// --- Initial State ---
const officeDefaults = {
  name: '',
  moderation_status: '',
};

// --- Using the Composable ---
const {
  form,
  errors: form_errors,
  isFormChanged,
  isLoading,
  save,
} = useDetail('/api/office/', officeDefaults, {
  onSaveSuccess: (data, isEdit) => {
    ui.notify({
      message: isEdit ? 'تم تحديث المكتب' : 'تم اضافة مكتب جديد',
      type: 'success',
    });
    router.replace({ name: 'office' });
  },
});

// --- Simplified Action ---
const submitForm = async () => {
  // save() handles ui.setLoading, PUT/POST logic,
  // and maps the errors to the 'errors' ref automatically.
  await save();
};
</script>
