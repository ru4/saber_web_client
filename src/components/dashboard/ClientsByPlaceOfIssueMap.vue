<template>
  <div ref="observerTarget" class="map-wrapper">
    <div v-if="loading" class="text-center text-muted py-2" style="font-size: 13px">
      <div class="spinner-border spinner-border-sm me-2"></div>
      جاري تحميل الإحداثيات...
    </div>

    <div
      ref="mapEl"
      style="height: 400px; width: 100%; z-index: 0; background: #f8f9fa"
      class="rounded border"
    >
      <div
        v-if="!isIntersected"
        class="d-flex flex-column align-items-center justify-content-center h-100"
      >
        <div class="spinner-grow text-primary mb-2" role="status"></div>
        <span class="text-muted">مرر للأسفل لتفعيل الخريطة التفاعلية</span>
      </div>
    </div>

    <div v-if="topPlaces.length" class="mt-3 px-2">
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

<script setup>
import { onMounted, onUnmounted,ref, shallowRef } from "vue";

import api from "@/services/api";

// --- Constants: Hardcoded Coordinates for Speed ---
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
  عمان: [31.9539, 35.9106],
  المنامة: [26.2154, 50.5832],
  الدوحة: [25.2854, 51.531],
  المنامه: [26.2154, 50.686],
  الدوحه: [25.2954, 51.531],
};

// --- Reactive State ---
const mapEl = ref(null);
const observerTarget = ref(null);
const isIntersected = ref(false); // Flag for lazy loading
const topPlaces = ref([]);
const loading = ref(false);

/**
 * mapInstance must be shallowRef.
 * Making a Leaflet instance deeply reactive via 'ref'
 * causes severe performance issues.
 */
const mapInstance = shallowRef(null);
const coordinatesCache = { ...YEMEN_COORDINATES };

// --- Helpers ---
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Attempts to find coordinates locally first, then queries OSM Nominatim.
 */
const getCoords = async (place) => {
  if (coordinatesCache[place]) return coordinatesCache[place];

  // Fuzzy match local constants
  for (const [key, coords] of Object.entries(YEMEN_COORDINATES)) {
    if (place.includes(key) || key.includes(place)) {
      coordinatesCache[place] = coords;
      return coords;
    }
  }

  // External API Fallback
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        place
      )}&format=json&limit=1&accept-language=ar`
    );
    const data = await response.json();
    if (data.length) {
      const coords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
      coordinatesCache[place] = coords;
      return coords;
    }
  } catch (e) {
    console.error("Geocoding failed for:", place, e);
  }
  return null;
};

const getColor = (count, max) => {
  const ratio = count / max;
  if (ratio > 0.7) return "#d63939"; // High (Red)
  if (ratio > 0.4) return "#f59f00"; // Mid (Orange)
  if (ratio > 0.2) return "#2fb344"; // Low-Mid (Green)
  return "#206bc4"; // Low (Blue)
};

// --- Methods ---
const addMarker = (place, coords, max) => {
  if (!mapInstance.value) return;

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
    .addTo(mapInstance.value)
    .bindPopup(
      `<div style="text-align:center; font-family: Arial; direction: rtl;">
        <strong style="font-size:14px;">${place.place_of_issue}</strong><br/>
        <span style="font-size:18px; color:${color};">${place.count}</span>
        <br/><small>عميل</small>
      </div>`
    );
};

const renderMap = async (data) => {
  if (!mapInstance.value) return;

  const max = Math.max(...data.map((d) => d.count));
  topPlaces.value = data.slice(0, 10);

  // Group data into known (cached) and unknown (needs API)
  const known = data.filter((d) => {
    if (coordinatesCache[d.place_of_issue]) return true;
    for (const key of Object.keys(YEMEN_COORDINATES)) {
      if (d.place_of_issue.includes(key) || key.includes(d.place_of_issue)) return true;
    }
    return false;
  });

  const unknown = data.filter((d) => !known.includes(d));

  // Process known locations immediately
  for (const place of known) {
    const coords = await getCoords(place.place_of_issue);
    if (coords) addMarker(place, coords, max);
  }

  // Process unknown locations with a delay (Nominatim Rate Limits)
  if (unknown.length) {
    loading.value = true;
    for (const place of unknown) {
      const coords = await getCoords(place.place_of_issue);
      if (coords) addMarker(place, coords, max);
      await sleep(1100); // 1.1s delay per request as per OSM terms
    }
    loading.value = false;
  }
};

const initMap = () => {
  if (!window.L || !mapEl.value || mapInstance.value) return;

  // Initialize the Map
  mapInstance.value = window.L.map(mapEl.value, {
    center: [15.5527, 48.5164], // Center on Yemen
    zoom: 6,
    zoomControl: true,
  });

  // Light theme tile layer
  window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: "© OpenStreetMap © CARTO",
    maxZoom: 18,
  }).addTo(mapInstance.value);

  // Fix for Leaflet tiles appearing gray/broken in Vue components
  setTimeout(() => {
    mapInstance.value.invalidateSize();
  }, 250);

  // Fetch client distribution data
  api.get("/api/clients-by-place/").then((res) => {
    renderMap(res.data);
  });
};

/**
 * Injects Leaflet CSS and JS only when needed
 */
const loadLeafletAssets = () => {
  if (window.L) {
    initMap();
    return;
  }

  // Inject CSS
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  document.head.appendChild(link);

  // Inject JS
  const script = document.createElement("script");
  script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  script.onload = initMap;
  document.head.appendChild(script);
};

// --- Lifecycle & Intersection Observer ---
let observer = null;

onMounted(() => {
  // Setup Intersection Observer to lazy load the map
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        isIntersected.value = true;
        loadLeafletAssets();
        observer.disconnect(); // Stop watching once loaded
      }
    },
    { threshold: 0.1 }
  );

  if (observerTarget.value) {
    observer.observe(observerTarget.value);
  }
});

onUnmounted(() => {
  if (observer) observer.disconnect();
  if (mapInstance.value) {
    mapInstance.value.remove();
    mapInstance.value = null;
  }
});
</script>

<style scoped>
.map-wrapper {
  position: relative;
  width: 100%;
}
</style>
