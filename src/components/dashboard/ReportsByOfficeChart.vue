<template>
  <div class="card card-sm flex-fill">
    <div class="card-header">
      <h3 class="card-title">الفحوصات حسب المكتب</h3>
    </div>
    <div class="card-body">
      <LoadingIndicator :active="isLoading" :fullScreen="false" />

      <div class="chart-container">
        <div
          v-if="data.length"
          class="chart-container-outer"
          style="width: 100%; display: block"
        >
          <div
            class="chart-wrapper"
            style="position: relative; height: 250px; width: 100%; min-width: 100%"
          >
            <Bar :data="formattedData" :options="chartOptions" />
          </div>
        </div>

        <div
          v-else
          style="height: 250px"
          class="d-flex align-items-center justify-content-center"
        >
          <small class="text-muted">لا توجد بيانات للفحوصات</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import api from "@/services/api";
import { Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

// Register necessary components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const data = ref([]);
const isLoading = ref(false);

const fetchData = async () => {
  isLoading.value = true;

  try {
    const response = await api.get("/api/reports-by-office/");
    data.value = response?.data || [];
  } catch (error) {
    console.error("Error fetching reports by office:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchData);

// --- Computed: Format data for Chart.js ---
const formattedData = computed(() => ({
  labels: data.value.map((item) => item.name),
  datasets: [
    {
      label: "عدد الفحوصات",
      data: data.value.map((item) => item.count),
      backgroundColor: "#206bc4",
      borderRadius: 4,
      barPercentage: 0.55,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  // Safari fix: wait for the layout to settle before drawing
  resizeDelay: 50,
  animation: {
    duration: 800,
    easing: "easeInOutQuart",
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => `${context.raw} فحص`,
      },
    },
  },
  scales: {
    x: {
      display: true, // Explicitly enable to help WebKit calculate scales
    },
    y: {
      beginAtZero: true,
    },
  },
};
</script>

<style scoped>
/* Force the internal canvas to respect the wrapper's dimensions */
.chart-wrapper :deep(canvas) {
  max-width: 550px !important;
  height: 250px !important;
}
</style>
