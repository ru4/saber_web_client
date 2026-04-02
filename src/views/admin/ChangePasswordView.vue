<template>
  <div class="page page-center">
    <div class="container-tight py-4">
      <div class="text-center mb-4">
        <img src="@/assets/logo.png" height="80" alt="" class="navbar-brand-autodark" />
      </div>
      <form class="card card-md" v-on:submit.prevent autocomplete="off">
        <div class="card-body">
          <h2 class="card-title text-center mb-4">تغيير كلمة المرور</h2>
          <p class="text-muted text-center mb-4">
            يجب عليك تغيير كلمة المرور قبل المتابعة
          </p>
          <fieldset :disabled="ui.isLoading">
            <div class="mb-3">
              <label class="form-label">كلمة المرور الجديدة</label>
              <input
                type="password"
                class="form-control mb-2"
                :class="form_errors.password ? 'is-invalid' : ''"
                placeholder="أدخل كلمة المرور الجديدة"
                autocomplete="off"
                v-model="password"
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
                v-model="password2"
              />
              <div v-if="form_errors.password2" class="invalid-feedback" >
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
              @click="changePassword"
              class="btn btn-primary w-100"
              :disabled="ui.isLoading"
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
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "@/services/api";
import { useUiStore } from "@/store/ui";
import { useAuthStore } from "@/store/auth";
// --- State ---
const router = useRouter();
const ui = useUiStore();
const auth = useAuthStore();

const password = ref("");
const password2 = ref("");
const form_errors = ref({});

// --- Actions ---
const changePassword = async () => {
  if (password.value !== password2.value) {
    form_errors.value = { password2: ["كلمتا المرور غير متطابقتين"] };
    return;
  }
  form_errors.value = {};
  ui.setLoading(true);
  try {
    const response = await api.post("/api/users/change-password/", {
      password: password.value,
      password2: password2.value,
    });

    ui.notify(response.data.detail);

    // Give user a moment to see the success message, then redirect
    auth.clearPasswordFlag();

    router.push("/");
  } catch (error) {
    if (error.response?.data) {
      form_errors.value = error.response.data.fields;
    }
  } finally {
    ui.setLoading(false);
  }
};
</script>
