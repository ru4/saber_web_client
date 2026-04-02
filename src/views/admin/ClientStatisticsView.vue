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
                <div class="row g-3 align-items-end">
                  <div class="col-md-3">
                    <label class="form-label text-muted small font-weight-bold"
                      >المكتب</label
                    >

                    <v-select
                      dir="rtl"
                      class="v-select-bootstrap"
                      v-model="selected_office"
                      :options="offices"
                      :filterable="false"
                      :searchable="true"
                      label="name"
                      placeholder="ابحث عن المكتب..."
                      @search="searchOffices"
                      ><template #no-options="{ search, searching }">
                        <div v-if="searching" class="p-2">
                          جاري البحث عن "{{ search }}"...
                        </div>
                        <div v-else class="p-2">ابدأ الكتابة للبحث...</div>
                      </template>
                    </v-select>
                  </div>

                  <div class="col-md-3">
                    <label class="form-label text-muted small font-weight-bold"
                      >المندوب</label
                    >
                    <v-select
                      dir="rtl"
                      class="v-select-bootstrap"
                      v-model="selected_agent"
                      :filterable="false"
                      :options="agents"
                      :searchable="true"
                      label="name"
                      placeholder="ابحث عن مندوب..."
                      @search="searchAgents"
                      ><template #no-options="{ search, searching }">
                        <div v-if="searching" class="p-2">
                          جاري البحث عن "{{ search }}"...
                        </div>
                        <div v-else class="p-2">ابدأ الكتابة للبحث...</div>
                      </template>
                    </v-select>
                  </div>

                  <div class="col-md-2">
                    <label class="form-label text-muted small font-weight-bold"
                      >من تاريخ</label
                    >
                    <input
                      v-model="date_from"
                      type="datetime-local"
                      class="form-control"
                    />
                  </div>

                  <div class="col-md-2">
                    <label class="form-label text-muted small font-weight-bold"
                      >إلى تاريخ</label
                    >
                    <input v-model="date_to" type="datetime-local" class="form-control" />
                  </div>

                  <div class="col-md-2">
                    <button
                      type="button"
                      @click="onfilterClick()"
                      class="btn btn-primary w-100"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler-filter me-2"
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
                <table class="table table-vcenter card-table table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1">#</th>
                      <th>اسم العميل</th>
                      <th>رقم الجواز</th>
                      <th>تاريخ الانشاء</th>
                    </tr>
                  </thead>
                  <tbody>
                    <LoadingIndicator :active="isLoading" />

                    <tr v-for="(client, index) in clients" :key="client.id">
                      <td class="text-muted">
                        {{ client.index || index + 1 }}
                      </td>
                      <td>
                        <div class="font-weight-medium text-dark">{{ client.name }}</div>
                      </td>
                      <td>
                        <code class="text-muted">
                          {{ client.passport_no }}
                        </code>
                      </td>
                      <td class="text-muted small">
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
    </div>
  </div>
</template>
<style scoped>
.log-verb {
  white-space: normal;
}
/* Custom styling to make v-select look like a Bootstrap form-control */
:deep(.vs__dropdown-toggle) {
  padding: 0 0 4px 0; /* Adjust padding to match bootstrap height */
  border: 1px solid #dadcde; /* Standard Bootstrap/Tabler border color */
  border-radius: 4px;
  background: #ffffff;
  min-height: 36px; /* Matches standard Bootstrap input height */
}

/* Fix the search input alignment */
:deep(.vs__search) {
  margin: 6px 0 0 0;
  color: inherit;
}

/* Align the text to the right for Arabic (RTL) */
:deep(.vs__selected) {
  margin: 6px 4px 0;
  padding: 0;
  color: #1d273b; /* Tabler text color */
}

/* Match the focus state blue glow */
:deep(.vs--open .vs__dropdown-toggle) {
  border-color: #90b1e1;
  outline: 0;
  box-shadow: 0 0 0 0.25rem rgba(32, 107, 196, 0.25);
}

/* Remove the default v-select border when open to prevent "double borders" */
:deep(.vs__dropdown-menu) {
  border: 1px solid #dadcde;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

:deep(.vs__actions) {
  padding: 0 8px 0 3px;
}

:deep(.vs__deselect) {
  margin-left: 5px;
}

/* 1. Add padding to the selected item (the text that stays in the box) */
:deep(.vs__selected) {
  margin: 4px 8px 0 0 !important; /* 8px padding on the right */
  padding: 0;
  text-align: right;
  width: 100%;
}

/* 2. Add padding to the search input / placeholder text */
:deep(.vs__search) {
  margin: 4px 8px 0 0 !important; /* Matches the selected text padding */
  text-align: right;
}

/* 3. Ensure the dropdown toggle (the main box) doesn't have conflicting padding */
:deep(.vs__dropdown-toggle) {
  padding: 0 4px 4px 4px; /* Internal spacing for the box */
  direction: rtl; /* Forces the browser to handle RTL layout for the icons */
}

/* 4. Fix the clear (X) and arrow buttons for RTL */
:deep(.vs__actions) {
  padding: 0 4px 0 8px; /* Moves the icons slightly away from the left edge */
}
</style>
<script setup>
import { ref, watch, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";

import PaginationBar from "@/components/ui/PaginationBar.vue";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

import { formate_datetime, debounce } from "@/utils/utils.js";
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
const isLoading = ref(false);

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
  isLoading.value = true;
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
  } finally {
    isLoading.value = false;
  }
};

const searchOffices = debounce(async (officeSearchQuery) => {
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
}, 300);

const searchAgents = debounce(async (agentSearchQuery) => {
  if (agentSearchQuery.length > 2) {
    try {
      const response = await api.get("/api/agent/active/", {
        params: { search: agentSearchQuery },
      });
      agents.value = response.data.results;
    } catch (error) {
      console.error("Error fetching agents:", error);
    }
  } else {
    agents.value = [];
  }
}, 300);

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
