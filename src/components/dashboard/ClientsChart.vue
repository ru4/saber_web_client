<template>
  <div class="card">
    <div class="card-body">
      <LoadingIndicator :active="isLoading" :fullScreen="false" />
      <h3 class="card-title">الإحصائيات (آخر 30 يوم)</h3>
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

        <div class="chart-container-outer" style="width: 100%; display: block">
          <div
            class="chart-wrapper"
            style="position: relative; height: 300px; width: 100%; min-width: 100%"
          >
            <Bar v-if="chartData" :data="formattedData" :options="chartOptions" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from "vue";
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

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const isLoading = ref(false);
const COLORS = ["#40A0FC", "#50E7A6", "#FEBC4B"];
const chartData = ref(null);
const seriesMeta = reactive([]);

const formattedData = computed(() => {
  if (!chartData.value) return { labels: [], datasets: [] };

  return {
    labels: chartData.value.xaxis.categories.map((date) =>
      new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit" })
    ),
    datasets: chartData.value.series
      .filter((_, i) => seriesMeta[i]?.visible)
      .map((s, i) => ({
        label: s.name,
        data: s.data,
        backgroundColor: COLORS[i],
        borderRadius: 3,
      })),
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  // Crucial for Safari/WebKit: Waits for the container to settle
  resizeDelay: 50,
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index", intersect: false },
  },
  scales: {
    x: {
      title: { display: true, text: "التواريخ" },
      // Ensures the scale takes up full width
      display: true,
    },
    y: {
      title: { display: true, text: "القيم" },
      beginAtZero: true,
    },
  },
};

const fetchChartData = async () => {
  isLoading.value = true;
  try {
    const response = await api.get("/api/count-per-day/");
    chartData.value = response.data;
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
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchChartData);
</script>

<style scoped>
/* Final override to prevent any canvas shrinking in WebKit */
.chart-wrapper :deep(canvas) {
  width: 100% !important;
  height: 300px !important;
}
</style>
