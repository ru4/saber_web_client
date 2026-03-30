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
              <div class="table-responsive scroll-x">
                <table class="table table-vcenter text-nowrap">
                  <thead>
                    <tr>
                      <th class="text-right">العنصر</th>
                      <th class="text-right">نوع العنصر</th>
                      <th class="text-right">الحالة</th>
                      <th class="text-right">بواسطة</th>
                      <th class="text-right">تاريخ التعديل</th>

                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <ModerationItem
                      v-for="moderation_object in moderation_objects"
                      :key="moderation_object.id"
                      :moderation_object="moderation_object"
                    />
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
import ModerationItem from "@/components/ui/ModerationItem.vue";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const moderation_objects = ref([]);
const pagination_data = ref(null);

// --- Actions ---
const getData = async () => {
  const contentType = route.params.content_type_id;
  const objectId = route.params.object_id;

  // Build the URL based on whether we are looking at a specific object or all logs
  let endpoint = "/api/moderations/";
  const queryParams = new URLSearchParams(route.query);

  if (contentType && objectId) {
    endpoint = "/api/moderations/for-content-object/";
    queryParams.append("content_type_id", contentType);
    queryParams.append("object_id", objectId);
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
