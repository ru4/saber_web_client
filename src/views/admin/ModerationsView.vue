<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <!-- Page title -->
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <!-- Page pre-title -->
              <div class="page-pretitle"></div>
              <h2 class="page-title">إدارة عمليات التعديل</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <div class="card-body border-bottom py-3">
                <div class="d-flex"></div>
              </div>
              <div class="table-responsive">
                <table class="table card-table table-vcenter table-striped-column">
                  <thead>
                    <tr>
                      <th>العنصر المعدل</th>
                      <th>نوع النموذج</th>
                      <th>الحالة</th>
                      <th>بواسطة</th>
                      <th>تاريخ الطلب</th>
                      <th class="w-1">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <LoadingIndicator :active="isLoading" />

                    <ModerationItem
                      v-for="moderation_object in moderation_objects"
                      :key="moderation_object.id"
                      :moderation_object="moderation_object"
                    />
                    <tr v-if="!moderation_objects.length">
                      <td colspan="5" class="py-5">
                        <div
                          class="empty d-flex flex-column align-items-center justify-content-center text-center"
                        >
                          <div class="empty-icon mb-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-lg text-muted-light"
                              width="48"
                              height="48"
                              viewBox="0 0 24 24"
                              stroke-width="1.5"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <circle cx="12" cy="12" r="9" />
                              <path d="M9 12l2 2l4 -4" />
                            </svg>
                          </div>
                          <template v-if="objectId">
                            <p class="empty-title h4 fw-bold mb-1 text-dark">
                              لا توجد اي تعديلات
                            </p>
                            <p class="empty-subtitle text-muted small">
                              هذا العنصر لم يتعرض لأي تعديلات حتى الآن.
                            </p>
                          </template>
                          <template v-else>
                            <p class="empty-title h4 fw-bold mb-1 text-dark">
                              لا توجد طلبات معلقة
                            </p>
                            <p class="empty-subtitle text-muted small">
                              لقد قمت بإنجاز جميع المهام المطلوبة حالياً.
                            </p>
                          </template>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <!-- pagination -->
              <PaginationBar :pagination_data="pagination_data" />
            </div>
          </div>
        </div>
      </div>

      <!-- footer -->
    </div>
  </div>
</template>
<script setup>
import { ref, watch, nextTick } from "vue";
import { useRoute } from "vue-router";

import PaginationBar from "@/components/ui/PaginationBar.vue";
import ModerationItem from "@/components/moderation/ModerationItem.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const moderation_objects = ref([]);
const pagination_data = ref(null);
const contentType = ref(null);
const objectId = ref(null);
const isLoading = ref(false);

// --- Actions ---
const getData = async () => {
  isLoading.value = true;
  contentType.value = route.params.content_type_id;
  objectId.value = route.params.object_id;

  // Build the URL based on whether we are looking at a specific object or all logs
  let endpoint = "/api/moderations/pending_moderations/";
  const queryParams = new URLSearchParams(route.query);

  if (contentType.value && objectId.value) {
    endpoint = "/api/moderations/for-content-object/";
    queryParams.append("content_type_id", contentType.value);
    queryParams.append("object_id", objectId.value);
  }

  const finalUrl = `${endpoint}?${queryParams.toString()}`;

  try {
    const response = await api.get(finalUrl);
    if (response && response.data) {
      moderation_objects.value = response.data.results;
      pagination_data.value = response.data;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Moderation fetch error:", error);
  } finally {
    isLoading.value = false;
  }
};

// --- The Watcher ---
watch(
  () => [route.params, route.query],
  () => {
    getData();
  },
  { deep: true, immediate: true } // immediate: true ensures it runs on initial load
);
</script>
