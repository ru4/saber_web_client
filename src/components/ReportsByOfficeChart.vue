<template>
  <div ref="chartEl" style="height: 250px;"></div>
</template>

<script>
import { ref, onMounted, watch } from "vue";

export default {
  props: {
    data: { type: Array, default: () => [] },
  },
  setup(props) {
    const chartEl = ref(null);
    let chart = null;

    const renderChart = () => {
      if (!chartEl.value || !props.data.length) return;
      if (chart) chart.destroy();

      const ApexCharts = window.ApexCharts;
      if (!ApexCharts) return;

      chart = new ApexCharts(chartEl.value, {
        chart: { type: "bar", height: 250, toolbar: { show: false } },
        series: [{ name: "عدد الفحوصات", data: props.data.map((d) => d.count) }],
        xaxis: { categories: props.data.map((d) => d.name) },
        colors: ["#206bc4"],
        plotOptions: { bar: { borderRadius: 4, horizontal: false } },
        dataLabels: { enabled: false },
      });
      chart.render();
    };

    onMounted(() => {
      if (!window.ApexCharts) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/apexcharts";
        script.onload = renderChart;
        document.head.appendChild(script);
      } else {
        renderChart();
      }
    });

    watch(() => props.data, renderChart, { deep: true });

    return { chartEl };
  },
};
</script>
