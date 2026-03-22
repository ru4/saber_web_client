<template>
  <div>
    <div ref="mapEl" style="height: 400px; width: 100%; z-index: 0"></div>
    <div v-if="topPlaces.length" class="mt-3">
      <div class="d-flex flex-wrap gap-2">
        <div
          v-for="place in topPlaces"
          :key="place.place_of_issue"
          class="badge bg-blue-lt text-blue"
          style="font-size: 12px"
        >
          {{ place.place_of_issue }}: {{ place.count }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from "vue";
import axios from "axios";

// Approximate coordinates for Yemen cities/places
const YEMEN_COORDINATES = {
  صنعاء: [15.3694, 44.191],
  عدن: [12.7855, 45.0187],
  تعز: [13.5789, 44.0209],
  الحديدة: [14.7978, 42.9554],
  إب: [13.9667, 44.1833],
  ذمار: [14.5423, 44.403],
  مأرب: [15.4688, 45.3244],
  حضرموت: [15.9576, 48.8418],
  المكلا: [14.5324, 49.1288],
  سيئون: [15.9333, 48.7833],
  شبوة: [14.5296, 46.6692],
  أبين: [13.15, 45.5],
  لحج: [13.05, 44.8833],
  الضالع: [13.6959, 44.7311],
  البيضاء: [14.0, 45.5667],
  الجوف: [16.2167, 45.5],
  صعدة: [16.9402, 43.765],
  حجة: [15.6933, 43.5997],
  المهرة: [16.5208, 51.7974],
  ريمة: [14.6667, 43.75],
  المحويت: [15.4667, 43.55],
  عمران: [15.6667, 43.95],
  حريب: [15.1167, 45.65],
  بيحان: [14.7833, 45.7167],
  مودية: [13.9833, 45.5833],
  سناح: [15.5, 44.2],
  الحوبان: [13.6167, 44.0833],
  الشحر: [14.75, 49.5667],
  نجران: [17.4917, 44.1322],
  "بئر علي": [14.0333, 48.3167],
  "أبو عريش": [16.9833, 42.8167],
  جيزان: [16.8892, 42.5611],
  مكة: [21.3891, 39.8579],
  الرياض: [24.6877, 46.7219],
  جدة: [21.4858, 39.1925],
};

// const DEFAULT_COORDS = [15.5527, 48.5164]; // Yemen center

export default {
  name: "ClientsByPlaceOfIssueMap",
  setup() {
    const mapEl = ref(null);
    const topPlaces = ref([]);
    let mapInstance = null;

    const getCoords = (place) => {
      // exact match
      if (YEMEN_COORDINATES[place]) return YEMEN_COORDINATES[place];
      // partial match
      for (const [key, coords] of Object.entries(YEMEN_COORDINATES)) {
        if (place.includes(key) || key.includes(place)) return coords;
      }
      return null;
    };

    const getColor = (count, max) => {
      const ratio = count / max;
      if (ratio > 0.7) return "#d63939";
      if (ratio > 0.4) return "#f59f00";
      if (ratio > 0.2) return "#2fb344";
      return "#206bc4";
    };

    const renderMap = (data) => {
      if (!mapInstance) return;

      const max = Math.max(...data.map((d) => d.count));
      topPlaces.value = data.slice(0, 10);

      data.forEach((place) => {
        const coords = getCoords(place.place_of_issue);
        if (!coords) return;

        const radius = Math.max(8, Math.min(40, (place.count / max) * 40));
        const color = getColor(place.count, max);

        window.L.circleMarker(coords, {
          radius,
          fillColor: color,
          color: "#fff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        })
          .addTo(mapInstance)
          .bindPopup(
            `<div style="text-align:center; font-family: Arial; direction: rtl;">
              <strong style="font-size:14px;">${place.place_of_issue}</strong><br/>
              <span style="font-size:18px; color:${color};">${place.count}</span>
              <br/><small>عميل</small>
            </div>`
          );
      });
    };

    const initMap = () => {
      if (!window.L || !mapEl.value) return;

      mapInstance = window.L.map(mapEl.value, {
        center: [15.5527, 48.5164],
        zoom: 6,
        zoomControl: true,
      });

      // fix Leaflet size calculation after DOM is ready
      setTimeout(() => {
        mapInstance.invalidateSize();
      }, 200);

      window.L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "© OpenStreetMap © CARTO",
          maxZoom: 18,
        }
      ).addTo(mapInstance);

      axios.get("/api/clients-by-place/").then((res) => {
        renderMap(res.data);
      });
    };

    const loadLeaflet = () => {
      if (window.L) {
        initMap();
        return;
      }

      // Load Leaflet CSS
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);

      // Load Leaflet JS
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = initMap;
      document.head.appendChild(script);
    };

    onMounted(() => {
      loadLeaflet();
    });

    onUnmounted(() => {
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    });

    return { mapEl, topPlaces };
  },
};
</script>
