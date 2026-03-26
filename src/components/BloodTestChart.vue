<template>
  <apexchart
    v-if="hasData"
    height="250"
    type="bar"
    :options="chartOptions"
    :series="series"
  ></apexchart>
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
// No need to import from window; just import the component
import VueApexCharts from "vue3-apexcharts";

const props = defineProps({
  data: { type: Object, default: () => ({}) },
});

// --- Constants ---
const LABELS = ["H.I.V", "H.B.S.Ag", "H.C.V", "V.D.R.L", "M.P.S"];
const KEYS = ["hiv", "hbsag", "hcv", "vdrl", "mps"];

// --- Computed ---
const hasData = computed(() => Object.keys(props.data).length > 0);

// Map the data to values for the series
const series = computed(() => [
  {
    name: "حالات إيجابية",
    data: KEYS.map((k) => props.data[k] || 0),
  },
]);

// Configuration options
const chartOptions = computed(() => ({
  chart: {
    id: "positive-cases-bar",
    toolbar: { show: false },
  },
  xaxis: {
    categories: LABELS,
    labels: {
      trim: false,
      hideOverlappingLabels: false,
      style: { fontSize: "10px" },
    },
  },
  colors: ["#d63939"],
  plotOptions: {
    bar: { borderRadius: 4, horizontal: false },
  },
  dataLabels: { enabled: true },
  tooltip: {
    y: { formatter: (val) => `${val} حالة` },
  },
}));

// Register the component locally
const apexchart = VueApexCharts;
</script>
