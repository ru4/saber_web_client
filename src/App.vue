<template>
  <ToastNotification />
  <UpdaterCheck v-if="isTauriApp" />

  <SideBar v-if="!$route.meta.hideSidebar" />
  <ErrorFallback v-if="ui.hasCrashed" />
  <router-view v-else :key="router.fullPath" />
  <FooterBar v-if="!$route.meta.hideSidebar" />
</template>
<style>
@import "@/assets/tabler.rtl.css";
</style>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useUiStore } from "@/store/ui";
import ErrorFallback from "@/components/common/ErrorFallback.vue";
import { useAuthStore } from "@/store/auth";
import { useI18n } from "vue-i18n";
import UpdaterCheck from "@/components/common/UpdaterCheck.vue";
import ToastNotification from "@/components/common/ToastNotification.vue";

import SideBar from "@/components/layout/SideBar.vue";
import FooterBar from "@/components/layout/FooterBar.vue";

// --- State ---
const router = useRouter();
const ui = useUiStore();
const auth = useAuthStore();
const { locale } = useI18n();
const isTauriApp = ref(false);

locale.value = "ar";

// --- Lifecycle ---
onMounted(async () => {
  // To log out user on other tabs when logged out
  window.addEventListener("storage", (event) => {
    // 1. Debugging: This should show up in the console of the OTHER tab

    // 2. Check for your specific key
    if (event.key === "saber-app-auth") {
      // If newValue is null or empty, it means the other tab logged out
      if (!event.newValue || event.newValue === "null") {
        auth.$reset();

        // Use window.location.href for a 'hard' reset if router.push fails
        router.push("/login");

        ui.notify({ message: "تم تسجيل الخروج من نافذة أخرى", type: "danger" });
      }
    }
  });

  // For Tauri app
  // 1. Detect Tauri 2
  isTauriApp.value = window.__TAURI_INTERNALS__ !== undefined;

  if (isTauriApp.value) {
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
    } catch (err) {
      console.error("Failed to initialize Tauri v2 modules:", err);
    }
  }
});
</script>

<style>
[type="number"] {
  direction: rtl;
}

.flex-nowrap {
  justify-content: flex-end;
}

.col-12,
.col-6 {
  position: relative;
}

/* 2. Position the error message absolutely */
.invalid-feedback {
  position: absolute;
  bottom: -20px; /* Adjust this value based on your spacing needs */
  right: 10px; /* Align to the right since you are using Arabic */
  margin-top: 0;
  white-space: nowrap; /* Prevents the text from wrapping and looking weird */
}

.divide-y .invalid-feedback {
  bottom: -5px; /* Adjust this value based on your spacing needs */
}

/* Make the v-select border red when it has the is-invalid class */
.v-select-bootstrap.is-invalid .vs__dropdown-toggle {
  border-color: #dc3545;
}

/* Ensure the feedback text is visible */
.v-select-bootstrap.is-invalid ~ .invalid-feedback {
  display: block;
}
</style>
