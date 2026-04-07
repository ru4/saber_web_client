<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <h2 class="page-title">
                {{ form.id ? 'تعديل بيانات المستخدم' : 'إضافة مستخدم جديد' }}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12 col-lg-8">
              <form @submit.prevent="submitForm" class="card card-md shadow-sm">
                <div v-if="isLoading" class="progress progress-sm card-progress">
                  <div class="progress-bar progress-bar-indeterminate"></div>
                </div>

                <div class="card-header">
                  <h4 class="card-title">المعلومات الأساسية</h4>
                </div>

                <div class="card-body">
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label class="form-label required">اسم المستخدم</label>
                      <input
                        v-model="form.username"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.username }"
                        placeholder="مثلاً: ahmed_99"
                      />
                      <div class="invalid-feedback">{{ form_errors.username?.[0] }}</div>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label required">الدور الوظيفي</label>
                      <select
                        v-model="form.role"
                        class="form-select"
                        :class="{ 'is-invalid': form_errors.role }"
                      >
                        <option value="3">موظف استقبال (RECEPTIONIST)</option>
                        <option value="4">مختبر (LAB)</option>
                        <option value="5">طبيب (DOCTOR)</option>
                        <option value="1">مدير نظام (ADMIN)</option>
                      </select>
                    </div>

                    <div class="col-12">
                      <div class="hr-text">كلمة المرور</div>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label" :class="{ required: !form.id }">كلمة المرور</label>
                      <input
                        type="password"
                        v-model="form.password"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.password }"
                      />
                      <div class="invalid-feedback">{{ form_errors.password?.[0] }}</div>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label" :class="{ required: !form.id }"
                        >تأكيد كلمة المرور</label
                      >
                      <input
                        type="password"
                        v-model="form.password2"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.password2 }"
                      />
                      <div class="invalid-feedback">{{ form_errors.password2?.[0] }}</div>
                    </div>

                    <div class="col-12" v-if="form.id">
                      <small class="text-muted"
                        >اترك حقول كلمة المرور فارغة إذا كنت لا تريد تغييرها.</small
                      >
                    </div>

                    <div class="col-12">
                      <div class="hr-text">البيانات الشخصية</div>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label required">الاسم الأول</label>
                      <input
                        v-model="form.first_name"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.first_name }"
                      />
                    </div>

                    <div class="col-md-6">
                      <label class="form-label required">الاسم الأخير</label>
                      <input
                        v-model="form.last_name"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.last_name }"
                      />
                    </div>

                    <div class="col-md-6">
                      <label class="form-label required">رقم الهاتف</label>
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
                        />
                      </div>
                    </div>

                    <div class="col-md-6">
                      <label class="form-label">البريد الإلكتروني</label>
                      <input
                        v-model="form.email"
                        type="email"
                        class="form-control"
                        :class="{ 'is-invalid': form_errors.email }"
                        placeholder="example@mail.com"
                      />
                    </div>

                    <div class="col-12 mt-4">
                      <label class="form-check form-switch">
                        <input class="form-check-input" type="checkbox" v-model="form.is_active" />
                        <span class="form-check-label">حساب نشط (تمكين الدخول للنظام)</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div class="card-footer d-flex justify-content-between bg-light">
                  <button
                    type="button"
                    onclick="history.back()"
                    class="btn btn-link link-secondary"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    class="btn btn-primary"
                    :disabled="!isFormChanged || isLoading"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="icon icon-tabler-check"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      stroke-width="2"
                      stroke="currentColor"
                      fill="none"
                    >
                      <path d="M5 12l5 5l10 -10"></path>
                    </svg>
                    حفظ البيانات
                  </button>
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { useDetail } from '@/composables/useDetail';
import { useUiStore } from '@/store/ui';

// --- State ---
const router = useRouter();
const ui = useUiStore();
const form_errors = ref([]);

// Define your default values for a NEW user
const userDefaults = {
  username: '',
  last_name: '',
  first_name: '',
  role: 3, // Default to RECEPTIONIST
  mobile: '',
  password: '',
  password2: '',
  email: '',
  is_active: true,
};

// --- Composables ---
const { form, isFormChanged, isLoading, save } = useDetail('/api/user/', userDefaults, {
  onSaveSuccess: () => {
    ui.notify({
      message: form.value.id ? 'تم تحديث المستخدم' : 'تمت اضافة مستخدم جديد',
      type: 'success',
    });
    router.replace({ name: 'users' });
  },
});

// --- Actions ---
const submitForm = async () => {
  await save();
};
</script>
