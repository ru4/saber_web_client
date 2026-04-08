<template>
  <SideBar v-if="!$route.meta.hideSidebar && auth.user" />

  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <div class="page-pretitle"></div>
              <slot name="page-title"></slot>
            </div>
            <div class="col-auto ms-auto d-print-none">
              <slot name="page-actions"> </slot>
            </div>
          </div>
        </div>
      </div>
      <slot name="page-body"></slot>
      <FooterBar v-if="!$route.meta.hideSidebar" />
    </div>
  </div>
</template>
<script setup>
import FooterBar from '@/components/layout/FooterBar.vue';
import SideBar from '@/components/layout/SideBar.vue';
import { useAuthStore } from '@/store/auth';

// --- State ---
const auth = useAuthStore();
</script>
