<template>
  <div>
    <!-- Flex wrapper to align preview and delete button side-by-side -->
    <div
      v-if="previewUrl"
      class="file-upload d-flex align-items-center position-relative gap-2 mb-2"
    >
      <a :href="previewUrl" target="_blank">
        <span class="avatar avatar-md" :style="{ backgroundImage: `url(${previewUrl})` }"></span>
      </a>

      <!-- Delete Button (Only visible if not currently uploading) -->

      <button type="button" class="btn-remove" @click="clearFile" title="حذف الملف">&times;</button>
    </div>

    <input
      ref="fileInput"
      type="file"
      class="form-control"
      :class="error ? 'is-invalid' : ''"
      @change="upload"
      accept="image/*"
      :disabled="uploading"
    />

    <div v-if="uploading" class="text-muted mt-1">
      <div class="spinner-border spinner-border-sm me-1"></div>
      جاري الرفع...
    </div>
    <div v-if="error" class="invalid-feedback">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

import api from '@/services/api';

const props = defineProps({
  fieldName: { type: String, required: true },
  modelValue: { type: String, default: '' },
});

// Add 'loadingChange' to your emitted events list
const emit = defineEmits(['update:modelValue', 'keyReady', 'loadingChange']);

const uploading = ref(false);
const error = ref('');
const previewUrl = ref(props.modelValue || '');
const fileInput = ref(null);

// Watch the uploading state and emit it dynamically whenever it shifts
watch(uploading, (newVal) => {
  emit('loadingChange', newVal);
});

watch(
  () => props.modelValue,
  (val) => {
    previewUrl.value = val || '';
  }
);

const upload = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  previewUrl.value = URL.createObjectURL(file);
  uploading.value = true;
  error.value = '';

  const formData = new FormData();
  formData.append('file', file);
  formData.append('field_name', props.fieldName);

  try {
    const response = await api.post('/api/temp-upload/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    emit('keyReady', { field: props.fieldName, key: response.data.key });
  } catch (e) {
    error.value = e.response?.data?.detail || 'فشل الرفع';
    previewUrl.value = props.modelValue || '';
    if (fileInput.value) fileInput.value.value = '';
  } finally {
    uploading.value = false;
  }
};

const clearFile = () => {
  previewUrl.value = '';
  error.value = '';
  if (fileInput.value) fileInput.value.value = '';
  emit('update:modelValue', '');
  emit('keyReady', { field: props.fieldName, key: null });
};
</script>

<style scoped>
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
