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
              <h2 class="page-title">سجل حركة المستخدمين</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <div class="card-body border-bottom py-3">
                <div class="row g-2 align-items-end">
                  <div class="col-md-3">
                    <label class="form-label text-muted">نوع السجل</label>
                    <select v-model="log_type" class="form-select">
                      <option value="">- جميع السجلات -</option>
                      <option value="logged">عمليات الدخول والخروج</option>
                      <option value="test">عمليات الفحوصات</option>
                      <option value="searched">عمليات البحث للمستخدمين</option>
                      <option value="client">عمليات العملاء</option>
                      <option value="report">عمليات التقارير</option>
                      <option value="report was viewed">
                        التحقق الخارجي من التقارير
                      </option>
                    </select>
                  </div>

                  <div class="col-md-2">
                    <label class="form-label text-muted">المستخدم</label>
                    <select v-model="actor" class="form-select">
                      <option value="">- الجميع -</option>
                      <option v-for="user in users" :key="user.id" :value="user.id">
                        {{ user.username }}
                      </option>
                    </select>
                  </div>

                  <div class="col-md-2">
                    <label class="form-label text-muted">من تاريخ</label>
                    <input
                      v-model="date_from"
                      type="datetime-local"
                      class="form-control"
                    />
                  </div>
                  <div class="col-md-2">
                    <label class="form-label text-muted">إلى تاريخ</label>
                    <input v-model="date_to" type="datetime-local" class="form-control" />
                  </div>

                  <div class="col-md-auto">
                    <button @click="onfilterClick()" class="btn btn-primary w-100">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler-filter"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                        fill="none"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path
                          d="M5.5 5h13a1 1 0 0 1 .5 1.5l-5 5.5l0 7l-4 -3l0 -4l-5 -5.5a1 1 0 0 1 .5 -1.5"
                        ></path>
                      </svg>
                      ترشيح
                    </button>
                  </div>
                </div>
              </div>
              <div class="table-responsive">
                <table class="table table-vcenter card-table table-striped">
                  <thead>
                    <tr>
                      <th>المستخدم</th>
                      <th>العملية</th>
                      <th>العنصر المستهدف</th>
                      <th>التفاصيل التقنية</th>
                      <th class="w-1">الوقت</th>
                    </tr>
                  </thead>
                  <tbody>
                    <LoadingIndicator :active="isLoading" />

                    <tr v-for="log in logs" :key="log.id">
                      <td>
                        <div class="d-flex align-items-center">
                          <span class="avatar avatar-sm me-2">{{
                            log.actor.charAt(0)
                          }}</span>
                          <div class="flex-fill">
                            <div class="font-weight-medium">{{ log.actor }}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="">{{ log.verb }}</div>
                        <div class="text-muted small">{{ log.action_object || "" }}</div>
                      </td>
                      <td>
                        <a
                          v-if="log.target_url"
                          href="#"
                          @click.prevent="$router.push(log.target_url)"
                          class="text-reset"
                          ><span class="badge badge-outline text-muted badge-sm">
                            {{ log.target }}</span
                          >
                        </a>
                      </td>
                      <td>
                        <div
                          class="text-truncate"
                          style="max-width: 200px"
                          :title="log.data?.useragent"
                        >
                          <code class="text-primary">{{ log.data?.userip }}</code>
                          <div class="text-muted small text-truncate">
                            {{ log.data?.useragent }}
                          </div>
                        </div>
                      </td>
                      <td class="text-nowrap">
                        <div class="small text-muted">
                          {{ formate_datetime(log.timestamp) }}
                        </div>
                        <div class="small text-azure">{{ log.timesince }}</div>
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
    </div>
  </div>
</template>
<style>
.log-verb {
  white-space: normal;
}
</style>
<script setup>
import { ref, watch, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";

import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";
import { formate_datetime } from "@/utils/utils.js";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const router = useRouter();
const logs = ref([]);
const users = ref([]);
const actor = ref("");
const log_type = ref("");
const date_from = ref(formate_datetime(new Date(Date.now() - 24 * 60 * 60 * 1000)));
const date_to = ref(formate_datetime(new Date()));
const dataUrl = "/api/activity/";
const pagination_data = ref(null);
const isLoading = ref(false);

// --- Actions ---
const onfilterClick = () => {
  // Build a clean query object
  const query = {
    actor: actor.value || undefined,
    search: log_type.value || undefined,
    fromDate: date_from.value || undefined,
    toDate: date_to.value || undefined,
  };

  // This updates the URL. The WATCH above will then call getData()
  router.push({ query });
};

const getData = async (queryString) => {
  // Ensure we have a leading '?' if it's not empty
  isLoading.value = true;
  const cleanArgs =
    queryString && !queryString.startsWith("?") ? `?${queryString}` : queryString;

  try {
    const response = await api.get(dataUrl + cleanArgs);
    if (response && response.data) {
      logs.value = response.data.results;
      pagination_data.value = response.data;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Failed to load activity logs", error);
  } finally {
    isLoading.value = false;
  }
};

const getUsers = async () => {
  const response = await api.get("/api/user/");
  if (response) {
    users.value = response.data.results;
  }
};

// --- Lifecycle ---
watch(
  () => route.query,
  async (newQuery) => {
    // 1. Fetch data
    const params = new URLSearchParams(newQuery).toString();
    await getData(params ? `?${params}` : "");
    await getUsers(); // if this doesn't depend on query, see note below

    // 2. Sync UI state from query
    actor.value = newQuery.actor || "";
    log_type.value = newQuery.search || "";

    if (newQuery.fromDate) {
      date_from.value = formate_datetime(newQuery.fromDate);
    }
    if (newQuery.toDate) {
      date_to.value = formate_datetime(newQuery.toDate);
    }
  },
  { deep: true, immediate: true }
);
</script>
