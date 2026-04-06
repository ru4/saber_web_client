<template>
  <div class="page page-center">
    <div class="container-tight py-4">
      <div class="text-center mb-4">
        <img src="@/assets/logo.png" height="80" alt="" class="navbar-brand-autodark" />
      </div>
      <form class="card card-md" v-on:submit.prevent autocomplete="off">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">الدخول إلى النظام</h2>

          <div v-if="form_errors.non_field_errors" class="invalid-feedback d-block mb-2">
            {{ form_errors.non_field_errors }}
          </div>

          <!-- Step 1: Username & Password -->
          <template v-if="!preAuthToken">
            <fieldset :disabled="isLoading">
              <div class="mb-3">
                <label class="form-label">اسم المستخدم</label>
                <input
                  ref="usernameInput"
                  autocomplete="off"
                  type="text"
                  class="form-control mb-2"
                  :class="{ 'is-invalid': form_errors.username }"
                  placeholder="أدخل اسم المستخدم"
                  v-model="username"
                  name="username"
                />
                <div v-if="form_errors.username" class="invalid-feedback">
                  {{ form_errors.username?.[0] }}
                </div>
              </div>

              <div class="mb-2">
                <label class="form-label">كلمة المرور</label>
                <input
                  type="password"
                  class="form-control mb-2"
                  :class="{ 'is-invalid': form_errors.password }"
                  placeholder="أدخل كلمة المرور"
                  autocomplete="off"
                  v-model="password"
                  name="password"
                />
                <div v-if="form_errors.password" class="invalid-feedback">
                  {{ form_errors.password?.[0] }}
                </div>
              </div>
            </fieldset>
          </template>

          <!-- Step 2: OTP Input -->
          <div v-if="preAuthToken && !is_add_device" class="mb-3">
            <fieldset :disabled="isLoading">
              <label class="form-label">رمز OTP</label>
              <input
                ref="otpInput"
                autocomplete="off"
                type="text"
                class="form-control mb-2"
                :class="{ 'is-invalid': form_errors.otp }"
                v-model="otp"
                name="otp"
              />
              <div v-if="form_errors.otp" class="invalid-feedback">
                {{ form_errors.otp?.[0] }}
              </div>
            </fieldset>
          </div>

          <!-- Step 3: QR Code for new device setup -->
          <div v-if="qr" class="mb-3 d-flex justify-content-center">
            <vue-qrcode
              :value="qr"
              type="image/png"
              :color="{ dark: '#000000', light: '#ffffff' }"
            />
          </div>

          <!-- Actions -->
          <div class="form-footer">
            <button
              v-if="!preAuthToken"
              type="submit"
              @click="login"
              class="btn btn-primary w-100"
              :disabled="isLoading"
            >
              دخول
            </button>

            <button
              v-if="preAuthToken && !is_add_device && !qr"
              type="submit"
              @click="verifyTotp"
              class="btn btn-primary w-100"
              :disabled="isLoading"
            >
              تحقق
            </button>

            <button
              v-if="is_add_device"
              type="submit"
              @click="addDevice"
              class="btn btn-primary w-100"
              :disabled="isLoading"
            >
              اضف جهاز+
            </button>

            <button
              v-if="qr"
              type="submit"
              @click="confirmSetup"
              class="btn btn-success w-100"
              :disabled="isLoading"
            >
              تأكيد الجهاز والدخول
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue';
import VueQrcode from 'vue-qrcode';

// 1. Import the composable
import { useFormErrors } from '@/composables/useFormErrors';
import AuthService from '@/services/AuthService.js';
import { useAuthStore } from '@/store/auth';

const auth = useAuthStore();

// 2. Initialize the composable
const { form_errors, setErrors, clearErrors } = useFormErrors();

// --- State ---
const username = ref('');
const password = ref('');
const otp = ref('');
// const form_errors = ref({}); // <--- Removed this
const preAuthToken = ref('');
const is_add_device = ref(false);
const qr = ref('');
const isLoading = ref(false);

// --- Element Refs ---
const usernameInput = ref(null);
const otpInput = ref(null);

onMounted(() => usernameInput.value?.focus());

// --- Actions ---
const login = async () => {
  await auth.logoutAll();
  clearErrors();
  isLoading.value = true;

  try {
    const response = await AuthService.login({
      username: username.value,
      password: password.value,
    });

    if (response.data.totp_required) {
      preAuthToken.value = response.data.pre_auth_token;
      is_add_device.value = response.data.setup_required;

      if (!is_add_device.value) {
        isLoading.value = false;
        await nextTick();
        otpInput.value?.focus();
      }
    }
  } catch (error) {
    setErrors(error);
  } finally {
    isLoading.value = false;
  }
};

const verifyTotp = async () => {
  isLoading.value = true;
  clearErrors();
  try {
    const response = await AuthService.verifyTotp({
      pre_auth_token: preAuthToken.value,
      totp_code: otp.value,
    });
    await auth.finalizeLogin(response.data);
  } catch (error) {
    setErrors(error);
  } finally {
    isLoading.value = false;
  }
};

const addDevice = async () => {
  isLoading.value = true;
  clearErrors();
  try {
    const response = await AuthService.setupTotp(preAuthToken.value);
    qr.value = response.data.config_url;
    is_add_device.value = false;

    await nextTick();
    otpInput.value?.focus();
  } catch (error) {
    setErrors(error);
  } finally {
    isLoading.value = false;
  }
};

const confirmSetup = async () => {
  isLoading.value = true;
  clearErrors();
  try {
    const response = await AuthService.confirmTotpSetup({
      pre_auth_token: preAuthToken.value,
      totp_code: otp.value,
    });
    await auth.finalizeLogin(response.data);
  } catch (error) {
    setErrors(error);
  } finally {
    isLoading.value = false;
  }
};
</script>
