<template>
  <transition name="slide-fade">
    <tr v-if="isVisible" :class="itemClass">
      <td class="text-right">{{ moderation_object.name }}</td>
      <td class="text-right">{{ moderation_object.model_type }}</td>
      <td class="text-right">{{ moderation_object.status }}</td>
      <td class="text-right">{{ moderation_object.created_by }}</td>
      <td class="text-right">{{ formate_datetime(moderation_object.created_at) }}</td>

      <td>
        <div class="btn-list flex-nowrap">
          <button
            @click="toggleDropdown"
            class="btn btn-light d-sm-inline-block"
            type="button"
          >
            <span>عرض تفاصيل التعديل..</span>
          </button>

          <template v-if="moderation_object.status === 'pending'">
            <button
              @click="handleAction('approve')"
              class="btn btn-primary d-sm-inline-block"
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
              <span>قبول التعديل</span>
            </button>

            <button
              @click="handleAction('reject')"
              class="btn btn-outline-danger d-sm-inline-block"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="icon icon-tabler-ban"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <line x1="5.7" y1="5.7" x2="18.3" y2="18.3"></line>
              </svg>
              <span>رفض</span>
            </button>
          </template>
        </div>
      </td>
    </tr>
  </transition>

  <tr v-if="isVisible">
    <td colspan="6" class="p-0">
      <div class="card card-sm collapse" :class="{ show: isDropActive }">
        <div class="card-status-start bg-blue"></div>
        <div class="card-body">
          <table class="table table-borderless w-50">
            <thead>
              <tr>
                <td></td>
                <td>القيمة السابقة</td>
                <td class="fw-bold">القيمة الجديدة</td>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(field, fieldName) in moderation_object.proposed_data"
                :key="fieldName"
              >
                <td>
                  <span v-if="shouldShowField(fieldName, field)">
                    {{ field.verbose_name }}
                  </span>
                </td>

                <template v-if="isImageField(fieldName)">
                  <td>
                    <span class="photo-tag"><img :src="field.original" /></span>
                  </td>
                  <td class="fw-bold">
                    <span class="photo-tag"><img :src="field.proposed" /></span>
                  </td>
                </template>

                <template v-else-if="shouldShowField(fieldName, field)">
                  <td>{{ field.original }}</td>
                  <td class="fw-bold">{{ field.proposed }}</td>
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
import { ref } from "vue";
import axios from "axios"; // Better to import directly or from your api config
import { formate_datetime } from "@/script.js";

const props = defineProps({
  moderation_object: {
    type: Object,
    required: true,
  },
});

// --- State ---
const isVisible = ref(true);
const isDropActive = ref(false);
const itemClass = ref(null);

// --- Helpers ---
const isImageField = (name) => ["photo", "passport"].includes(name);
const isMetaField = (name) => ["notes", "modified_by"].includes(name);

const shouldShowField = (name, field) => {
  if (isMetaField(name)) {
    return field.original !== "None" && field.proposed;
  }
  return true;
};

const toggleDropdown = () => {
  isDropActive.value = !isDropActive.value;
};

// --- Actions ---
const handleAction = async (actionType) => {
  const isApprove = actionType === "approve";
  const message = isApprove ? "الموافقة على التعديلات؟" : "إلغاء التعديلات؟";

  if (!confirm(message)) return;

  itemClass.value = isApprove ? "bg-blue" : "bg-red";

  try {
    const url = `/api/moderations/${props.moderation_object.id}/${actionType}/`;
    await axios.post(url);

    // Hide the row on success
    isVisible.value = false;
  } catch (error) {
    console.error(`Error during ${actionType}:`, error);
    // You could handle error state/messages here
  }
};
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease;
}
.slide-fade-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
/* Ensure smooth transitions for table rows */
tr.slide-fade-leave-active {
  position: absolute;
}
</style>
