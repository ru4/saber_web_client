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
              <!-- <div class="card-header"> -->
              <!-- <h3 class="card-title">العملاء</h3> -->
              <!-- </div> -->
              <div class="card-body border-bottom py-3">
                <div>
                  <div class="text-muted">
                    السجل
                    <div class="col-12 col-lg-2 mx-2 mb-2 d-inline-block">
                      <select v-model="log_type" name="filter-user" class="form-select">
                        <option value="" selected="">- جميع السجلات -</option>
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
                    المستخدم
                    <div class="col-12 col-lg-2 mx-2 mb-2 d-inline-block">
                      <select v-model="actor" name="filter-user" class="form-select">
                        <option value="" selected="">- جميع المستخدمين -</option>
                        <option v-for="user in users" :key="user.id" :value="user.id">
                          {{ user.username }}
                        </option>
                      </select>
                    </div>
                    من
                    <div class="col-12 col-lg-2 mx-2 d-inline-block">
                      <input
                        autocomplete="off"
                        v-model="date_from"
                        type="datetime-local"
                        class="form-control"
                        placeholder="من"
                        max="9999-12-31"
                      />
                    </div>
                    إلى
                    <div class="col-12 col-lg-2 mx-2 d-inline-block">
                      <input
                        autocomplete="off"
                        v-model="date_to"
                        type="datetime-local"
                        class="form-control"
                        placeholder="إلى"
                        max="9999-12-31"
                      />
                    </div>
                    <button
                      type="button"
                      @click="onfilterClick()"
                      class="btn btn-primary"
                    >
                      ترشيح
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style="margin: 0 0.5rem 0 -0.25rem"
                        class="icon icon-tabler icon-tabler-filter"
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
                    </button>
                  </div>
                </div>
              </div>
              <div class="table-responsive">
                <table class="table table-vcenter text-nowrap table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="text-right">المستخدم</th>
                      <th class="text-right">الوصف</th>
                      <th class="text-right">العنصر</th>
                      <th>الوقت</th>
                      <th>IP</th>
                      <th>User Agent</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="log in logs" :key="log.id">
                      <td class="text-right">
                        {{ log.actor }}
                      </td>
                      <td class="text-right log-verb">
                        {{ log.verb }} <br />
                        <template v-if="log.action_object">
                          {{ log.action_object }} <br />
                        </template>
                        - {{ log.timesince }}
                      </td>
                      <td class="text-right">
                        <a href="#" @click.prevent="$router.push(log.target_url)">
                          {{ log.target }}
                        </a>
                      </td>
                      <td class="text-right">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          class="icon icon-tabler icon-tabler-calendar-event text-muted"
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
                          <rect x="4" y="5" width="16" height="16" rx="2"></rect>
                          <line x1="16" y1="3" x2="16" y2="7"></line>
                          <line x1="8" y1="3" x2="8" y2="7"></line>
                          <line x1="4" y1="11" x2="20" y2="11"></line>
                          <rect x="8" y="15" width="2" height="2"></rect>
                        </svg>
                        {{ formate_datetime(log.timestamp) }}
                      </td>
                      <td class="text-right">
                        {{ log.data?.userip }}
                      </td>
                      <td class="text-right">
                        {{ log.data?.useragent }}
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
<style>
.log-verb {
  white-space: normal;
}
</style>
<script setup>
import { ref, watch, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";

import PaginationBar from "@/components/ui/PaginationBar.vue";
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
