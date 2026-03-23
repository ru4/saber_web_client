<template>
  <UpdaterCheck />
  <router-view :key="$route.fullPath" />
  <notifications position="bottom right" />
  <LoadingIndicator />
</template>
<style>
@import "@/assets/tabler.rtl.css";
</style>

<script>
import { onMounted, getCurrentInstance } from "vue";
import LoadingIndicator from "@/components/LoadingIndicator.vue";
import UpdaterCheck from "@/components/UpdaterCheck.vue";

export default {
  components: {
    LoadingIndicator,
    UpdaterCheck,
  },
  setup() {
    const { proxy } = getCurrentInstance();

    onMounted(async () => {
      proxy.$i18n.locale = "ar";

      // 1. Detect Tauri 2
      const isTauri = window.__TAURI_INTERNALS__ !== undefined;

      if (isTauri) {
        try {
          const { ask } = await import("@tauri-apps/plugin-dialog");

          // Override the browser's confirm with Tauri's native 'ask'
          window.confirm = async (message) => {
            // 'ask' returns a promise that resolves to true/false
            return await ask(message, {
              title: "تأكيد",
              kind: "warning",
              okLabel: "نعم",
              cancelLabel: "إلغاء",
            });
          };
          // 2. Import the new v2 WebviewWindow module
          const { WebviewWindow } = await import("@tauri-apps/api/webviewWindow");

          // 3. Define a universal "Open" function
          const openTauriWindow = (url, title = "نافذة جديدة") => {
            const label = "win_" + Math.random().toString(36).substring(7);

            new WebviewWindow(label, {
              url,
              title: title.trim() || "نافذة جديدة",
              width: 1000,
              height: 800,
              center: true,
              dragDropEnabled: true,
            });
          };

          // 4. Override window.open (Fixes your Button issue)
          window.open = (url, target) => {
            if (target === "_blank") {
              openTauriWindow(url.toString());
              return null;
            }
            window.location.href = url;
            return null;
          };

          // 5. Intercept Click Events (Fixes your Anchor issue)
          document.addEventListener(
            "click",
            (e) => {
              const anchor = e.target.closest("a");
              if (anchor && anchor.target === "_blank") {
                e.preventDefault();
                e.stopImmediatePropagation();

                openTauriWindow(anchor.href, anchor.innerText);
              }
            },
            { capture: true }
          );

          console.log("Tauri v2 Window Logic Initialized");
        } catch (err) {
          console.error("Failed to initialize Tauri v2 modules:", err);
        }
      }
    });
  },
};
</script>

<style>
[type="number"] {
  direction: rtl;
}

.flex-nowrap {
  justify-content: flex-end;
}

.dropdown-menu {
  left: 0;
}
</style>
