<template>
  <div class="chart-container">
    <apexchart
      v-if="data.length"
      type="bar"
      height="250"
      :options="chartOptions"
      :series="series"
    ></apexchart>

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
import VueApexCharts from "vue3-apexcharts";

// --- Props ---
const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
});

// --- Computed ---
/**
 * Series is automatically recalculated whenever props.data updates.
 * No manual 'watch' or 'chart.destroy()' needed.
 */
const series = computed(() => [
  {
    name: "عدد الفحوصات",
    data: props.data.map((item) => item.count),
  },
]);

/**
 * Chart configuration options.
 * Using computed ensures categories (X-axis labels) stay in sync.
 */
const chartOptions = computed(() => ({
  chart: {
    toolbar: { show: false },
    // Animations make the transitions smooth when data updates
    animations: { enabled: true, easing: "easeinout", speed: 800 },
  },
  xaxis: {
    categories: props.data.map((item) => item.name),
  },
  colors: ["#206bc4"],
  plotOptions: {
    bar: {
      borderRadius: 4,
      horizontal: false,
      columnWidth: "55%",
    },
  },
  dataLabels: { enabled: false },
  tooltip: {
    theme: "light",
    x: { show: true },
    y: { formatter: (val) => `${val} فحص` },
  },
}));

// Local component registration
const apexchart = VueApexCharts;
</script>
