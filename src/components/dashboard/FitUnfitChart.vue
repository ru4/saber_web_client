<template>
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
</template>

<script setup>
import { computed } from "vue";
import { Doughnut } from "vue-chartjs";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";

// Register the specific elements needed for Pie/Doughnut
ChartJS.register(Tooltip, Legend, ArcElement);

const props = defineProps({
  fit: { type: Number, default: 0 },
  unfit: { type: Number, default: 0 },
});

// --- Computed ---
const hasData = computed(() => props.fit > 0 || props.unfit > 0);

const formattedData = computed(() => ({
  labels: ["لائق", "غير لائق"],
  datasets: [
    {
      data: [props.fit, props.unfit],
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
