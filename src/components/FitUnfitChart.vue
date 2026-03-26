<template>
  <apexchart
    v-if="hasData"
    type="donut"
    height="250"
    :options="chartOptions"
    :series="series"
  ></apexchart>

  <div
    v-else
    style="height: 250px"
    class="d-flex align-items-center justify-content-center"
  >
    <small class="text-muted">لا توجد بيانات كافية</small>
  </div>
</template>

<script setup>
import { computed } from "vue";
import VueApexCharts from "vue3-apexcharts";

// --- Props ---
const props = defineProps({
  fit: { type: Number, default: 0 },
  unfit: { type: Number, default: 0 },
});

// --- Computed ---
// Donut series is just a simple array of numbers
const series = computed(() => [props.fit, props.unfit]);

const hasData = computed(() => props.fit > 0 || props.unfit > 0);

const chartOptions = computed(() => ({
  labels: ["لائق", "غير لائق"],
  colors: ["#2fb344", "#d63939"],
  legend: { position: "bottom" },
  dataLabels: { enabled: true },
  plotOptions: {
    pie: {
      donut: {
        size: "65%",
        labels: {
          show: true,
          total: {
            show: true,
            label: "المجموع",
            // Dynamically calculates the total from the series
            formatter: (w) => w.globals.seriesTotals.reduce((a, b) => a + b, 0),
          },
        },
      },
    },
  },
}));

// Local registration
const apexchart = VueApexCharts;
</script>
