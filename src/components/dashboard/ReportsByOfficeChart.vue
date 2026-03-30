<template>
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
</template>

<script setup>
import { computed } from "vue";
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

// Register necessary components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
});

// --- Computed: Format data for Chart.js ---
const formattedData = computed(() => ({
  labels: props.data.map((item) => item.name),
  datasets: [
    {
      label: "عدد الفحوصات",
      data: props.data.map((item) => item.count),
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
  width: 100% !important;
  height: 250px !important;
}
</style>
