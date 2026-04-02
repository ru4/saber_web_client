<template>
  <div class="card card-sm flex-fill" style="max-width: 250px">
    <div class="card-header">
      <h3 class="card-title">نسبة اللياقة</h3>
    </div>
    <div class="card-body">
      <LoadingIndicator :active="isLoading" :fullScreen="false" />
      <div v-if="hasData" style="height: 250px; position: relative; max-width: 300px">
        <Doughnut
          :data="formattedData"
          :options="chartOptions"
          :plugins="[centerTextPlugin]"
        />
      </div>

      <div
        v-else
        style="height: 250px"
        class="d-flex align-items-center justify-content-center"
      >
        <small class="text-muted">لا توجد بيانات كافية</small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import api from "@/services/api";
import { Doughnut } from "vue-chartjs";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import LoadingIndicator from "@/components/ui/LoadingIndicator.vue";

// Register the specific elements needed for Pie/Doughnut
ChartJS.register(Tooltip, Legend, ArcElement);

const fit = ref(0);
const unfit = ref(0);
const isLoading = ref(false);

const fetchData = async () => {
  isLoading.value = true;
  try {
    const response = await api.get("/api/extra-counts/");
    fit.value = response?.data.fit || 0;
    unfit.value = response?.data.unfit || 0;
  } catch (error) {
    console.error("Error fetching fit/unfit counts:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchData);

// --- Computed ---
const hasData = computed(() => fit.value > 0 || unfit.value > 0);

const formattedData = computed(() => ({
  labels: ["لائق", "غير لائق"],
  datasets: [
    {
      data: [fit.value, unfit.value],
      backgroundColor: ["#2fb344", "#d63939"],
      hoverOffset: 4,
      cutout: "65%", // This controls the "Donut" hole size
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "bottom",
      rtl: true, // Supports Arabic layout
    },
  },
};

// --- Center Text Plugin  ---
const centerTextPlugin = {
  id: "centerText",
  afterDraw(chart) {
    const {
      ctx,
      chartArea: { left, top, width, height },
    } = chart;
    ctx.save();

    const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);

    // Draw "Total" Label
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#666";
    ctx.textAlign = "center";
    ctx.fillText("المجموع", left + width / 2, top + height / 2 - 10);

    // Draw the actual Number
    ctx.font = "bold 20px sans-serif";
    ctx.fillStyle = "#000";
    ctx.fillText(total, left + width / 2, top + height / 2 + 15);
    ctx.restore();
  },
};
</script>
