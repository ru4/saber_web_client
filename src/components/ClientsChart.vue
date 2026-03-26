<template>
  <div>
    <div class="d-flex gap-2 mb-3 justify-content-center">
      <button
        v-for="(item, index) in seriesMeta"
        :key="index"
        @click="item.visible = !item.visible"
        class="btn btn-sm"
        :style="{
          backgroundColor: item.visible ? COLORS[index] : '#e0e0e0',
          color: item.visible ? '#fff' : '#999',
          border: 'none',
          borderRadius: '6px',
        }"
      >
        {{ item.name }}
      </button>
    </div>

    <apexchart
      v-if="chartData"
      type="bar"
      height="300"
      :options="chartOptions"
      :series="visibleSeries"
    ></apexchart>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from "vue";
import axios from "axios";
import VueApexCharts from "vue3-apexcharts";

// --- Constants ---
const COLORS = ["#40A0FC", "#50E7A6", "#FEBC4B"];

// --- State ---
const chartData = ref(null);
const seriesMeta = reactive([]);

// --- Computed ---
// Automatically filters the series based on which buttons are active
const visibleSeries = computed(() => {
  if (!chartData.value) return [];
  return chartData.value.series
    .filter((_, i) => seriesMeta[i]?.visible)
    .map((s) => ({ name: s.name, data: s.data }));
});

// Automatically filters the colors to match visible series
const activeColors = computed(() => {
  return COLORS.filter((_, i) => seriesMeta[i]?.visible);
});

const chartOptions = computed(() => ({
  chart: { toolbar: { show: false } },
  colors: activeColors.value,
  xaxis: {
    categories: chartData.value?.xaxis.categories.map((date) =>
      new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit" })
    ),
    title: { text: "التواريخ" },
  },
  yaxis: { title: { text: "القيم" }, forceNiceScale: true },
  plotOptions: { bar: { borderRadius: 3, columnWidth: "60%" } },
  dataLabels: { enabled: false },
  legend: { show: false }, // Using our custom legend instead
  tooltip: { shared: true, intersect: false },
}));

// --- Actions ---
const fetchChartData = async () => {
  try {
    const response = await axios.get("/api/count-per-day/");
    chartData.value = response.data;

    // Initialize metadata for toggles
    seriesMeta.splice(
      0,
      seriesMeta.length,
      ...response.data.series.map((s) => ({
        name: s.name,
        visible: true,
      }))
    );
  } catch (error) {
    console.error("Error fetching chart data:", error);
  }
};

// --- Lifecycle ---
onMounted(fetchChartData);

// Local registration
const apexchart = VueApexCharts;
</script>
