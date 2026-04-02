<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <div class="page-pretitle"></div>
              <h2 v-if="form.id" class="page-title">تعديل مهنة</h2>
              <h2 v-else class="page-title">إضافة مهنة جديدة</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12">
              <form v-on:submit.prevent="submitForm" class="card card-md">
                <div v-if="form_errors" class="invalid-feedback">
                  {{ form_errors.non_field_errors }}
                </div>
                <div class="card-header">
                  <h4 class="card-title">بيانات المهنة</h4>
                  <span
                    v-if="isLoading"
                    class="spinner-border spinner-border-sm ms-auto"
                    role="status"
                    aria-hidden="true"
                  ></span>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 col-lg-6">
                      <label class="form-label">البيانات الأساسية</label>
                      <fieldset
                        :disabled="ui.isLoading"
                        class="form-fieldset col-12 mb-4"
                      >
                        <div class="row">
                          <div class="col-12 mb-3">
                            <label class="form-label">الاسم</label>
                            <input
                              autocomplete="off"
                              class="form-control"
                              :class="form_errors.name ? 'is-invalid' : ''"
                              v-model="form.name"
                              placeholder="اسم المهنة"
                            />
                            <div class="invalid-feedback">
                              {{ form_errors.name?.[0] }}
                            </div>
                          </div>
                          <div class="col-12 mb-3">
                            <label class="form-label text-end">English Name</label>
                            <input
                              autocomplete="off"
                              class="form-control text-end"
                              :class="form_errors.name_en ? 'is-invalid' : ''"
                              v-model="form.name_en"
                              placeholder="Occupation Name in English"
                            />
                            <div class="invalid-feedback text-end">
                              {{ form_errors.name_en?.[0] }}
                            </div>
                          </div>
                        </div>
                      </fieldset>
                    </div>
                  </div>
                </div>

                <div class="card-footer text-end">
                  <div class="d-flex order-reversed">
                    <a href="#" onclick="history.back()" class="btn">إلغاء</a>
                    <button
                      type="submit"
                      class="btn btn-primary ms-auto"
                      :disabled="ui.isLoading"
                    >
                      حفظ
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const router = useRouter();
const ui = useUiStore();
const isLoading = ref(false);

const form = ref({
  id: "",
  name: "",
  name_en: "",
});
const form_errors = ref([]);

// --- Actions ---
const submitForm = async () => {
  ui.setLoading(true);
  let post_method = api.post;
  let url = `/api/occupation/`;

  if (form.value.id) {
    post_method = api.put;
    url = `/api/occupation/${form.value.id}/`;
  }

  try {
    await post_method(url, form.value);
    ui.notify({
      message: form.value.id ? "تم تحديث المهنة" : "تمت اضافة مهنة جديدة",
      type: "success",
    });
    router.replace("/occupation/");
  } catch (error) {
    form_errors.value = error.response.data.fields;
  } finally {
    ui.setLoading(false);
  }
};

const getData = async () => {
  isLoading.value = true;
  if (form.value.id) {
    const response = await api.get(`/api/occupation/${form.value.id}/`);
    if (response) form.value = response.data;
  }
  isLoading.value = false;
};

// --- Lifecycle ---
onMounted(() => {
  form.value.id = route.params.id;
  getData();
});
</script>
