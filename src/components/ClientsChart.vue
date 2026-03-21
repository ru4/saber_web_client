<template>
  <div>
    <!-- Custom legend toggles -->
    <div class="d-flex gap-2 mb-3 justify-content-center">
      <button
        v-for="(series, index) in seriesMeta"
        :key="index"
        @click="toggleSeries(index)"
        class="btn btn-sm"
        :style="{
          backgroundColor: series.visible ? colors[index] : '#e0e0e0',
          color: series.visible ? '#fff' : '#999',
          border: 'none',
          borderRadius: '6px',
          transition: 'all 0.2s',
        }"
      >
        {{ series.name }}
      </button>
    </div>
    <div ref="chartEl" style="height: 300px"></div>
  </div>
</template>

<script>
import { ref, onMounted, reactive } from "vue";
import axios from "axios";

export default {
  name: "ClientsChart",
  setup() {
    const chartEl = ref(null);
    let chart = null;
    let fullData = null;

    const colors = ["#40A0FC", "#50E7A6", "#FEBC4B"];
    const seriesMeta = reactive([]);

    const toggleSeries = (index) => {
      seriesMeta[index].visible = !seriesMeta[index].visible;
      updateChart();
    };

    const updateChart = () => {
      if (!chart || !fullData) return;

      const visibleSeries = fullData.series.filter((_, i) => seriesMeta[i].visible);
      const visibleColors = colors.filter((_, i) => seriesMeta[i].visible);

      chart.updateOptions(
        {
          series: visibleSeries.map((s) => ({ name: s.name, data: s.data })),
          colors: visibleColors,
        },
        true,
        true
      ); // redraw=true, animate=true
    };

    const renderChart = (data) => {
      fullData = data;
      if (!chartEl.value) return;
      if (chart) chart.destroy();

      const ApexCharts = window.ApexCharts;
      if (!ApexCharts) return;

      const formattedDates = data.xaxis.categories.map((date) =>
        new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit" })
      );

      // populate seriesMeta for custom legend
      seriesMeta.splice(0, seriesMeta.length);
      data.series.forEach((s) => {
        seriesMeta.push({ name: s.name, visible: true });
      });

      chart = new ApexCharts(chartEl.value, {
        chart: {
          type: "bar",
          height: 300,
          toolbar: { show: false },
        },
        series: data.series.map((s) => ({
          name: s.name,
          data: s.data,
        })),
        xaxis: {
          categories: formattedDates,
          title: { text: "التواريخ" },
        },
        yaxis: {
          title: { text: "القيم" },
          forceNiceScale: true,
        },
        colors: colors,
        plotOptions: {
          bar: { borderRadius: 3, columnWidth: "60%" },
        },
        dataLabels: { enabled: false },
        legend: { show: false },
        tooltip: {
          shared: true,
          intersect: false,
          y: {
            formatter: (val) => `${val}`,
          },
        },
        states: {
          normal: { filter: { type: "none" } },
          hover: { filter: { type: "lighten", value: 0.1 } },
          active: {
            allowMultipleDataPointsSelection: false,
            filter: { type: "none" },
          },
        },
      });
      chart.render();
    };

    const fetchChartData = async () => {
      try {
        const response = await axios.get("/api/count-per-day/");
        renderChart(response.data);
      } catch (error) {
        console.error("Error fetching chart data:", error);
      }
    };

    onMounted(() => {
      if (!window.ApexCharts) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/apexcharts";
        script.onload = fetchChartData;
        document.head.appendChild(script);
      } else {
        fetchChartData();
      }
    });

    return { chartEl, seriesMeta, colors, toggleSeries };
  },
};
</script>
