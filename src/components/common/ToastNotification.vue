<template>
  <Transition name="toast">
    <div v-if="notification" class="toast-wrapper">
      <div :class="['toast-box', `toast-${notification.type}`]">
        <!-- Accent bar -->
        <div class="toast-accent" />

        <!-- Icon -->
        <div class="toast-icon-wrap">
          <div class="toast-icon-ring" />
          <svg
            v-if="notification.type === 'danger'"
            class="toast-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke-width="2.5"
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
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M5 12l5 5l10 -10" />
          </svg>
        </div>

        <!-- Content -->
        <div class="toast-body">
          <p class="toast-label">
            {{ notification.type === "danger" ? "Error" : "Success" }}
          </p>
          <template v-if="Array.isArray(notification.message)">
            <div v-for="(line, i) in notification.message" :key="i" class="toast-line">
              {{ line }}
            </div>
          </template>
          <template v-else>
            <div class="toast-message">{{ notification.message }}</div>
          </template>
        </div>

        <!-- Close -->
        <button class="toast-close" @click="dismiss" aria-label="Dismiss">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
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

        <!-- Progress bar -->
        <!-- <div class="toast-progress">
          <div :class="['toast-progress-bar', `toast-progress-${notification.type}`]" />
        </div> -->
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
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap");

/* ── Wrapper ─────────────────────────────────────────── */
.toast-wrapper {
  position: fixed;
  top: 1rem;
  /* mobile: fill screen width minus side padding */
  left: 1rem;
  right: 1rem;
  z-index: 9999;
  font-family: "DM Sans", sans-serif;
}

/* larger screens: revert to centred auto-width */
@media (min-width: 520px) {
  .toast-wrapper {
    top: 1.5rem;
    left: 50%;
    right: auto;
    transform: translateX(-50%);
    width: max-content;
    min-width: 320px;
    max-width: 460px;
  }
}

/* ── Box ─────────────────────────────────────────────── */
.toast-box {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.9rem 1rem 1.25rem 1rem;
  border-radius: 14px;
  overflow: hidden;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 8px 32px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
}

/* ── Variants ────────────────────────────────────────── */
.toast-success {
  background: rgba(240, 253, 244, 0.92);
  --accent: #16a34a;
  --icon-bg: rgba(22, 163, 74, 0.1);
  --label-color: #15803d;
  --text-color: #166534;
  --progress-color: #22c55e;
  --ring-color: rgba(22, 163, 74, 0.18);
}

.toast-danger {
  background: rgba(255, 241, 241, 0.92);
  --accent: #dc2626;
  --icon-bg: rgba(220, 38, 38, 0.1);
  --label-color: #b91c1c;
  --text-color: #991b1b;
  --progress-color: #ef4444;
  --ring-color: rgba(220, 38, 38, 0.18);
}

/* ── Left accent bar ─────────────────────────────────── */
.toast-accent {
  position: absolute;
  left: 0;
  top: 12%;
  bottom: 12%;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--accent);
}

/* ── Icon ────────────────────────────────────────────── */
.toast-icon-wrap {
  position: relative;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-icon-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--icon-bg);
  box-shadow: 0 0 0 5px var(--ring-color);
  animation: ring-pulse 2.4s ease-out infinite;
}

.toast-icon {
  position: relative;
  z-index: 1;
  color: var(--accent);
  flex-shrink: 0;
}

@keyframes ring-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 5px var(--ring-color);
  }
  50% {
    box-shadow: 0 0 0 8px transparent;
  }
}

/* ── Body ────────────────────────────────────────────── */
.toast-body {
  flex: 1;
  min-width: 0;
}

.toast-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--label-color);
  margin: 0 0 0.2rem;
  line-height: 1;
}

.toast-message {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--text-color);
  line-height: 1.5;
  word-break: break-word;
  overflow-wrap: break-word;
}

.toast-line {
  font-size: 0.875rem;
  color: var(--text-color);
  line-height: 1.5;
  padding: 3px 0;
  word-break: break-word;
  overflow-wrap: break-word;
}

.toast-line + .toast-line {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  margin-top: 4px;
  padding-top: 6px;
}

/* ── Close button ────────────────────────────────────── */
.toast-close {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  /* enlarged tap target for touch */
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.04);
  border: none;
  cursor: pointer;
  color: var(--text-color);
  opacity: 0.5;
  transition: opacity 0.15s ease, background 0.15s ease, transform 0.15s ease;
  align-self: flex-start;
}

.toast-close:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.09);
  transform: scale(1.1);
}

/* ── Progress bar ────────────────────────────────────── */
.toast-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(0, 0, 0, 0.06);
}

.toast-progress-bar {
  height: 100%;
  width: 100%;
  background: var(--progress-color);
  transform-origin: left;
  border-radius: 0 2px 2px 0;
  animation: progress-shrink 4s linear forwards;
}

@keyframes progress-shrink {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}

/* ── Transition ──────────────────────────────────────── */
.toast-enter-active {
  transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toast-leave-active {
  transition: all 0.22s ease-in;
}

/* mobile: no translateX in the animation */
.toast-enter-from {
  opacity: 0;
  transform: translateY(-16px) scale(0.95);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}

/* desktop: include the translateX offset */
@media (min-width: 520px) {
  .toast-enter-from {
    transform: translateX(-50%) translateY(-16px) scale(0.95);
  }
  .toast-leave-to {
    transform: translateX(-50%) translateY(-8px) scale(0.97);
  }
}
</style>
