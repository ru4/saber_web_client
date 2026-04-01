<template>
  <div class="row align-items-center py-3 border-bottom border-light mx-0">
    <div class="col-auto">
      <span
        :class="[
          'status-dot',
          internalnote.status === 1 ? 'status-dot-animated bg-danger' : 'bg-secondary-lt',
        ]"
        :title="internalnote.status === 1 ? 'نشطة' : 'منتهية'"
      ></span>
    </div>

    <div class="col px-2">
      <div
        :class="[
          'text-body mb-1',
          internalnote.status === 0
            ? 'text-muted text-decoration-line-through'
            : 'fw-medium text-dark',
        ]"
      >
        {{ internalnote.note }}
      </div>

      <div class="d-flex align-items-center text-muted small">
        <span class="avatar avatar-xs me-2 bg-blue-lt fw-bold" style="font-size: 0.65rem">
          {{ internalnote.created_by?.charAt(0) }}
        </span>
        <span>{{ internalnote.created_by }}</span>
        <span class="mx-2 opacity-50">•</span>
        <span class="font-monospace">{{ formate_datetime(internalnote.created) }}</span>
      </div>
    </div>

    <div class="col-auto">
      <button
        v-if="internalnote.status == 1"
        @click="change_status"
        class="btn btn-icon btn-ghost-success border-0 rounded-square"
        title="إنهاء الملاحظة"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          fill="none"
        >
          <path d="M5 12l5 5l10 -10" />
        </svg>
      </button>

      <button
        v-else
        @click="change_status"
        class="btn btn-icon btn-ghost-warning border-0 rounded-square"
        title="إعادة تنشيط"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          fill="none"
        >
          <path d="M12 9v2m0 4v.01" />
          <path
            d="M5 19h14a2 2 0 0 0 1.84 -2.75l-7.1 -12.25a2 2 0 0 0 -3.5 0l-7.1 12.25a2 2 0 0 0 1.75 2.75"
          />
        </svg>
      </button>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import api from "@/services/api";
import { formate_datetime } from "@/utils/utils.js";

const props = defineProps({
  internalnote: Object,
});
const emit = defineEmits(["status-updated"]);

// --- State ---
const activeDropDown = ref(false);

// --- Methods ---
const change_status = async () => {
  const note_status = props.internalnote.status === 1 ? 0 : 1;
  const url = `/api/internal-note/${props.internalnote.id}/toggle_note_status/`;

  try {
    await api.post(url, { status: note_status });
    emit("status-updated");
  } catch (error) {
    console.error("Error changing status:", error);
  }
};

const toggle = () => {
  activeDropDown.value = !activeDropDown.value;
};

const onClickAway = () => {
  if (activeDropDown.value) {
    activeDropDown.value = false;
  }
};
</script>

<style scoped>
.dropdown-item,
.dropdown-menu {
  min-width: auto;
}
</style>
