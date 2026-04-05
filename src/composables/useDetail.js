import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

// 1. Import your errors composable
import { useFormErrors } from '@/composables/useFormErrors';
import api from '@/services/api';
import { preparePayload } from '@/utils/utils';

export function useDetail(urlPrefix, initialDefaults = {}, options = {}) {
  const route = useRoute();

  // 2. Initialize error handling
  const {
    form_errors: errors, // Rename it to 'errors' to match your existing code
    setErrors,
    clearErrors,
  } = useFormErrors();

  const idKey = options.idKey || 'id';

  const form = ref({ ...initialDefaults });

  // Helper to reset form to defaults
  const resetForm = () => {
    form.value = {
      ...initialDefaults,
      ...route.params, // Capture any params passed in route
      [idKey]: editId.value || initialDefaults[idKey] || null,
    };
  };
  const editId = computed(() => (options.idKey ? route.params[options.idKey] : route.params.id));

  const initialForm = ref(null);
  const isLoading = ref(false);

  const getData = async () => {
    const currentId = editId.value;
    if (!currentId) {
      resetForm();
      isLoading.value = true;
      try {
        if (options.onLoadDefault) await options.onLoadDefault();
      } finally {
        isLoading.value = false;
        initialForm.value = JSON.parse(JSON.stringify(form.value));
      }
      return;
    }

    isLoading.value = true;
    try {
      const response = await api.get(`${urlPrefix}${currentId}/`);
      form.value = response.data;
      if (options.onSuccess) await options.onSuccess(response.data);
    } catch (err) {
      // 3. Optional: use setErrors even on GET if your API returns detail errors
      if (options.onError) options.onError(err);
    } finally {
      isLoading.value = false;
      initialForm.value = JSON.parse(JSON.stringify(form.value));
    }
  };

  const save = async () => {
    isLoading.value = true;

    // 4. Use the composable to clear previous errors
    clearErrors();

    const currentId = form.value[idKey];
    const isEdit = !!currentId;
    const method = isEdit ? 'put' : 'post'; // Use PUT as we discussed for consistency
    const url = isEdit ? `${urlPrefix}${currentId}/` : urlPrefix;

    const payload = preparePayload(form.value);

    try {
      const response = await api[method](url, payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (options.onSaveSuccess) await options.onSaveSuccess(response.data, isEdit);
      return { success: true, data: response.data };
    } catch (err) {
      // 5. Use the composable to set new errors
      setErrors(err);

      if (options.onSaveError) options.onSaveError(err);
      return { success: false, error: err };
    } finally {
      isLoading.value = false;
    }
  };
  watch(
    () => editId.value,
    () => {
      getData();
    }
  );
  onMounted(() => getData());

  const isFormChanged = computed(() => {
    if (!initialForm.value) return false;
    return JSON.stringify(form.value) !== JSON.stringify(initialForm.value);
  });

  // Return 'errors' (which is actually form_errors from the composable)
  return { form, initialForm, isFormChanged, isLoading, errors, getData, save };
}
