<template>
  <span class="dropdown" ref="reference">
    <button
      @click="toggle"
      :class="['btn dropdown-toggle align-text-top', !count ? 'btn-icon btn-white' : '']"
      type="button"
      :aria-expanded="active"
    >
      <template v-if="count">
        {{ count }}
      </template>
      <template v-else>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="icon icon-tabler-dots-vertical"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <circle cx="12" cy="12" r="1"></circle>
          <circle cx="12" cy="19" r="1"></circle>
          <circle cx="12" cy="5" r="1"></circle>
        </svg>
      </template>
    </button>

    <Teleport to="body" v-if="active">
      <div
        ref="floating"
        :style="floatingStyles"
        class="dropdown-menu dropdown-menu-end show shadow-lg border-0"
        v-click-away="onClickAway"
        @click="active = false"
      >
        <slot></slot>
      </div>
    </Teleport>
  </span>
</template>

<script>
// Ensure you have your props defined:
// props: ['count']
</script>
<script setup>
import { ref } from "vue";
import { useFloating, offset, flip, shift, autoUpdate } from "@floating-ui/vue";

defineProps({
  count: { required: false, type: Number },
});

const active = ref(false);
const reference = ref(null);
const floating = ref(null);

// --- Floating UI Logic ---
const { floatingStyles } = useFloating(reference, floating, {
  placement: "bottom-end", // Default position
  whileElementsMounted: autoUpdate, // Handles scroll/resize automatically!
  middleware: [
    offset(8), // Gap between button and menu
    flip(), // Flips to top if no space at bottom
    shift(), // Shifts horizontally if hitting screen edge
  ],
});

const toggle = () => {
  active.value = !active.value;
};

const onClickAway = () => {
  active.value = false;
};
</script>
<style scoped>
/* This removes the Bootstrap default arrow/caret */
.dropdown-toggle::after {
  display: none !important;
}

/* If you removed 'dropdown-toggle' class for the icon version, 
   this ensures the button stays clean */
.btn-icon::after {
  display: none !important;
}
</style>
