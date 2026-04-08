<template>
  <div class="page page-center">
    <div class="container-tight py-4">
      <div class="text-center mb-4">
        <img src="@/assets/logo.png" height="80" alt="" class="navbar-brand-autodark" />
      </div>
      <slot name="page-body"></slot>
      <FooterBar />
    </div>
  </div>
</template>

<script setup>
import FooterBar from '@/components/layout/FooterBar.vue';
</script>
