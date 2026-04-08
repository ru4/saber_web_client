<template>
  <MainLayout>
    <template #page-title>
      <h2 class="page-title">قائمة العينات</h2>
    </template>

    <template #page-body>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <SearchBar :dataUrl="dataUrl" />
              <div class="table-responsive">
                <ClientSamplesTable :samples="samples" :loading="isLoading" />
              </div>
              <!-- pagination -->
              <PaginationBar :pagination_data="pagination_data" />
            </div>
          </div>
        </div>
      </div>
    </template>
  </MainLayout>
</template>

<script setup>
import ClientSamplesTable from '@/components/client/ClientSamplesTable.vue';
import PaginationBar from '@/components/ui/PaginationBar.vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import { usePagination } from '@/composables/usePagination';
import MainLayout from '@/layouts/MainLayout.vue';

// --- State ---
const dataUrl = '/api/sample/';

// ---- Composables -----
const { items: samples, pagination_data, isLoading } = usePagination(dataUrl);
</script>
