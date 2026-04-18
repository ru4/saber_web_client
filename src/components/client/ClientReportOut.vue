<template>
  <div class="card card-md shadow-sm">
    <div class="card-body">
      <div class="row align-items-center g-4" :dir="issue.is_english ? 'ltr' : 'rtl'">
        <div class="col-md-12">
          <h2>
            {{
              issue.is_english
                ? issue.client_name_en || issue.client_name
                : issue.client_name || issue.client_name_en
            }}
          </h2>
        </div>
        <div class="col-md-4 text-center">
          <template v-if="issue.client_photo">
            <img
              :src="issue.client_photo"
              class="img-thumbnail rounded"
              alt="Client Photo"
              style="max-height: 150px; width: auto"
            />
          </template>
          <div
            v-else
            class="bg-light d-flex align-items-center justify-content-center rounded border"
            style="height: 150px"
          >
            <span class="text-muted small">{{
              issue.is_english ? 'No Photo' : 'لا توجد صورة'
            }}</span>
          </div>
        </div>

        <div class="col-md-8">
          <div class="row g-3">
            <div class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Mobile' : 'رقم الجوال'
              }}</label>
              <div class="font-weight-medium">{{ issue.client_mobile }}</div>
            </div>

            <div class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Passport Number' : 'رقم الجواز'
              }}</label>
              <div class="font-weight-medium">{{ issue.client_passport_no_out || '---' }}</div>
            </div>

            <div class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Examination Date' : 'تاريخ الفحص'
              }}</label>
              <div class="font-weight-medium">{{ issue.report_date }}</div>
            </div>

            <div v-if="issue.office_name" class="col-sm-6">
              <label class="form-label text-muted mb-0 small">{{
                issue.is_english ? 'Office Name' : 'اسم المكتب'
              }}</label>
              <div class="font-weight-medium">{{ issue.office_name }}</div>
            </div>

            <div v-if="issue.application_no_out" class="col-sm-6">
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

const issue = computed(() => props.issue);
</script>

<style scoped>
/* Maintains alignment for RTL numbers */
[dir='rtl'] .font-weight-medium {
  text-align: right;
}

/* Ensure the image doesn't overflow on small screens */
.img-thumbnail {
  max-width: 100%;
  object-fit: cover;
}
</style>
