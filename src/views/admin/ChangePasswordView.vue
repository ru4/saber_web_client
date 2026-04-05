<template>
  <div class="page page-center">
    <div class="container-tight py-4">
      <div class="text-center mb-4">
        <img src="@/assets/logo.png" height="80" alt="" class="navbar-brand-autodark" />
      </div>
      <form class="card card-md" v-on:submit.prevent="submitForm" autocomplete="off">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">تغيير كلمة المرور</h2>
          <p class="text-muted text-center mb-4">يجب عليك تغيير كلمة المرور قبل المتابعة</p>
          <fieldset :disabled="isLoading">
            <div class="mb-3">
              <label class="form-label">كلمة المرور الجديدة</label>
              <input
                type="password"
                class="form-control mb-2"
                :class="form_errors.password ? 'is-invalid' : ''"
                placeholder="أدخل كلمة المرور الجديدة"
                autocomplete="off"
                v-model="form.password"
              />
              <div v-if="form_errors.password" class="invalid-feedback d-block">
                <div v-for="(error, index) in form_errors.password" :key="index">
                  {{ error }}
                </div>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">تأكيد كلمة المرور</label>
              <input
                type="password"
                class="form-control mb-2"
                :class="form_errors.password2 ? 'is-invalid' : ''"
                placeholder="أعد إدخال كلمة المرور"
                autocomplete="off"
                v-model="form.password2"
              />
              <div v-if="form_errors.password2" class="invalid-feedback">
                {{ form_errors.password2?.[0] }}
              </div>
            </div>
          </fieldset>
          <div v-if="form_errors.non_field_errors" class="alert alert-danger">
            {{ form_errors.non_field_errors }}
          </div>

          <div class="form-footer">
            <button
              type="submit"
              class="btn btn-primary w-100"
              :disabled="isLoading || !isFormChanged"
            >
              <span class="me-2"></span>
              تغيير كلمة المرور
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

import { useDetail } from '@/composables/useDetail';
import { useAuthStore } from '@/store/auth';
import { useUiStore } from '@/store/ui';
// --- State ---
const router = useRouter();
const ui = useUiStore();
const auth = useAuthStore();

// --- Actions ---

const {
  form,
  errors: form_errors,
  isFormChanged,
  isLoading,
  save,
} = useDetail(
  '/api/users/change-password/',
  { password: '', password2: '' }, // Initial Defaults
  {
    onSaveSuccess: (data) => {
      ui.notify(data.detail, 'success');
      auth.clearPasswordFlag();
      router.push('/');
    },
  }
);

// --- Form logic ---
const submitForm = async () => {
  await save();
};
</script>
