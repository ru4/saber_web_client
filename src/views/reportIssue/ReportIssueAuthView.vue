<template>
  <UnAuthMainLayout>
    <template #page-body>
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
            <button type="submit" class="btn btn-primary w-100" :disabled="isLoading">
              <span
                v-if="isLoading"
                class="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              <span v-else>معاينة</span>
            </button>
          </div>
        </div>
      </form>
      <ClientReportOut v-else :issue="issue" />
    </template>
  </UnAuthMainLayout>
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
import { computed, nextTick, onMounted, ref, watchEffect } from 'vue';
import { useRoute } from 'vue-router';

import ClientReportOut from '@/components/client/ClientReportOut.vue';
import { useApiAction } from '@/composables/useApiAction';
import UnAuthMainLayout from '@/layouts/UnAuthMainLayout.vue';
import { useReportsStore } from '@/store/reports';
import { useUiStore } from '@/store/ui';

const route = useRoute();
const reportsStore = useReportsStore();

// --- Composables ---
const { performAction, isLoading } = useApiAction();

// --- State ---
const issueUidInput = ref(null);
const pinInput = ref(null);
const issue = ref({});
const form_errors = ref({ detail: '' });
const ui = useUiStore();

const form = ref({
  issue_uid: route.params.uid || '',
  pin: '',
});

// --- Helpers ---
const is_authenticated = computed(() => reportsStore.reportPin !== '');

// --- Focus Logic ---
watchEffect(() => {
  nextTick(() => {
    if (form.value.issue_uid) {
      pinInput.value?.focus();
    } else {
      issueUidInput.value?.focus();
    }
  });
});

// --- Actions ---
const submitForm = async () => {
  // 1. Client-side validation
  if (!form.value.issue_uid || !form.value.pin) {
    form_errors.value.detail = 'الكود ورمز التحقق لايمكن ان يكونا فارغين!';
    ui.notify({ message: 'الكود ورمز التحقق لايمكن ان يكونا فارغين!', type: 'danger' });
    return;
  }

  // 2. Perform the Action
  const url = `/api/report-issue/${form.value.issue_uid}/report_out/`;
  const result = await performAction(url, {
    method: 'post',
    body: { pin: form.value.pin },
  });

  if (result.success) {
    reportsStore.authReportPin(form.value.pin);
    issue.value = result.data;
    form_errors.value.detail = ''; // Clear errors on success
  } else {
    // 3. Map API errors back to the local form_errors for UI feedback
    form_errors.value.detail = result.error.response?.data?.detail || 'رمز التحقق غير صحيح';
  }
};

onMounted(() => {
  reportsStore.authReportPin('');
});
</script>
