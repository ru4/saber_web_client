<template>
  <MainLayout>
    <template #page-title>
      <h2 class="page-title">قائمة الفحوصات</h2>
    </template>

    <template #page-body>
      <div class="page-body">
        <div class="container-xl">
          <div class="col-12">
            <div class="card">
              <SearchBar :dataUrl="dataUrl" :legends="true" />
              <!-- search -->
              <div class="table-responsive">
                <table class="table card-table table-vcenter table-striped table-hover">
                  <thead>
                    <tr>
                      <th class="w-1 text-center">الحالة</th>
                      <th class="text-center">كود الفحص</th>
                      <th class="text-center">كود العينة</th>
                      <th class="text-center">تاريخ الفحص</th>
                      <th class="text-center">التقارير الصادرة</th>
                      <th class="w-1 text-end">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    <ClientReportsTable
                      v-for="report in reports"
                      :key="report.report_uid || report.id"
                      :report="report"
                      :show-report-uid="true"
                      :can-create-issue-ar="true"
                      :can-create-issue-en="true"
                    />
                    <tr v-if="reports.length === 0 && !isLoading">
                      <td colspan="100%" class="py-4 text-center text-muted">لا توجد بيانات</td>
                    </tr>
                    <tr v-if="isLoading">
                      <td colspan="100%" class="text-center">
                        <LoadingIndicator :active="isLoading" />
                      </td>
                    </tr>
                  </tbody>
                </table>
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
import ClientReportsTable from '@/components/client/ClientReportsTable.vue';
import LoadingIndicator from '@/components/ui/LoadingIndicator.vue';
import PaginationBar from '@/components/ui/PaginationBar.vue';
import SearchBar from '@/components/ui/SearchBar.vue';
import { usePagination } from '@/composables/usePagination';
import MainLayout from '@/layouts/MainLayout.vue';

// --- State ---
const dataUrl = '/api/report/';

// ---- Composables -----
const { items: reports, pagination_data, isLoading } = usePagination(dataUrl);
</script>
