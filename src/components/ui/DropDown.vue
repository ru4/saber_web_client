<template>
  <span class="dropdown" ref="reference">
    <button
      @click="toggle"
      class="btn dropdown-toggle align-text-top"
      type="button"
      :aria-expanded="active"
    >
      {{ count }}
    </button>

    <Teleport to="body" v-if="active">
      <div
        ref="floating"
        :style="floatingStyles"
        class="dropdown-menu dropdown-menu-end show"
        v-click-away="onClickAway"
      >
        <slot></slot>
      </div>
    </Teleport>
  </span>
</template>
<script setup>
import { ref } from "vue";
import { useFloating, offset, flip, shift, autoUpdate } from "@floating-ui/vue";

defineProps({
  count: { required: true },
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
.dropdown-menu {
  /* Ensure it has a high z-index and starts with basic styling */
  z-index: 9999;
  margin: 0; /* Reset margins as Floating UI handles spacing */
}
</style>
