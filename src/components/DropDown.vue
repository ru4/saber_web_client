<template>
  <span v-click-away="onClickAway" class="dropdown" ref="triggerRef">
    <button
      @click="toggle"
      class="btn dropdown-toggle align-text-top"
      type="button"
      :aria-expanded="active"
    >
      {{ count }}
    </button>

    <Teleport to="body">
      <div v-if="active" class="dropdown-menu dropdown-menu-end show" :style="menuStyle">
        <slot></slot>
      </div>
    </Teleport>
  </span>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from "vue";

defineProps({
  count: {
    required: true,
  },
});

const active = ref(false);
const triggerRef = ref(null);
const buttonRect = ref(null);

// Update the position logic
const updatePosition = () => {
  if (triggerRef.value) {
    buttonRect.value = triggerRef.value.getBoundingClientRect();
  }
};

const menuStyle = computed(() => {
  if (!buttonRect.value) return {};
  return {
    position: "fixed",
    top: `${buttonRect.value.bottom}px`,
    left: `${buttonRect.value.left}px`,
    zIndex: 9999,
  };
});

const toggle = () => {
  active.value = !active.value;
  if (active.value) {
    updatePosition();
    // Watch for scroll/resize so the menu follows the button
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
  } else {
    cleanupListeners();
  }
};

const onClickAway = () => {
  if (active.value) {
    active.value = false;
    cleanupListeners();
  }
};

const cleanupListeners = () => {
  window.removeEventListener("scroll", updatePosition, true);
  window.removeEventListener("resize", updatePosition);
};

// Ensure we don't leave listeners active if component is destroyed
onBeforeUnmount(cleanupListeners);
</script>
