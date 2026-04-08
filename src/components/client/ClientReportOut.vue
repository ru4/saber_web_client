<template>
  <div class="card card-md shadow-sm">
    <div class="card-body">
      <div class="row align-items-center" :dir="issue.is_english ? 'ltr' : 'rtl'">
        <div class="col-md-9">
          <h2 class="mb-3">
            {{
              issue.is_english
                ? issue.client_name_en || issue.client_name
                : issue.client_name || issue.client_name_en
            }}
          </h2>

          <div class="row g-3">
            <div class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Mobile' : 'رقم الجوال'
              }}</label>
              <div class="font-weight-medium">
                {{ issue.client_mobile }}
              </div>
            </div>

            <div class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Examination Date' : 'تاريخ الفحص'
              }}</label>
              <div class="font-weight-medium">{{ issue.report_date }}</div>
            </div>

            <div v-if="issue.office_name" class="col-sm-6 border-top pt-2">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Office Name' : 'اسم المكتب'
              }}</label>
              <div class="font-weight-medium">{{ issue.office_name }}</div>
            </div>

            <div v-if="issue.application_no_out" class="col-sm-6 border-top pt-2">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Application No' : 'رقم الطلب'
              }}</label>
              <div class="font-weight-medium">{{ issue.application_no_out }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  issue: {
    type: Object,
    required: true,
  },
});

// Using the prop directly is usually better, but we can keep the computed
// if you plan to transform the data further.
const issue = computed(() => props.issue);
</script>

<style scoped>
/* Ensures the phone number stays right-aligned in RTL but looks correct as a number */
[dir='rtl'] .font-monospace {
  text-align: right;
}
</style>
