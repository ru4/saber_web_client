<template>
  <div :class="['col-sm-12', { 'col-lg-6': role === ROLES.ADMIN }]">
    <div class="card">
      <div class="card-body">
        <h3 class="card-title">العملاء في انتظار نتيجة الفحص</h3>

        <div class="table-responsive" ref="scrollContainer">
          <table class="table card-table table-vcenter table-striped table-hover">
            <thead>
              <tr>
                <th>العميل</th>
                <th class="text-center">رقم الجواز</th>
                <th class="text-center">تاريخ التسجيل</th>
              </tr>
            </thead>
            <tbody>
              <infinite-scroll
                api-endpoint="/api/client-without-testreport/"
                :container="scrollContainer"
              >
                <template v-slot="{ item }">
                  <tr
                    class="cursor-pointer"
                    @click="
                      $router.push({
                        name: 'detail_client',
                        params: { id: item.id },
                      })
                    "
                  >
                    <td>
                      <div class="d-flex align-items-center">
                        <span
                          class="avatar avatar-sm me-2"
                          :style="{ backgroundImage: `url(${item.photo})` }"
                        >
                          <span v-if="!item.photo">{{ item.name?.charAt(0) }}</span>
                        </span>
                        <div class="font-weight-medium">{{ item.name }}</div>
                      </div>
                    </td>
                    <td class="text-center">
                      <code class="text-muted fw-bold font-monospace">{{
                        item.passport_no
                      }}</code>
                    </td>
                    <td class="text-center">
                      <div class="text-muted small">
                        {{ get_date(item.created) }}
                      </div>
                    </td>
                  </tr>
                </template>
              </infinite-scroll>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

import InfiniteScroll from "@/components/ui/InfiniteScroll.vue";
import { ROLES } from "@/constants.js";
import { get_date } from "@/utils/utils.js";

const scrollContainer = ref();

defineProps({
  role: {
    type: Number,
    required: true,
  },
});
</script>

<style scoped>
.table-responsive {
  overflow: auto;
  height: 300px;
}
.table-responsive td {
  max-width: 205px;
  overflow-x: auto;
}
</style>
