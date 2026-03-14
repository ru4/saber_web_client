<template>
  <span v-click-away="onClickAway" class="dropdown" ref="triggerRef">
    <button
      @click="toggle"
      class="btn dropdown-toggle align-text-top"
      aria-expanded="false"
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

<script>
import { ref, computed } from "vue";

export default {
  props: {
    count: {
      required: true,
    },
  },
  setup() {
    const active = ref(false);
    const triggerRef = ref(null);
    const buttonRect = ref(null);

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
      if (!active.value && triggerRef.value) {
        buttonRect.value = triggerRef.value.getBoundingClientRect();
      }
      active.value = !active.value;
    };

    const onClickAway = () => {
      if (active.value) {
        active.value = false;
      }
    };

    return {
      active,
      triggerRef,
      menuStyle,
      toggle,
      onClickAway,
    };
  },
};
</script>
