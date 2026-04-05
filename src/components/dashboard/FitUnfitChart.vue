<template>
  <div class="card card-sm flex-fill" style="max-width: 300px">
    <LoadingIndicator :active="isLoading" :fullScreen="false" />

    <div class="card-header">
      <h3 class="card-title">نسبة اللياقة</h3>
    </div>
    <div class="card-body">
      <div v-if="hasData" style="height: 250px; position: relative; max-width: 300px">
        <Doughnut :data="formattedData" :options="chartOptions" :plugins="[centerTextPlugin]" />
      </div>

      <div v-else style="height: 250px" class="d-flex align-items-center justify-content-center">
        <small class="text-muted">لا توجد بيانات كافية</small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { computed, ref } from 'vue';
import { Doughnut } from 'vue-chartjs';

import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import { useFetch } from '@/composables/useFetch'; // Use our lightweight helper

// Register Chart.js elements
ChartJS.register(Tooltip, Legend, ArcElement);

// --- State ---
const fit = ref(0);
const unfit = ref(0);

// --- Fetching ---
const { isLoading } = useFetch(
  '/api/extra-counts/',
  {},
  {
    onSuccess: (data) => {
      fit.value = data.fit || 0;
      unfit.value = data.unfit || 0;
    },
  }
);

// --- Computed ---
const hasData = computed(() => fit.value > 0 || unfit.value > 0);

const formattedData = computed(() => ({
  labels: ['لائق', 'غير لائق'],
  datasets: [
    {
      data: [fit.value, unfit.value],
      backgroundColor: ['#2fb344', '#d63939'],
      hoverOffset: 4,
      cutout: '65%',
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      rtl: true,
    },
  },
};

// --- Center Text Plugin ---
const centerTextPlugin = {
  id: 'centerText',
  afterDraw(chart) {
    const {
      ctx,
      chartArea: { left, top, width, height },
    } = chart;
    ctx.save();
    const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);

    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#666';
    ctx.textAlign = 'center';
    ctx.fillText('المجموع', left + width / 2, top + height / 2 - 10);

    ctx.font = 'bold 20px sans-serif';
    ctx.fillStyle = '#000';
    ctx.fillText(total, left + width / 2, top + height / 2 + 15);
    ctx.restore();
  },
};
</script>
