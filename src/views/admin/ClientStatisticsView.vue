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
              <h2 class="page-title">احصائيات العملاء</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <div class="card-body border-bottom py-3">
                <div>
                  <div class="text-muted">
                    المكتب
                    <div class="col-12 col-lg-2 mx-2 mb-2 d-inline-block">
                      <v-select
                        v-model="selected_office"
                        :options="offices"
                        :searchable="true"
                        label="name"
                        placeholder="ابحث عن المكتب"
                        @search="searchOffices"
                      />
                    </div>
                    المندوب
                    <div class="col-12 col-lg-2 mx-2 mb-2 d-inline-block">
                      <v-select
                        v-model="selected_agent"
                        :options="agents"
                        :searchable="true"
                        label="name"
                        placeholder="ابحث عن  مندوب"
                        @search="searchAgents"
                      />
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
                      <th class="text-right">#</th>

                      <th class="text-right">العميل</th>
                      <th class="text-right">رقم الجواز</th>
                      <th class="text-right">تاريخ الانشاء</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="client in clients" :key="client.id">
                      <td class="text-right">
                        {{ client.index }}
                      </td>
                      <td class="text-right">
                        {{ client.name }}
                      </td>
                      <td class="text-right log-verb">{{ client.passport_no }} <br /></td>
                      <td class="text-right">
                        {{ formate_datetime(client.created) }}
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
import vSelect from "vue3-select";
import "vue3-select/dist/vue3-select.css";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const router = useRouter();
const selected_office = ref("");
const selected_agent = ref("");

const offices = ref([]);
const agents = ref([]);
const date_from = ref(formate_datetime(new Date(Date.now() - 24 * 60 * 60 * 1000)));
const date_to = ref(formate_datetime(new Date()));
const dataUrl = "/api/client-by/";
const pagination_data = ref(null);
const clients = ref([]);

// --- Actions ---

const onfilterClick = () => {
  const query = {
    office: selected_office.value?.id || undefined,
    office_name: selected_office.value?.name || undefined,
    agent: selected_agent.value?.id || undefined,
    agent_name: selected_agent.value?.name || undefined,
    fromDate: date_from.value || undefined,
    toDate: date_to.value || undefined,
  };

  // router.push automatically handles the URL construction
  router.push({ query });
};

const getData = async (queryString) => {
  // Ensure we don't double up the "?"
  const finalUrl = queryString.startsWith("?") ? queryString : `?${queryString}`;
  try {
    const response = await api.get(dataUrl + finalUrl);
    if (response) {
      clients.value = response.data.results;
      pagination_data.value = response.data;
    }
    await nextTick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error("Fetch error:", error);
  }
};

const searchOffices = async (officeSearchQuery) => {
  if (officeSearchQuery.length > 2) {
    try {
      const response = await api.get("/api/office/active/", {
        params: { search: officeSearchQuery },
      });
      offices.value = response.data.results;
    } catch (error) {
      console.error("Error fetching offices:", error);
    }
  } else {
    offices.value = [];
  }
};

const searchAgents = async (agentSearchQuery) => {
  if (agentSearchQuery.length > 2) {
    const response = await api.get("/api/agent/active/", {
      params: { search: agentSearchQuery },
    });
    agents.value = response.data.results;
  } else {
    agents.value = [];
  }
};

// --- Lifecycle ---
watch(
  () => route.query,
  async (newQuery) => {
    // 1. Fetch data
    const params = new URLSearchParams(newQuery).toString();
    await getData(params ? `?${params}` : "");

    // 2. Sync UI state from query
    if (newQuery.office) {
      selected_office.value = {
        name: newQuery.office_name,
        id: newQuery.office,
      };
    }

    if (newQuery.agent) {
      selected_agent.value = {
        name: newQuery.agent_name,
        id: newQuery.agent,
      };
    }

    if (newQuery.fromDate) {
      date_from.value = formate_datetime(newQuery.fromDate);
    }

    if (newQuery.toDate) {
      date_to.value = formate_datetime(newQuery.toDate);
    }
  },
  { deep: true, immediate: true } // fires on mount with current query
);
</script>
