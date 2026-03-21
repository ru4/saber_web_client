<template>
  <div ref="chartEl" style="height: 250px;"></div>
</template>

<script>
import { ref, onMounted, watch } from "vue";

export default {
  props: {
    fit: { type: Number, default: 0 },
    unfit: { type: Number, default: 0 },
  },
  setup(props) {
    const chartEl = ref(null);
    let chart = null;

    const renderChart = () => {
      if (!chartEl.value) return;
      if (chart) chart.destroy();

      const ApexCharts = window.ApexCharts;
      if (!ApexCharts) return;

      chart = new ApexCharts(chartEl.value, {
        chart: { type: "donut", height: 250 },
        series: [props.fit, props.unfit],
        labels: ["لائق", "غير لائق"],
        colors: ["#2fb344", "#d63939"],
        legend: { position: "bottom" },
        dataLabels: { enabled: true },
        plotOptions: {
          pie: {
            donut: {
              size: "65%",
              labels: {
                show: true,
                total: {
                  show: true,
                  label: "المجموع",
                  formatter: (w) => w.globals.seriesTotals.reduce((a, b) => a + b, 0),
                },
              },
            },
          },
        },
      });
      chart.render();
    };

    onMounted(() => {
      // Load ApexCharts from CDN if not loaded
      if (!window.ApexCharts) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/apexcharts";
        script.onload = renderChart;
        document.head.appendChild(script);
      } else {
        renderChart();
      }
    });

    watch(() => [props.fit, props.unfit], renderChart);

    return { chartEl };
  },
};
</script>
