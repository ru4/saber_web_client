<template>
  <UnAuthMainLayout>
    <template #page-body>
      <div class="empty">
        <div class="empty-header">404</div>
        <p class="empty-title">غير موجود</p>
        <p class="empty-subtitle text-muted">نأسف، الصفحة التي تبحث عنها غير موجودة!</p>
        <div class="empty-action">
          <button @click="router.push({ name: 'home' })" class="btn btn-primary">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <line x1="5" y1="12" x2="19" y2="12" />
              <line x1="5" y1="12" x2="11" y2="18" />
              <line x1="5" y1="12" x2="11" y2="6" />
            </svg>
            الذهاب الى الرئيسية
          </button>
        </div>
      </div>
    </template>
  </UnAuthMainLayout>
</template>

<script setup>
import { useRouter } from 'vue-router';

import UnAuthMainLayout from '@/layouts/UnAuthMainLayout.vue';

const router = useRouter();
</script>
