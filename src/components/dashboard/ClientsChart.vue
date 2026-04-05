<template>
  <div class="card">
    <LoadingIndicator :active="isLoading" :fullScreen="false" />

    <div class="card-body">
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
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { computed, reactive } from 'vue';
import { Bar } from 'vue-chartjs';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useFetch } from '@/composables/useFetch'; // Our lightweight helper

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const COLORS = ['#40A0FC', '#50E7A6', '#FEBC4B'];
const seriesMeta = reactive([]);

// 1. Fetch data using our simple composable
const { data: chartData, isLoading } = useFetch('/api/count-per-day/', null, {
  onSuccess: (data) => {
    // 2. Initialize visibility metadata when data arrives
    seriesMeta.splice(
      0,
      seriesMeta.length,
      ...data.series.map((s) => ({
        name: s.name,
        visible: true,
      }))
    );
  },
});

const formattedData = computed(() => {
  if (!chartData.value) return { labels: [], datasets: [] };

  return {
    labels: chartData.value.xaxis.categories.map((date) =>
      new Date(date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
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

// Chart options remain unchanged...
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  resizeDelay: 50,
  plugins: {
    legend: { display: false },
    tooltip: { mode: 'index', intersect: false },
  },
  scales: {
    x: { title: { display: true, text: 'التواريخ' }, display: true },
    y: { title: { display: true, text: 'القيم' }, beginAtZero: true },
  },
};
</script>

<style scoped>
/* Final override to prevent any canvas shrinking in WebKit */
.chart-wrapper :deep(canvas) {
  width: 100% !important;
  height: 300px !important;
}
</style>
