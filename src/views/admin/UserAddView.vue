<template>
    <SideBar />

    <div class="page">
        <div class="page-wrapper">
            <div class="container-xl">
                <!-- Page title -->
                <div class="page-header d-print-none">
                    <div class="row align-items-center">
                        <div class="col">
                            <!-- Page pre-title -->
                            <div class="page-pretitle">
                            </div>
                            <h2 v-if="form.id" class="page-title">
                                تعديل مستخدم
                            </h2>
                            <h2 v-else class="page-title">
                                إضافة مستخدم جديد
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
            <div class="page-body">
                <div class="container-xl">
                    <div class="row row-cards">
                        <div class="col-12 col-lg-6">
                            <form v-on:submit.prevent="submitForm" class="card card-md">
                                <div v-if="form_errors" class="invalid-feedback">{{ form_errors.non_field_errors }}
                                </div>
                                <div class="card-header">
                                    <h4 class="card-title">بيانات المستخدم</h4>
                                </div>
                                <div class="card-body">
                                    <div class="row">

                                        <div class="col-12">
                                            <fieldset>
                                                <div class="row">
                                                    <div class="col-12 mb-3">
                                                        <label class="form-label">اسم المستخدم</label>
                                                        <input class="form-control"
                                                            :class="form_errors.username ? 'is-invalid' : ''"
                                                            v-model="form.username" />
                                                        <div class="invalid-feedback">{{ form_errors.username?.[0] }}
                                                        </div>
                                                    </div>
                                                    <div class="col-12 mb-3">
                                                        <label class="form-label">كلمة المرور</label>

                                                        <input class="form-control"
                                                            :class="form_errors.password ? 'is-invalid' : ''"
                                                            v-model="form.password" />
                                                        <div class="invalid-feedback">{{ form_errors.password?.[0] }}
                                                        </div>
                                                        <small class="form-hint">
                                                            يستحسن استخدام كلمة مرور معقدة وصعبة التخمين.
                                                        </small>
                                                        <label class="form-label"> تأكيد كلمة المرور</label>

                                                        <input class="form-control"
                                                            :class="form_errors.password2 ? 'is-invalid' : ''"
                                                            v-model="form.password2" />
                                                        <div class="invalid-feedback">{{ form_errors.password2?.[0] }}
                                                        </div>
                                                        <hr />
                                                    </div>



                                                    <div class="col-4 mb-3">
                                                        <label class="form-label">الاسم الأول</label>
                                                        <input class="form-control"
                                                            :class="form_errors.first_name ? 'is-invalid' : ''"
                                                            v-model="form.first_name" />
                                                        <div class="invalid-feedback">{{ form_errors.first_name?.[0] }}
                                                        </div>
                                                    </div>
                                                    <div class="col-4 mb-3">
                                                        <label class="form-label">الاسم الأخير</label>
                                                        <input class="form-control"
                                                            :class="form_errors.last_name ? 'is-invalid' : ''"
                                                            v-model="form.last_name" />
                                                        <div class="invalid-feedback">{{ form_errors.last_name?.[0] }}
                                                        </div>
                                                    </div>
                                                    <div class="col-4 col-lg-4 mb-3">
                                                        <label class="form-label"> الدور</label>
                                                        <select class="form-control"
                                                            :class="form_errors.role ? 'is-invalid' : ''"
                                                            v-model="form.role">
                                                            <option value="3" selected>RECEPTIONIST</option>
                                                            <option value="4">LAB</option>
                                                            <option value="5">DOCTOR</option>
                                                            <option value="1">ADMIN</option>

                                                        </select>
                                                        <div class="invalid-feedback">{{ form_errors.role?.[0]
                                                            }}</div>
                                                    </div>

                                                    <div class="col-12 mb-3">
                                                        <label class="form-label">رقم الهاتف</label>
                                                        <input class="form-control"
                                                            :class="form_errors.mobile ? 'is-invalid' : ''"
                                                            v-model="form.mobile" />
                                                        <div class="invalid-feedback">{{ form_errors.mobile?.[0] }}
                                                        </div>
                                                    </div>
                                                    <div class="col-12 mb-3">
                                                        <label class="form-label">الايميل</label>
                                                        <input class="form-control"
                                                            :class="form_errors.email ? 'is-invalid' : ''"
                                                            v-model="form.email" />
                                                        <div class="invalid-feedback">{{ form_errors.email?.[0] }}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="col-12 col-lg-6 mb-3">
                                                    <label class="form-label"> نشط؟</label>
                                                    <input type="checkbox" v-model="form.is_active" checked>
                                                    <div class="invalid-feedback">{{ form_errors.is_active?.[0]
                                                        }}</div>
                                                </div>
                                            </fieldset>

                                        </div>

                                    </div>


                                </div>

                                <div class="card-footer text-end">
                                    <div class="d-flex order-reversed">
                                        <a href="#" onclick="history.back()" class="btn">إلغاء</a>
                                        <button :disabled="!isFormChanged" type="submit"
                                            class="btn btn-primary ms-auto">حفظ</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
            <FooterBar />
            <!-- footer -->
        </div>
    </div>
</template>

<script>
import { ref, computed, onMounted, getCurrentInstance } from 'vue';
import FooterBar from '@/components/FooterBar.vue';
import SideBar from '@/components/SideBar.vue';

export default {
    components: {
        FooterBar,
        SideBar
    },
    setup() {
        const { proxy } = getCurrentInstance(); // Accessing proxy to get axios, store, and router

        // Reactive state
        const form = ref({
            id: '',
            username: '',
            last_name: '',
            first_name: '',
            role: 2,
            mobile: '',
            password: '',
            password2: '',
            email: '',
            is_active: true,
            moderation_status: ''
        });

        const msg = ref('');
        const form_errors = ref([]);
        const initialForm = ref(null);

        // Computed properties
        const isFormChanged = computed(() => {
            return JSON.stringify(form.value) !== JSON.stringify(initialForm.value);
        });

        // Methods
        const submitForm = async () => {
            let post_method = proxy.axios.post;
            let url = `/api/user/`;

            if (form.value.id) {
                post_method = proxy.axios.patch;
                url = `/api/user/${form.value.id}/`;
            }

            try {
                await post_method(url, form.value);
                const error_obj = proxy.$store.getters.getHttpError;

                if (error_obj) {
                    msg.value = error_obj.message;
                    if (error_obj.response?.data) form_errors.value = error_obj.response.data;
                } else {
                    proxy.$router.replace('/admin/users/');
                }
            } catch (error) {
                console.error(error);
            }
        };

        const getData = async () => {
            if (form.value.id) {
                const response = await proxy.axios.get(`/api/user/${form.value.id}/`);
                if (response) form.value = response.data;
            }

            const httpError = proxy.$store.getters.getHttpError;
            if (httpError) msg.value = httpError.message;
        };

        // Lifecycle hook equivalent to 'created'
        onMounted(async () => {
            form.value.id = proxy.$route.params.id;
            await getData();
            initialForm.value = JSON.parse(JSON.stringify(form.value)); // Deep copy
        });

        // Return all the reactive state, methods, and computed properties
        return {
            form,
            msg,
            form_errors,
            initialForm,
            isFormChanged,
            submitForm,
            getData
        };
    }
}
</script>
