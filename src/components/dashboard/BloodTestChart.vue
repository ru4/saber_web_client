<template>
  <div class="card card-sm flex-fill">
    <LoadingIndicator :active="isLoading" :fullScreen="false" />

    <div class="card-header">
      <h3 class="card-title">نتائج فحوصات الدم</h3>
    </div>
    <div class="card-body">
      <div v-if="formattedData" class="chart-container-outer" style="width: 100%; display: block">
        <div
          class="chart-wrapper"
          style="position: relative; height: 250px; width: 100%; max-width: 300px; margin: 0 auto"
        >
          <Bar :data="formattedData" :options="chartOptions" />
        </div>
      </div>

      <div v-else style="height: 250px" class="d-flex align-items-center justify-content-center">
        <small class="text-muted">لا توجد بيانات للعرض</small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useFetch } from '@/composables/useFetch'; // Our new simple friend

// 1. One line to get the data
const { data, isLoading } = useFetch('/api/blood-test-stats/');

// 2. Pure logic for the chart
const LABELS = ['H.I.V', 'H.B.S.Ag', 'H.C.V', 'V.D.R.L', 'M.P.S'];
const KEYS = ['hiv', 'hbsag', 'hcv', 'vdrl', 'mps'];

const formattedData = computed(() => ({
  labels: LABELS,
  datasets: [
    {
      label: 'حالات إيجابية',
      data: KEYS.map((k) => data.value[k] || 0),
      backgroundColor: '#d63939',
      borderRadius: 4,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  resizeDelay: 50,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => `${context.raw} حالة`,
      },
    },
  },
  scales: {
    x: { ticks: { font: { size: 10 } }, display: true },
    y: { beginAtZero: true, ticks: { stepSize: 1 } },
  },
};
</script>

<style scoped>
/* Deep selector to force the internal canvas to respect the wrapper */
.chart-wrapper :deep(canvas) {
  max-width: 250px !important;
  height: 250px !important;
}
</style>
