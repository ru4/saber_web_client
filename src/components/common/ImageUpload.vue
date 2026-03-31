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
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: [Object, String, File], // Accepts URL string or File object
  hasError: Boolean,
});

const emit = defineEmits(["update:modelValue"]);
const fileInput = ref(null);
const tempUrl = ref(null);

// Logic to determine which URL to show
const previewUrl = computed(() => {
  if (!props.modelValue) return null;
  if (props.modelValue instanceof File) {
    return tempUrl.value;
  }
  return props.modelValue;
});

const handleFileChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    tempUrl.value = URL.createObjectURL(file);
    emit("update:modelValue", file);
  }
};

const clearImage = () => {
  tempUrl.value = null;
  emit("update:modelValue", null);
  if (fileInput.value) {
    fileInput.value.value = ""; // Reset the actual input element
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
