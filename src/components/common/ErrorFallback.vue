<template>
  <div class="error-container">
    <div class="error-card">
      <span class="error-icon">⚠️</span>
      <h1>عذراً، حدث خطأ غير متوقع</h1>
      <p>يرجى محاولة تحديث الصفحة. إذا استمرت المشكلة، اتصل بالدعم الفني.</p>
      <button @click="handleReload" class="reload-btn">تحديث الصفحة</button>
    </div>
  </div>
</template>

<script setup>
const handleReload = () => {
  window.location.reload();
};
</script>

<style scoped>
.error-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8fafc;
  direction: rtl;
}
.error-card {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
.reload-btn {
  background-color: #2563eb;
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: bold;
}
</style>
