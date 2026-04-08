<template>
  <div class="card card-sm flex-fill">
    <LoadingIndicator :active="isLoading" :fullScreen="false" />

    <div class="card-header">
      <h3 class="card-title">الفحوصات حسب المكتب</h3>
    </div>
    <div class="card-body">
      <div class="chart-container">
        <div v-if="data.length" class="chart-container-outer" style="width: 100%; display: block">
          <div
            class="chart-wrapper"
            style="position: relative; height: 250px; width: 100%; min-width: 100%"
          >
            <Bar :data="formattedData" :options="chartOptions" />
          </div>
        </div>

        <div v-else style="height: 250px" class="d-flex align-items-center justify-content-center">
          <small class="text-muted">لا توجد بيانات للفحوصات</small>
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
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useList } from '@/composables/useList'; // 1. Import useList

// Register necessary components
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

// 2. Initialize useList - items will map to data.value automatically
const { items: data, isLoading } = useList('/api/reports-by-office/');

// --- Computed: Format data for Chart.js ---
const formattedData = computed(() => ({
  labels: data.value.map((item) => item.name),
  datasets: [
    {
      label: 'عدد الفحوصات',
      data: data.value.map((item) => item.count),
      backgroundColor: '#206bc4',
      borderRadius: 4,
      barPercentage: 0.55,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  resizeDelay: 50,
  animation: {
    duration: 800,
    easing: 'easeInOutQuart',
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
    x: { display: true },
    y: { beginAtZero: true },
  },
};
</script>

<style scoped>
/* Force the internal canvas to respect the wrapper's dimensions */
.chart-wrapper :deep(canvas) {
  max-width: 750px !important;
  height: 250px !important;
}
</style>
