<template>
  <div class="card">
    <LoadingIndicator :active="isLoading" :fullScreen="false" />

    <div class="card-body">
      <h3 class="card-title">الإحصائيات (آخر 30 يوم)</h3>

      <div class="d-flex gap-2 mb-3 justify-content-center">
        <button
          v-for="(item, index) in seriesMeta"
          :key="index"
          @click="toggleVisibility(index)"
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
        <div class="chart-wrapper" style="position: relative; height: 300px; width: 100%">
          <Bar v-if="chartData" :data="formattedData" :options="chartOptions" />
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
import { useFetch } from '@/composables/useFetch';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const COLORS = ['#40A0FC', '#50E7A6', '#FEBC4B'];
const seriesMeta = reactive([]);

const { data: chartData, isLoading } = useFetch('/api/count-per-day/', null, {
  onSuccess: (data) => {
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
    datasets: chartData.value.series.map((s, i) => ({
      label: s.name,
      data: s.data,
      backgroundColor: COLORS[i],
      borderRadius: 3,
      hidden: !seriesMeta[i]?.visible,
    })),
  };
});

const toggleVisibility = (index) => {
  seriesMeta[index].visible = !seriesMeta[index].visible;
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }, // Using custom buttons instead
    tooltip: { mode: 'index', intersect: false },
  },
  scales: {
    x: { title: { display: true, text: 'التواريخ' } },
    y: { beginAtZero: true },
  },
};
</script>
