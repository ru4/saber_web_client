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
      <tr v-for="sample in height_blood_samples" :key="sample.blood_test_uid">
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
              v-if="
                sample.has_report == 0 && (role == ROLES.ADMIN || role == ROLES.DOCTOR)
              "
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
                <path
                  d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                />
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
          </div>
        </td>
      </tr>

      <tr v-if="!height_blood_samples" class="text-center text-muted py-4">
        لا توجد فحوصات للعرض
      </tr>
    </tbody>
  </table>
  <LoadingIndicator :active="isLoading" />
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { ROLES } from "@/constants.js";
import { formate_datetime } from "@/utils/utils.js";
import LoadingIndicator from "../ui/LoadingIndicator.vue";

import api from "@/services/api";

const router = useRouter();
const auth = useAuthStore();
const role = computed(() => auth.user?.role);
const height_blood_samples = ref([]);
const isLoading = ref(false);

const props = defineProps({
  apiEndpoint: { type: String, required: true },
});

// --- Actions ---
const open_sample_code = (sample) => {
  const url = router.resolve({
    name: "examination_label",
    params: { height_blood_sample_uid: sample.blood_test_uid },
  });
  window.open(url.href, "_blank");
};

const getData = async () => {
  isLoading.value = true;
  try {
    const height_blood_samples_response = await api.get(props.apiEndpoint);

    if (height_blood_samples_response)
      height_blood_samples.value = height_blood_samples_response.data.results;
  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  getData();
});
</script>
