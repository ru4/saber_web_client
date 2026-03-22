<template>
  <SideBar />

  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <div class="page-pretitle"></div>
              <h2 class="page-title">الرئيسية</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <!-- Search -->
            <div class="col-12">
              <div class="mb-2 flex-grow-1">
                <form
                  v-if="!ismultiSearch"
                  v-on:submit.prevent="searchForm"
                  id="single-search"
                >
                  <div class="input-group input-group-flat" @click.prevent="searchForm">
                    <span class="input-group-text bg-white">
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
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <circle cx="10" cy="10" r="7"></circle>
                        <line x1="21" y1="21" x2="15" y2="15"></line>
                      </svg>
                    </span>
                    <input
                      autocomplete="off"
                      v-model="searchTerm"
                      type="text"
                      class="form-control form-control-lg"
                      :placeholder="
                        role == 5 ? 'البحث برقم العينة...' : 'بحث بالاسم أو برقم الجواز…'
                      "
                      :aria-label="
                        role == 5
                          ? 'البحث برقم العينة...'
                          : 'البحث بالاسم أو برقم الجواز…'
                      "
                    />
                    <span v-if="role != 5" class="input-group-text">
                      <a
                        href="#"
                        @click.prevent="toggleInputs"
                        class="link-secondary ms-2"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          class="icon"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M3 8l3 -3l3 3" />
                          <path d="M3 16l3 3l3 -3" />
                          <path d="M6 5l0 14" />
                          <path d="M13 6l7 0" />
                          <path d="M13 12l7 0" />
                          <path d="M13 18l7 0" />
                        </svg>
                      </a>
                    </span>
                  </div>
                </form>
                <form v-else id="multi-search">
                  <div class="input-group input-group-flat">
                    <span class="input-group-text bg-white" @click.prevent="searchForm">
                      <a href="#" class="link-secondary ms-2">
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
                          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                          <circle cx="10" cy="10" r="7"></circle>
                          <line x1="21" y1="21" x2="15" y2="15"></line>
                        </svg>
                      </a>
                    </span>
                    <textarea
                      v-model="searchTerms"
                      class="form-control form-control-lg"
                      rows="4"
                      placeholder="بحث متعدد بأرقام الجوازات…"
                    ></textarea>
                    <span class="input-group-text">
                      <a
                        href="#"
                        @click.prevent="toggleInputs"
                        class="link-secondary ms-2"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          class="icon"
                        >
                          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                          <path d="M3 8l3 -3l3 3" />
                          <path d="M3 16l3 3l3 -3" />
                          <path d="M6 5l0 14" />
                          <path d="M13 6l7 0" />
                          <path d="M13 12l7 0" />
                          <path d="M13 18l7 0" />
                        </svg>
                      </a>
                    </span>
                  </div>
                </form>
              </div>
            </div>

            <div class="hr mb-1"></div>

            <!-- ── Main Count Cards ── -->
            <div class="col-12">
              <div class="row row-cards">
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-blue text-white avatar">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-users"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                              <circle cx="9" cy="7" r="4"></circle>
                              <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
                              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                              <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"></path>
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium font-lg">
                            {{ formatNumber(client_count) }}
                          </div>
                          <div class="text-muted">عدد العملاء</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-green text-white avatar">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-test-pipe"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                              <path
                                d="M20 8.04l-12.122 12.124a2.857 2.857 0 1 1 -4.041 -4.04l12.122 -12.124"
                              ></path>
                              <path d="M7 13h8"></path>
                              <path d="M19 15l1.5 1.6a2 2 0 1 1 -3 0l1.5 -1.6z"></path>
                              <path d="M15 3l6 6"></path>
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(sample_count) }}
                          </div>
                          <div class="text-muted">عدد العينات</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-twitter text-white avatar">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-file-analytics"
                              width="44"
                              height="44"
                              viewBox="0 0 24 24"
                              stroke-width="1.5"
                              stroke="#ffffff"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                              <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                              <path
                                d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                              />
                              <path d="M9 17l0 -5" />
                              <path d="M12 17l0 -1" />
                              <path d="M15 17l0 -3" />
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(test_count) }}
                          </div>
                          <div class="text-muted">عدد الفحوصات</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-twitter text-white avatar">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              class="icon icon-tabler icon-tabler-certificate"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              stroke-width="2"
                              stroke="currentColor"
                              fill="none"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                              <circle cx="15" cy="15" r="3"></circle>
                              <path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5"></path>
                              <path
                                d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73"
                              ></path>
                              <line x1="6" y1="9" x2="18" y2="9"></line>
                              <line x1="6" y1="12" x2="9" y2="12"></line>
                              <line x1="6" y1="15" x2="8" y2="15"></line>
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(report_count) }}
                          </div>
                          <div class="text-muted">عدد التقارير الصادرة</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ── Extra Count Cards (admin only) ── -->
            <div v-if="role == 1" class="col-12">
              <div class="row row-cards">
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-warning text-white avatar">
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
                              <circle cx="12" cy="12" r="9" />
                              <line x1="12" y1="8" x2="12" y2="12" />
                              <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(pending_moderation_count) }}
                          </div>
                          <div class="text-muted">بانتظار الموافقة</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-orange text-white avatar">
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
                              <path
                                d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"
                              />
                              <rect x="9" y="3" width="6" height="4" rx="2" />
                              <line x1="9" y1="12" x2="9.01" y2="12" />
                              <line x1="13" y1="12" x2="15" y2="12" />
                              <line x1="9" y1="16" x2="9.01" y2="16" />
                              <line x1="13" y1="16" x2="15" y2="16" />
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(active_notes_count) }}
                          </div>
                          <div class="text-muted">ملاحظات نشطة</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-red text-white avatar">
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
                              <circle cx="12" cy="12" r="9" />
                              <line x1="5.7" y1="5.7" x2="18.3" y2="18.3" />
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(blocked_count) }}
                          </div>
                          <div class="text-muted">عملاء محظورون</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="col-sm-6 col-lg-3">
                  <div class="card card-sm">
                    <div class="card-body">
                      <div class="row align-items-center">
                        <div class="col-auto">
                          <span class="bg-danger text-white avatar">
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
                              <circle cx="12" cy="12" r="9" />
                              <line x1="12" y1="8" x2="12" y2="12" />
                              <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                          </span>
                        </div>
                        <div class="col">
                          <div class="font-weight-medium">
                            {{ formatNumber(unfit_count) }}
                          </div>
                          <div class="text-muted">نتائج غير لائق</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ── Waiting Lists ── -->
            <div class="col-12">
              <div class="row row-cards">
                <div
                  v-if="role == 1 || role == 5"
                  :class="['col-sm-12', { 'col-lg-6': role === 1 }]"
                >
                  <div class="card">
                    <div class="card-body">
                      <h3 class="card-title">العملاء في انتظار نتيجة الفحص</h3>
                      <div class="table-responsive" ref="scrollContainerTestReport">
                        <table
                          class="table card-table table-vcenter text-nowrap datatable table-striped table-hover"
                        >
                          <thead>
                            <tr>
                              <th>اسم العميل</th>
                              <th class="text-center">رقم الجواز</th>
                              <th class="text-center">تاريخ</th>
                            </tr>
                          </thead>
                          <infinite-scroll
                            api-endpoint="/api/client-without-testreport/"
                            :container="$refs.scrollContainerTestReport"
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
                                  <span class="avatar avatar-sm mx-2"
                                    ><img :src="item.photo"
                                  /></span>
                                  {{ item.name }}
                                </td>
                                <td class="text-center">{{ item.passport_no }}</td>
                                <td class="text-center">{{ get_date(item.created) }}</td>
                              </tr>
                            </template>
                          </infinite-scroll>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  v-if="role == 1 || role == 4"
                  :class="['col-sm-12', { 'col-lg-6': role === 1 }]"
                >
                  <div class="card">
                    <div class="card-body">
                      <h3 class="card-title">العملاء في انتظار سحب عينة الدم</h3>
                      <div class="table-responsive" ref="scrollContainer">
                        <table
                          class="table card-table table-vcenter text-nowrap datatable table-striped table-hover"
                        >
                          <thead>
                            <tr>
                              <th>اسم العميل</th>
                              <th class="text-center">رقم الجواز</th>
                              <th class="text-center">تاريخ</th>
                            </tr>
                          </thead>
                          <infinite-scroll
                            api-endpoint="/api/client-without-bloodtest/"
                            :container="$refs.scrollContainer"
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
                                  <span class="avatar avatar-sm mx-2"
                                    ><img :src="item.photo"
                                  /></span>
                                  {{ item.name }}
                                </td>
                                <td class="text-center">{{ item.passport_no }}</td>
                                <td class="text-center">{{ get_date(item.created) }}</td>
                              </tr>
                            </template>
                          </infinite-scroll>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ── Admin Tables ── -->
            <template v-if="role == 1">
              <!-- Pending Moderation -->
              <div class="d-flex flex-wrap gap-3">
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">طلبات الموافقة المعلقة</h3>
                    <div class="card-actions">
                      <router-link to="/admin/moderations/" class="btn btn-sm btn-primary"
                        >عرض الكل</router-link
                      >
                    </div>
                  </div>
                  <div class="table-responsive">
                    <table class="table card-table table-vcenter text-nowrap table-hover">
                      <thead>
                        <tr>
                          <th>العميل</th>
                          <th class="text-center">الحقل المعدل</th>
                          <th class="text-center">بواسطة</th>
                          <th class="text-center">التاريخ</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="mod in pending_moderations" :key="mod.id">
                          <td>{{ mod.name }}</td>
                          <td class="text-center">
                            <span
                              v-for="(field, key) in mod.proposed_data"
                              :key="key"
                              class="badge bg-yellow-lt me-1"
                            >
                              {{ field.verbose_name || key }}
                            </span>
                          </td>
                          <td class="text-center">{{ mod.created_by }}</td>
                          <td class="text-center">{{ get_date(mod.created_at) }}</td>
                          <td class="text-end">
                            <router-link
                              :to="`/client/detail/${mod.object_id}/`"
                              class="btn btn-sm"
                            >
                              مراجعة
                            </router-link>
                          </td>
                        </tr>
                        <tr v-if="!pending_moderations.length">
                          <td colspan="5" class="text-center text-muted">
                            لا توجد طلبات معلقة
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Clients with active internal notes -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">عملاء بملاحظات نشطة</h3>
                  </div>
                  <div class="table-responsive">
                    <table class="table card-table table-vcenter text-nowrap table-hover">
                      <thead>
                        <tr>
                          <th>العميل</th>
                          <th class="text-center">الملاحظة</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="note in active_notes" :key="note.id">
                          <td>{{ note.client_name }}</td>
                          <td class="text-center">{{ note.note }}</td>
                          <td class="text-end">
                            <router-link
                              :to="`/client/detail/${note.client}/`"
                              class="btn btn-sm"
                              >عرض</router-link
                            >
                          </td>
                        </tr>
                        <tr v-if="!active_notes.length">
                          <td colspan="4" class="text-center text-muted">
                            لا توجد ملاحظات نشطة
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Top 10 Offices -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">أكثر المكاتب نشاطاً هذا الشهر</h3>
                  </div>
                  <div class="table-responsive">
                    <table class="table card-table table-vcenter text-nowrap table-hover">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>اسم المكتب</th>
                          <th class="text-center">عدد العملاء</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(office, index) in top_offices" :key="office.id">
                          <td>{{ index + 1 }}</td>
                          <td>{{ office.name }}</td>
                          <td class="text-center">
                            <span class="badge bg-blue">{{ office.client_count }}</span>
                          </td>
                        </tr>
                        <tr v-if="!top_offices.length">
                          <td colspan="3" class="text-center text-muted">
                            لا توجد بيانات
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Fit vs Unfit donut -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">نسبة اللياقة</h3>
                  </div>
                  <div class="card-body">
                    <FitUnfitChart :fit="fit_count" :unfit="unfit_count" />
                  </div>
                </div>
                <!-- Top Occupations -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">أكثر المهن شيوعاً</h3>
                  </div>
                  <div class="table-responsive">
                    <table class="table card-table table-vcenter text-nowrap table-hover">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>المهنة</th>
                          <th class="text-center">عدد العملاء</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(occupation, index) in top_occupations"
                          :key="occupation.id"
                        >
                          <td>{{ index + 1 }}</td>
                          <td>{{ occupation.name }}</td>
                          <td class="text-center">
                            <span class="badge bg-green">{{
                              occupation.client_count
                            }}</span>
                          </td>
                        </tr>
                        <tr v-if="!top_occupations.length">
                          <td colspan="3" class="text-center text-muted">
                            لا توجد بيانات
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Reports by office bar chart -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">الفحوصات حسب المكتب</h3>
                  </div>
                  <div class="card-body">
                    <ReportsByOfficeChart :data="reports_by_office" />
                  </div>
                </div>
                <!-- Blood test results bar chart -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">نتائج فحوصات الدم</h3>
                  </div>
                  <div class="card-body">
                    <BloodTestChart :data="blood_test_stats" />
                  </div>
                </div>
                <!-- Clients by Place of Issue Map -->
                <div class="card card-sm flex-fill">
                  <div class="card-header">
                    <h3 class="card-title">العملاء حسب مكان الإصدار</h3>
                  </div>
                  <div class="card-body p-2">
                    <ClientsByPlaceOfIssueMap />
                  </div>
                </div>
              </div>
            </template>

            <!-- Main chart (all roles) -->
            <div class="col-lg-12">
              <div class="card">
                <div class="card-body">
                  <h3 class="card-title">الإحصائيات (آخر 30 يوم)</h3>
                  <div>
                    <ClientsChart />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterBar />
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, getCurrentInstance } from "vue";
import FooterBar from "@/components/FooterBar.vue";
import SideBar from "@/components/SideBar.vue";
import InfiniteScroll from "@/components/InfiniteScroll.vue";
import { get_date } from "@/script.js";
import ClientsChart from "@/components/ClientsChart.vue";
import FitUnfitChart from "@/components/FitUnfitChart.vue";
import ReportsByOfficeChart from "@/components/ReportsByOfficeChart.vue";
import BloodTestChart from "@/components/BloodTestChart.vue";
import ClientsByPlaceOfIssueMap from "@/components/ClientsByPlaceOfIssueMap.vue";

export default {
  components: {
    FooterBar,
    SideBar,
    InfiniteScroll,
    ClientsChart,
    FitUnfitChart,
    ReportsByOfficeChart,
    BloodTestChart,
    ClientsByPlaceOfIssueMap,
  },
  setup() {
    const { proxy } = getCurrentInstance();
    const axios = proxy.axios;

    // ──  state ──
    const client_count = ref("");
    const test_count = ref("");
    const report_count = ref("");
    const sample_count = ref("");
    const searchTerm = ref("");
    const searchTerms = ref("");
    const ismultiSearch = ref(false);

    const pending_moderation_count = ref(0);
    const active_notes_count = ref(0);
    const blocked_count = ref(0);
    const unfit_count = ref(0);
    const fit_count = ref(0);
    const pending_moderations = ref([]);
    const active_notes = ref([]);
    const top_offices = ref([]);
    const reports_by_office = ref([]);
    const blood_test_stats = ref({});
    const top_occupations = ref([]);

    const role = computed(() => proxy.$store.getters.getUser.role);

    const toggleInputs = () => {
      ismultiSearch.value = !ismultiSearch.value;
    };

    const formatNumber = (number) => {
      return new Intl.NumberFormat("en-US").format(number);
    };

    const searchForm = () => {
      if (searchTerm.value && !ismultiSearch.value) {
        if (role.value === "5") {
          proxy.$router.push(`/sample/?search=${searchTerm.value}`);
        } else {
          proxy.$router.push(`/client/?search=${searchTerm.value}`);
        }
      } else if (searchTerms.value && ismultiSearch.value) {
        const termsArray = searchTerms.value
          .split(/[\s\n]+/)
          .filter((term) => term.trim() !== "");
        const jsonSearchTerms = JSON.stringify(termsArray);
        const encodedSearchTerms = encodeURIComponent(jsonSearchTerms);
        proxy.$router.push(`/client/?search=${encodedSearchTerms}`);
      }
    };

    const getData = async () => {
      // Basic counts (all roles)
      const all_counts_response = await axios.get("/api/all-counts/");
      client_count.value = all_counts_response?.data.clients;
      test_count.value = all_counts_response?.data.tests;
      report_count.value = all_counts_response?.data.report_issues;
      sample_count.value = all_counts_response?.data.blood_samples;

      // Admin-only data
      if (role.value == 1) {
        const [
          extra_counts_res,
          moderations_res,
          notes_res,
          top_offices_res,
          reports_by_office_res,
          blood_test_res,
          top_occupations_res,
        ] = await Promise.all([
          axios.get("/api/extra-counts/"),
          axios.get("/api/moderations/?status=pending&limit=6"),
          axios.get("/api/active-notes/"),
          axios.get("/api/top-offices/"),
          axios.get("/api/reports-by-office/"),
          axios.get("/api/blood-test-stats/"),
          axios.get("/api/top-occupations/"),
        ]);

        pending_moderation_count.value = extra_counts_res?.data.pending_moderation;
        active_notes_count.value = extra_counts_res?.data.active_notes;
        blocked_count.value = extra_counts_res?.data.blocked_clients;
        unfit_count.value = extra_counts_res?.data.unfit;
        fit_count.value = extra_counts_res?.data.fit;

        pending_moderations.value = moderations_res?.data.results || [];
        active_notes.value = notes_res?.data || [];
        top_offices.value = top_offices_res?.data || [];
        reports_by_office.value = reports_by_office_res?.data || [];
        blood_test_stats.value = blood_test_res?.data || {};
        top_occupations.value = top_occupations_res?.data || [];
      }
    };

    onMounted(() => {
      getData();
    });

    return {
      get_date,
      client_count,
      test_count,
      report_count,
      sample_count,
      pending_moderation_count,
      active_notes_count,
      blocked_count,
      unfit_count,
      fit_count,
      pending_moderations,
      active_notes,
      top_offices,
      reports_by_office,
      blood_test_stats,
      top_occupations,
      searchTerm,
      searchTerms,
      ismultiSearch,
      role,
      toggleInputs,
      formatNumber,
      searchForm,
    };
  },
};
</script>

<style scoped>
.table-responsive {
  overflow: auto;
  max-height: 300px;
}
.table-responsive td {
  max-width: 205px;
  overflow-x: auto;
}
</style>
