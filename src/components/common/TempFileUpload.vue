<template>
  <div>
    <!-- Flex wrapper to align preview and delete button side-by-side -->
    <div
      v-if="previewUrl"
      class="file-upload d-flex align-items-center position-relative gap-2 mb-2"
    >
      <a :href="previewUrl" target="_blank" class="text-decoration-none">
        <!-- Render an icon for PDFs/Docs, otherwise show the image background -->
        <span
          v-if="isDocumentFile(previewUrl)"
          class="avatar avatar-md bg-light d-flex align-items-center justify-content-center border"
          title="عرض المستند"
        >
          📄
        </span>
        <span
          v-else
          class="avatar avatar-md"
          :style="{ backgroundImage: `url(${previewUrl})` }"
        ></span>
      </a>

      <!-- Delete Button -->
      <button type="button" class="btn-remove" @click="clearFile" title="حذف الملف">&times;</button>
    </div>

    <input
      ref="fileInput"
      type="file"
      class="form-control"
      :class="error ? 'is-invalid' : ''"
      @change="upload"
      :accept="acceptedTypes"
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
import { computed, ref, watch } from 'vue';

import api from '@/services/api';

const props = defineProps({
  fieldName: { type: String, required: true },
  modelValue: { type: String, default: '' },
  isDoc: { type: Boolean, default: false },
});

const emit = defineEmits(['update:modelValue', 'keyReady', 'loadingChange']);

const uploading = ref(false);
const error = ref('');
const previewUrl = ref(props.modelValue || '');
const fileInput = ref(null);

// NEW: Track the currently uploaded raw file type to fix creation-mode previews
const currentFileType = ref('');

const acceptedTypes = computed(() => {
  if (props.isDoc) {
    return 'image/*,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  }
  return 'image/*';
});

// --- Updated Helper Utility ---
const isDocumentFile = (url) => {
  if (!url) return false;

  // 1. If we have a live file type captured in memory (Creation Mode), check its MIME type
  if (currentFileType.value) {
    return (
      currentFileType.value.includes('pdf') ||
      currentFileType.value.includes('msword') ||
      currentFileType.value.includes('officedocument')
    );
  }

  // 2. Fallback for Edit Mode: Check standard url extensions
  const cleanUrl = url.toLowerCase().split('?')[0];
  return cleanUrl.endsWith('.pdf') || cleanUrl.endsWith('.doc') || cleanUrl.endsWith('.docx');
};

watch(uploading, (newVal) => {
  emit('loadingChange', newVal);
});

watch(
  () => props.modelValue,
  (val) => {
    previewUrl.value = val || '';
    // Reset file type if the parent clears the model value
    if (!val) currentFileType.value = '';
  }
);

const upload = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  // Track the raw file type (e.g., "application/pdf") so our preview logic identifies it instantly
  currentFileType.value = file.type;

  // Local object URL for previews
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
    currentFileType.value = '';
    if (fileInput.value) fileInput.value.value = '';
  } finally {
    uploading.value = false;
  }
};

const clearFile = () => {
  previewUrl.value = '';
  currentFileType.value = '';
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
