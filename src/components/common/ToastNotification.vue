<template>
  <Transition name="toast">
    <div v-if="notification" class="toast-wrapper">
      <div :class="['toast-box', `toast-${notification.type}`]">
        <!-- Icon -->
        <svg
          v-if="notification.type === 'danger'"
          class="toast-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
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
          class="toast-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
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

        <!-- Message -->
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

        <!-- Close -->
        <button class="toast-close" @click="dismiss" aria-label="Dismiss">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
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
/* ── Wrapper ─────────────────────────────────────────── */
.toast-wrapper {
  position: fixed;
  top: 1rem;
  left: 1rem;
  right: 1rem;
  z-index: 9999;
}

@media (min-width: 520px) {
  .toast-wrapper {
    top: 1.25rem;
    left: 50%;
    right: auto;
    transform: translateX(-50%);
    width: max-content;
    min-width: 300px;
    max-width: 440px;
  }
}

/* ── Box ─────────────────────────────────────────────── */
.toast-box {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.625rem 0.875rem;
  border-radius: 6px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.8125rem;
  line-height: 1.5;
}

.toast-success {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  --icon-color: #16a34a;
}

.toast-danger {
  background: #fff7f7;
  border: 1px solid #fecaca;
  color: #7f1d1d;
  --icon-color: #dc2626;
}

/* ── Icon ────────────────────────────────────────────── */
.toast-icon {
  flex-shrink: 0;
  color: var(--icon-color);
}

/* ── Body ────────────────────────────────────────────── */
.toast-body {
  flex: 1;
  min-width: 0;
  word-break: break-word;
  overflow-wrap: break-word;
}

.toast-line {
  padding: 1px 0;
}

.toast-line + .toast-line {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  margin-top: 3px;
  padding-top: 4px;
}

/* ── Close ────────────────────────────────────────────── */
.toast-close {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin: 0 -4px 0 0;
  background: none;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: inherit;
  opacity: 0.4;
  transition: opacity 0.12s ease, background 0.12s ease;
}

.toast-close:hover {
  opacity: 0.8;
  background: rgba(0, 0, 0, 0.05);
}

/* ── Transition ──────────────────────────────────────── */
.toast-enter-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.toast-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (min-width: 520px) {
  .toast-enter-from {
    transform: translateX(-50%) translateY(-6px);
  }
  .toast-leave-to {
    transform: translateX(-50%) translateY(-4px);
  }
}
</style>
