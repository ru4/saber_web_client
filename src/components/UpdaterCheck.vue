<template>
  <div v-if="downloading" class="update-banner">
    جاري تحميل التحديث... {{ progress }}%
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { check } from "@tauri-apps/plugin-updater";
import { relaunch } from "@tauri-apps/plugin-process";

// --- State ---
const downloading = ref(false);
const progress = ref(0);

// --- Methods ---
const checkForUpdates = async () => {
  try {
    const update = await check();

    if (update?.available) {
      const confirmed = await window.confirm(
        `تحديث جديد متوفر (${update.version}). هل تريد التثبيت الآن؟`
      );

      if (confirmed) {
        downloading.value = true;
        let downloaded = 0;
        let total = 0;

        await update.downloadAndInstall((event) => {
          if (event.event === "Started") {
            total = event.data.contentLength;
          } else if (event.event === "Progress") {
            downloaded += event.data.chunkLength;
            if (total > 0) {
              progress.value = Math.round((downloaded / total) * 100);
            }
          } else if (event.event === "Finished") {
            progress.value = 100;
          }
        });

        await relaunch();
      }
    }
  } catch (error) {
    console.error("Update error:", error);
  } finally {
    downloading.value = false;
  }
};

// --- Lifecycle ---
onMounted(() => {
  checkForUpdates();
});
</script>

<style scoped>
.update-banner {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #206bc4;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 9999;
}
</style>
