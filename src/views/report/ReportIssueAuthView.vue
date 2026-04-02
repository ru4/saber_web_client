<template>
  <div class="page page-center">
    <div class="container-tight py-4">
      <div class="text-center mb-4">
        <img src="@/assets/logo.png" height="80" alt="" class="navbar-brand-autodark" />
      </div>
      <form
        v-if="!is_authenticated"
        v-on:submit.prevent="submitForm"
        class="card card-md"
        autocomplete="off"
      >
        <div class="card-body">
          <h2 class="card-title text-center mb-4">معاينة تقرير طبي</h2>
          <div class="mb-3">
            <label class="form-label">ID</label>
            <input
              ref="issueUidInput"
              autocomplete="off"
              :class="form_errors.detail ? 'is-invalid' : ''"
              v-model="form.issue_uid"
              type="number"
              class="form-control mb-2"
              placeholder="أدخل معرّف التقرير المكون من 14 أرقام"
            />
          </div>
          <div class="mb-2">
            <label class="form-label">PIN</label>
            <input
              ref="pinInput"
              type="number"
              :class="form_errors.detail ? 'is-invalid' : ''"
              v-model="form.pin"
              class="form-control mb-2"
              placeholder="أدخل رمز الأمان المكون من 5 أرقام"
              autocomplete="off"
            />
          </div>
          <div class="form-footer">
            <button type="submit" class="btn btn-primary w-100" :disabled="ui.isLoading">
              <span
                v-if="ui.isLoading"
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              <span v-else>معاينة</span>
            </button>
          </div>
        </div>
      </form>
      <div v-else class="card card-md">
        <div class="card-body">
          <div class="row" :dir="issue.is_english ? 'ltr' : 'rtl'">
            <div class="col-12 text-center">
              <img
                class="avatar avatar-xl"
                style="height: auto"
                :src="issue.client_photo"
              />
            </div>

            <div class="col-12 mt-4">
              <h4 class="card-title m-0 mb-3">
                {{ issue.is_english ? "Name" : "الاسم" }}:
                {{
                  issue.is_english
                    ? issue.client_name_en || issue.client_name
                    : issue.client_name || issue.client_name_en
                }}
              </h4>
              <h4 class="card-title m-0">
                {{ issue.is_english ? "Mobile" : "رقم الجوال" }}:
                {{ issue.client_mobile }}
              </h4>
              <h4 class="card-title m-0">
                {{ issue.is_english ? "Examination Date" : "تاريخ الفحص" }}:
                {{ issue.report_date }}
              </h4>
              <h4 v-if="issue.office_name" class="card-title m-0">
                {{ issue.is_english ? "Office Name" : "اسم المكتب" }}:
                {{ issue.office_name }}
              </h4>
              <h4 v-if="issue.application_no_out" class="card-title m-0">
                {{ issue.is_english ? "Application No" : "رقم الطلب" }}:
                {{ issue.application_no_out }}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>

<script setup>
import { ref, computed, onMounted, watchEffect, nextTick } from "vue";
import { useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";
import { useReportsStore } from "@/store/reports";
import api from "@/services/api";

// --- State ---
const router = useRouter();
const reportsStore = useReportsStore();
const ui = useUiStore();

// for focus
const issueUidInput = ref(null);
const pinInput = ref(null);

// Reactive state
const form = ref({
  issue_uid: "",
  pin: "",
});

const form_errors = ref({
  detail: "",
});

const issue = ref({});

// --- Helpers ---
const is_authenticated = computed(() => {
  return reportsStore.reportPin !== "";
});

// --- Actions ---
watchEffect(() => {
  nextTick(() => {
    if (form.value.issue_uid) {
      pinInput.value?.focus();
    } else {
      issueUidInput.value?.focus();
    }
  });
});

const submitForm = async () => {
  if (!form.value.issue_uid || !form.value.pin) {
    form_errors.value.detail = "الكود ورمز التحقق لايمكن ان يكونا فارغين!";
    return;
  }
  ui.setLoading(true);
  const authReportPin = form.value.pin;
  try {
    const response = await api.post(
      `/api/report-issue/${form.value.issue_uid || 0}/report_out/`,
      { pin: authReportPin }
    );

    reportsStore.authReportPin(authReportPin);
    issue.value = response.data;
  } catch (error) {
    form_errors.value = error.response.data.fields;
  } finally {
    ui.setLoading(false);
  }
};

// --- Lifecycle ---
onMounted(() => {
  form.value.issue_uid = router.currentRoute.value.params.uid;
  reportsStore.authReportPin("");
});
</script>
