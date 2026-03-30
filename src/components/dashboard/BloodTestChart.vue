<template>
  <div v-if="hasData" class="chart-container-outer" style="width: 100%; display: block">
    <div
      class="chart-wrapper"
      style="
        position: relative;
        height: 250px;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
      "
    >
      <Bar :data="formattedData" :options="chartOptions" />
    </div>
  </div>

  <div
    v-else
    style="height: 250px"
    class="d-flex align-items-center justify-content-center"
  >
    <small class="text-muted">لا توجد بيانات للعرض</small>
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

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const props = defineProps({
  data: { type: Object, default: () => ({}) },
});

const LABELS = ["H.I.V", "H.B.S.Ag", "H.C.V", "V.D.R.L", "M.P.S"];
const KEYS = ["hiv", "hbsag", "hcv", "vdrl", "mps"];

const hasData = computed(() => Object.keys(props.data).length > 0);

const formattedData = computed(() => ({
  labels: LABELS,
  datasets: [
    {
      label: "حالات إيجابية",
      data: KEYS.map((k) => props.data[k] || 0),
      backgroundColor: "#d63939",
      borderRadius: 4,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  // Safari fix: wait for the container to calculate size
  resizeDelay: 50,
  plugins: {
    legend: { display: false },
    datalabels: {
      anchor: "end",
      align: "top",
      formatter: (val) => (val > 0 ? val : ""),
      font: { weight: "bold" },
    },
    tooltip: {
      callbacks: {
        label: (context) => `${context.raw} حالة`,
      },
    },
  },
  scales: {
    x: {
      ticks: { font: { size: 10 } },
      display: true, // Force display to help Safari calculate width
    },
    y: {
      beginAtZero: true,
      ticks: { stepSize: 1 },
    },
  },
};
</script>

<style scoped>
/* Deep selector to force the internal canvas to respect the wrapper */
.chart-wrapper :deep(canvas) {
  width: 100% !important;
  height: 250px !important;
}
</style>
