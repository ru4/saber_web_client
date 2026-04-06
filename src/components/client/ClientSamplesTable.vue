<template>
  <table class="table card-table table-vcenter table-striped table-hover">
    <thead>
      <tr>
        <th class="w-1">#</th>
        <th>كود العينة</th>
        <th class="text-center">تاريخ العينة</th>
        <th class="w-1 text-end">الإجراءات</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="sample in samples" :key="sample.id">
        <td>
          <span class="text-muted small">#{{ sample.id }}</span>
        </td>

        <td>
          <div class="d-flex align-items-center">
            <code class="text-muted fw-bold font-monospace">
              {{ sample.blood_test_uid }}
            </code>
          </div>
        </td>

        <td class="text-center text-muted small text-nowrap">
          <div class="d-flex align-items-center justify-content-center">
            {{ formate_datetime(sample.created) }}
          </div>
        </td>

        <td class="text-end">
          <div class="btn-list flex-nowrap justify-content-end">
            <button
              :id="`btn-${sample.blood_test_uid}`"
              v-if="sample.has_report == 0 && (role == ROLES.ADMIN || role == ROLES.DOCTOR)"
              class="btn btn-icon btn-primary"
              title="إضافة فحص"
              @click="
                $router.push({
                  name: 'add_report_for_blood_sample',
                  params: {
                    height_blood_sample_uid: sample.blood_test_uid,
                  },
                })
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-file-plus"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                <path d="M12 11l0 6" />
                <path d="M9 14l6 0" />
              </svg>
            </button>

            <button
              class="btn btn-icon btn-white"
              title="كود العينة"
              @click="open_sample_code(sample)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-barcode"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <path d="M4 7v-1a2 2 0 0 1 2 -2h2" />
                <path d="M4 17v1a2 2 0 0 0 2 2h2" />
                <path d="M16 4h2a2 2 0 0 1 2 2v1" />
                <path d="M16 20h2a2 2 0 0 0 2 -2v-1" />
                <path d="M5 11h1v2h-1z" />
                <path d="M10 11l0 2" />
                <path d="M14 11h1v2h-1z" />
                <path d="M19 11l0 2" />
              </svg>
            </button>
            <button
              class="btn btn-icon btn-white"
              title="تعديل"
              @click="
                $router.push({
                  name: 'edit_height_client',
                  params: {
                    id: sample.client,
                    blood_test_uid: sample.blood_test_uid,
                  },
                })
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-edit"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <path d="M9 7h-3a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-3" />
                <path d="M9 15h3l8.5 -8.5a1.5 1.5 0 0 0 -3 -3l-8.5 8.5v3" />
                <line x1="16" y1="5" x2="19" y2="8" />
              </svg>
            </button>
          </div>
        </td>
      </tr>

      <tr v-if="!samples.length && !loading">
        <td colspan="100%" class="text-center py-4">لا توجد بيانات</td>
      </tr>

      <tr v-if="loading">
        <td colspan="100%" class="text-center">
          <LoadingIndicator :active="true" />
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

import { ROLES } from '@/constants.js';
import { useAuthStore } from '@/store/auth';
import { formate_datetime } from '@/utils/utils.js';

import LoadingIndicator from '../ui/LoadingIndicator.vue';

// We ONLY accept data from the parent
defineProps({
  samples: { type: Array, required: true },
  loading: { type: Boolean, default: false },
});

const router = useRouter();
const auth = useAuthStore();
const role = computed(() => auth.user?.role);

const open_sample_code = (sample) => {
  const url = router.resolve({
    name: 'examination_label',
    params: { height_blood_sample_uid: sample.blood_test_uid },
  });
  window.open(url.href, '_blank');
};
</script>
