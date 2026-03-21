<template>
  <div ref="chartEl" style="height: 250px"></div>
</template>

<script>
import { ref, onMounted, watch } from "vue";

export default {
  props: {
    data: { type: Object, default: () => ({}) },
  },
  setup(props) {
    const chartEl = ref(null);
    let chart = null;

    const renderChart = () => {
      if (!chartEl.value || !Object.keys(props.data).length) return;
      if (chart) chart.destroy();

      const ApexCharts = window.ApexCharts;
      if (!ApexCharts) return;

      const labels = ["H.I.V", "H.B.S.Ag", "H.C.V", "V.D.R.L", "M.P.S"];
      const keys = ["hiv", "hbsag", "hcv", "vdrl", "mps"];
      const values = keys.map((k) => props.data[k] || 0);

      chart = new ApexCharts(chartEl.value, {
        chart: { type: "bar", height: 250, toolbar: { show: false } },
        series: [{ name: "حالات إيجابية", data: values }],
        xaxis: {
          categories: labels,
          labels: {
            trim: false,
            hideOverlappingLabels: false,
            style: {
              fontSize: "10px",
            },
          },
        },
        colors: ["#d63939"],
        plotOptions: { bar: { borderRadius: 4, horizontal: false } },
        dataLabels: { enabled: true },
        tooltip: {
          y: { formatter: (val) => `${val} حالة` },
        },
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
