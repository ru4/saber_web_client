<template>
  <TransitionGroup name="fade-slide">
    <tr v-if="isVisible" :key="'main-' + moderation_object.id">
      <td>
        <div class="font-weight-medium">{{ moderation_object.name }}</div>
      </td>

      <td>
        <span class="badge badge-outline text-muted">{{ moderation_object.model_type }}</span>
      </td>

      <td>
        <div class="d-flex align-items-center">
          <span :class="['status-dot', statusDotClass, 'me-2']"></span>
          {{ moderation_object.status_display || moderation_object.status }}
        </div>
      </td>

      <td>
        <div class="d-flex align-items-center">
          <span class="avatar avatar-xs me-2">{{ moderation_object.created_by.charAt(0) }}</span>
          <div class="text-muted">{{ moderation_object.created_by }}</div>
        </div>
      </td>

      <td class="text-muted small">
        {{ formate_datetime(moderation_object.created_at) }}
      </td>

      <td>
        <div class="btn-list flex-nowrap">
          <button @click="toggleDropdown" class="btn btn-white btn-icon" title="تفاصيل التعديل">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon icon-tabler-chevron-down"
              :class="{ 'rotate-180': isDropActive }"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
            >
              <path d="M6 9l6 6l6 -6" />
            </svg>
          </button>

          <template v-if="moderation_object.status === 'pending' && !isLoading">
            <button
              @click="handleAction('approve')"
              class="btn btn-icon btn-outline-success"
              title="قبول"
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
            </button>

            <button
              @click="handleAction('reject')"
              class="btn btn-icon btn-outline-danger"
              title="رفض"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-x"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <path d="M18 6l-12 12m0 -12l12 12"></path>
              </svg>
            </button>
          </template>

          <button v-else-if="isLoading" :disabled="true" class="btn btn-icon btn-outline">
            <span
              class="spinner-border spinner-border-sm ms-auto"
              role="status"
              aria-hidden="true"
            ></span>
          </button>
        </div>
      </td>
    </tr>
  </TransitionGroup>
  <tr v-if="isVisible && isDropActive" :key="'detail-' + moderation_object.id">
    <td colspan="6" class="p-0">
      <div class="card card-sm m-2 shadow-sm border-blue">
        <div class="card-body">
          <h4 class="card-title text-muted mb-3">مقارنة البيانات المقترحة</h4>
          <table class="table table-sm table-borderless">
            <thead>
              <tr class="text-muted small">
                <th class="w-25">الحقل</th>
                <th>القيمة القديمة</th>
                <th>القيمة الجديدة</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(field, fieldName) in moderation_object.proposed_data"
                :key="fieldName"
                class="border-bottom-0"
              >
                <td class="text-muted">{{ field.verbose_name }}</td>

                <template v-if="isImageField(fieldName)">
                  <td>
                    <img
                      :src="field.original"
                      class="avatar avatar-xl rounded border shadow-sm"
                      v-if="field.original"
                    />
                  </td>
                  <td>
                    <img
                      :src="field.proposed"
                      class="avatar avatar-xl rounded border-success shadow-sm border-2"
                      v-if="field.proposed"
                    />
                  </td>
                </template>

                <template v-else-if="isFileField(fieldName)">
                  <td>
                    <a
                      v-if="field.original"
                      :href="field.original"
                      target="_blank"
                      class="btn btn-sm btn-ghost-secondary d-inline-flex align-items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler-file-download me-1"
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
                        <path d="M12 17v-6" />
                        <path d="M9.5 14.5l2.5 2.5l2.5 -2.5" />
                      </svg>
                      <span
                        class="text-truncate"
                        style="max-width: 120px"
                        :title="getFileName(field.original)"
                      >
                        {{ getFileName(field.original) }}
                      </span>
                    </a>
                    <span v-else class="text-muted small">لا يوجد ملف</span>
                  </td>

                  <td>
                    <a
                      v-if="field.proposed"
                      :href="field.proposed"
                      target="_blank"
                      class="btn btn-sm btn-ghost-primary fw-bold d-inline-flex align-items-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler-file-plus me-1"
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
                        <path d="M12 11v6" />
                        <path d="M9 14h6" />
                      </svg>
                      <span
                        class="text-truncate"
                        style="max-width: 120px"
                        :title="getFileName(field.proposed)"
                      >
                        {{ getFileName(field.proposed) }}
                      </span>
                    </a>
                  </td>
                </template>

                <template v-else-if="shouldShowField(fieldName, field)">
                  <td class="text-danger-emphasis text-decoration-line-through small">
                    {{ field.original || '—' }}
                  </td>
                  <td class="text-success-emphasis fw-bold">{{ field.proposed }}</td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </td>
  </tr>
</template>
<script setup>
import { computed, ref } from 'vue';

import { useApiAction } from '@/composables/useApiAction'; // 1. Import
import { formate_datetime, getFileName } from '@/utils/utils.js';

const props = defineProps({
  moderation_object: {
    type: Object,
    required: true,
  },
});

// --- UI State ---
const isDropActive = ref(false);
const isVisible = ref(true); // Control visibility

// --- Status Styling ---
const statusDotClass = computed(() => {
  const status = props.moderation_object.status;
  const map = {
    pending: 'bg-warning',
    approved: 'bg-success',
    rejected: 'bg-danger',
  };
  return map[status] || 'bg-secondary';
});

// --- API Actions ---
const { performAction, isLoading } = useApiAction();

const handleAction = async (actionType) => {
  const isApprove = actionType === 'approve';

  // 2. Use performAction
  const result = await performAction(
    `/api/moderations/${props.moderation_object.id}/${actionType}/`,
    {
      method: 'post',
      confirmMsg: isApprove ? 'الموافقة على التعديلات؟' : 'إلغاء التعديلات؟',
      successMsg: isApprove ? 'تم الموافقة على التعديلات' : 'تم  الغاء التعديلات ',
    }
  );

  if (result && result.success) {
    setTimeout(() => {
      isVisible.value = false;
      isDropActive.value = false;
    }, 150);
  }
};

// --- Helpers ---
const isImageField = (name) => ['photo', 'passport'].includes(name);
const isFileField = (name) => ['attachment'].includes(name);
const isMetaField = (name) => ['notes', 'modified_by'].includes(name);

const shouldShowField = (name, field) => {
  if (isMetaField(name)) return field.original !== 'None' && field.proposed;
  return true;
};

const toggleDropdown = () => (isDropActive.value = !isDropActive.value);
</script>

<style scoped>
/* Transition for the rows */
.fade-slide-leave-active {
  transition: all 0.4s ease;
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(30px); /* Slides the row slightly to the side while fading */
}

/* Ensure the rotate works correctly on your toggle button */
.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.3s ease;
}
.avatar {
  object-fit: contain;
}
</style>
