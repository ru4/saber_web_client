// composables/useFormErrors.js
import { ref } from 'vue';

export function useFormErrors() {
  const form_errors = ref({});

  const setErrors = (error) => {
    // This check handles both direct data and the nested .fields key
    const data = error.response?.data;
    if (data) {
      form_errors.value = data.fields || data;
    }
  };

  const clearErrors = () => {
    form_errors.value = {};
  };

  return { form_errors, setErrors, clearErrors };
}
