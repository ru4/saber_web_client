<template>
  <Transition name="toast">
    <div v-if="notification" class="toast-wrapper">
      <div :class="['toast-box', `toast-${notification.type}`]">
        <!-- Icon -->
        <div class="toast-icon">
          <svg
            v-if="notification.type === 'danger'"
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path
              d="M12 9v4m0 4h.01M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.871l-8.106 -13.534a1.914 1.914 0 0 0 -3.274 0z"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M5 12l5 5l10 -10" />
          </svg>
        </div>

        <!-- Message: single string or multiple lines -->
        <div class="toast-body">
          <template v-if="Array.isArray(notification.message)">
            <div v-for="(line, i) in notification.message" :key="i" class="toast-line">
              {{ line }}
            </div>
          </template>
          <template v-else>
            {{ notification.message }}
          </template>
        </div>

        <!-- Close button -->
        <button class="toast-close" @click="dismiss">✕</button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from "vue";
import { useUiStore } from "@/store/ui";

const uiStore = useUiStore();

const notification = computed(() => uiStore.notification);

const dismiss = () => {
  uiStore.notification = null;
};
</script>

<style scoped>
.toast-wrapper {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  min-width: 300px;
  max-width: 480px;
  width: max-content;
}

.toast-box {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-radius: 0.625rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  font-size: 0.9rem;
  line-height: 1.5;
}

.toast-success {
  background: #f0fdf4;
  border: 1px solid #86efac;
  color: #166534;
}

.toast-danger {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #991b1b;
}

.toast-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.toast-body {
  flex: 1;
}

.toast-line {
  padding: 2px 0;
}

/* Separator line between multiple errors */
.toast-line + .toast-line {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  margin-top: 4px;
  padding-top: 6px;
}

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  opacity: 0.5;
  padding: 0;
  flex-shrink: 0;
  color: inherit;
}
.toast-close:hover {
  opacity: 1;
}

/* Transition */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-12px);
}
</style>
