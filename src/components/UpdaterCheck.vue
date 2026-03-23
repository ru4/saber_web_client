<template>
  <div v-if="downloading" class="update-banner">
    جاري تحميل التحديث... {{ progress }}%
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { check } from "@tauri-apps/plugin-updater";
import { relaunch } from "@tauri-apps/plugin-process";

const downloading = ref(false);
const progress = ref(0);

const checkForUpdates = async () => {
  try {
    const update = await check();

    if (update?.available) {
      const confirmed = await window.confirm(
        `تحديث جديد متوفر (${update.version}). هل تريد التثبيت الآن؟`
      );

      if (confirmed) {
        downloading.value = true;

        // Tracking progress for better UX
        await update.downloadAndInstall((event) => {
          if (event.event === "Progress") {
            // Calculate percentage if you want, or just show it's working
            console.log(`Downloaded ${event.data.chunkLength} bytes`);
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
