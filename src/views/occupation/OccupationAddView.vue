<template>
  <SideBar />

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
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-12 col-lg-6">
                      <label class="form-label">البيانات الأساسية</label>
                      <fieldset class="form-fieldset col-12 mb-4">
                        <div class="row divide-y">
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
                    <button type="submit" class="btn btn-primary ms-auto">حفظ</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <FooterBar />
    </div>
  </div>
</template>

<script>
import { ref, onMounted, getCurrentInstance } from "vue";
import FooterBar from "@/components/FooterBar.vue";
import SideBar from "@/components/SideBar.vue";

export default {
  components: {
    FooterBar,
    SideBar,
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const axios = proxy.axios;

    const form = ref({
      id: "",
      name: "",
      name_en: "",
    });
    const msg = ref("");
    const form_errors = ref([]);

    const submitForm = async () => {
      let post_method = axios.post;
      let url = `/api/occupation/`;

      if (form.value.id) {
        post_method = axios.put;
        url = `/api/occupation/${form.value.id}/`;
      }

      try {
        await post_method(url, form.value);
        if (proxy.$store.getters.getHttpError) {
          let error_obj = proxy.$store.getters.getHttpError;
          msg.value = error_obj.message;
          if (error_obj.response.data) form_errors.value = error_obj.response.data;
        } else {
          proxy.$router.replace("/occupation/");
        }
      } catch (error) {
        console.error(error);
      }
    };

    const getData = async () => {
      if (form.value.id) {
        try {
          const response = await axios.get(`/api/occupation/${form.value.id}/`);
          if (response) form.value = response.data;
        } catch (error) {
          console.error(error);
        }
      }

      if (proxy.$store.getters.getHttpError) {
        msg.value = proxy.$store.getters.getHttpError.message;
      }
    };

    onMounted(() => {
      form.value.id = proxy.$route.params.id;
      getData();
    });

    return {
      form,
      msg,
      form_errors,
      submitForm,
      getData,
    };
  },
};
</script>
