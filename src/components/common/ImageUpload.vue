<template>
  <div class="image-upload-wrapper">
    <input
      type="file"
      ref="fileInput"
      class="form-control"
      :class="{ 'is-invalid': hasError }"
      @change="handleFileChange"
      accept="image/*"
    />

    <div v-if="modelValue" class="mt-2 position-relative d-inline-block">
      <span
        :key="previewUrl"
        class="avatar avatar-xl ms-2 border"
        :style="{ backgroundImage: `url(${previewUrl})` }"
      ></span>

      <button type="button" class="btn-remove" @click="clearImage" title="Remove image">
        &times;
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  modelValue: [Object, String, File],
  hasError: Boolean,
});

const emit = defineEmits(["update:modelValue"]);
const fileInput = ref(null);
const tempUrl = ref(null);

// WATCHER: This is the fix for the Store Reset
// If the parent sets the value to null or empty string, clear our local preview
watch(
  () => props.modelValue,
  (newVal) => {
    if (!newVal) {
      tempUrl.value = null;
      if (fileInput.value) fileInput.value.value = "";
    }
  }
);

const previewUrl = computed(() => {
  if (!props.modelValue) return null;
  // If it's a File object (newly uploaded), use the blob URL
  if (props.modelValue instanceof File) {
    return tempUrl.value;
  }
  // If it's a String (URL from API), use it directly
  return props.modelValue;
});

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    // Revoke old URL to prevent memory leaks
    if (tempUrl.value) URL.revokeObjectURL(tempUrl.value);

    tempUrl.value = URL.createObjectURL(file);
    emit("update:modelValue", file);
  }
};

const clearImage = () => {
  if (tempUrl.value) URL.revokeObjectURL(tempUrl.value);
  tempUrl.value = null;
  emit("update:modelValue", null);
  if (fileInput.value) {
    fileInput.value.value = "";
  }
};
</script>
<style scoped>
.avatar-xl {
  width: 4rem;
  height: 4rem;
  background-size: cover;
  background-position: center;
  display: block;
  border-radius: 4px;
}

.btn-remove {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #d63939;
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  z-index: 10;
}

.btn-remove:hover {
  background: #b01a1a;
}
</style>
