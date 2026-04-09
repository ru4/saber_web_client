<template>
  <div :class="warningType" class="alert alert-important mb-3">
    <div class="d-flex">
      <div>
        <svg
          class="toast-icon me-2"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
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
      </div>
      <div>{{ message }}</div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  message: {
    type: String,
    required: true,
  },
  warningType: {
    type: String,
    required: true,
  },
});
</script>
