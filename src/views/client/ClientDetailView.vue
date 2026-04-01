<template>
  <div class="page">
    <div class="page-wrapper">
      <div class="container-xl">
        <!-- Page title -->
        <div class="page-header d-print-none">
          <div class="row align-items-center">
            <div class="col">
              <!-- Page pre-title -->
              <div class="page-pretitle"></div>
              <h2 class="page-title">عرض عميل</h2>
            </div>
          </div>
        </div>
      </div>
      <div class="page-body">
        <div class="container-xl">
          <div class="row row-cards">
            <div class="col-12 col-lg-6">
              <div class="card">
                <div class="card-header">
                  <h4 class="card-title">نظرة عامة حول العميل</h4>
                  <div class="btn-list flex-nowrap card-actions">
                    <button
                      v-if="
                        role == ROLES.ADMIN ||
                        role == ROLES.RECEPTIONIST ||
                        role == ROLES.DOCTOR
                      "
                      @click="
                        $router.push({ name: 'edit_client', params: { id: client.id } })
                      "
                      class="btn d-sm-inline-block"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler icon-tabler-edit"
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
                          d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                        ></path>
                        <path
                          d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                        ></path>
                        <path d="M16 5l3 3"></path>
                      </svg>
                      <span class="mx-1">تعديل</span>
                    </button>
                    <button
                      v-if="role == ROLES.ADMIN"
                      @click="
                        $router.push({
                          name: 'moderations_object',
                          params: { content_type_id: 5, object_id: client.id },
                        })
                      "
                      class="btn d-sm-inline-block"
                    >
                      <!-- Download SVG icon from http://tabler-icons.io/i/history -->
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
                        <polyline points="12 8 12 12 14 14" />
                        <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                      </svg>
                      <span class="mx-1">تاريخ التعديل</span>
                    </button>

                    <template v-if="client.status == 1">
                      <button
                        v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR"
                        @click="openModal(client.id)"
                        class="btn btn-danger d-sm-inline-block"
                      >
                        <span class="mx-1">حظر</span>
                      </button>
                    </template>
                  </div>
                </div>
                <div class="card-body">
                  <div v-if="client?.status == 0" class="row">
                    <div class="col-12">
                      <div class="alert alert-danger alert-dismissible" role="alert">
                        <div class="d-flex">
                          <div>
                            <!-- Download SVG icon from http://tabler-icons.io/i/info-circle -->
                            <!-- SVG icon code with class="alert-icon" -->
                          </div>
                          <div>
                            <h4 class="alert-title">محظور</h4>
                            <div class="text-muted">هذا العميل تم حظره!</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div v-if="client?.moderation_status == 0" class="row">
                    <div class="col-12">
                      <div class="alert alert-info alert-dismissible" role="alert">
                        <div class="d-flex">
                          <div>
                            <!-- Download SVG icon from http://tabler-icons.io/i/info-circle -->
                            <!-- SVG icon code with class="alert-icon" -->
                          </div>
                          <div>
                            <h4 class="alert-title">تحت الموافقة</h4>
                            <div class="text-muted">
                              هذا العنصر لازال يتطلب موافقة المدير على التعديلات
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12">
                      <div class="row">
                        <div class="card-body p-1 text-center">
                          <span class="avatar avatar-xl mb-3">
                            <img
                              :src="client.photo"
                              style="max-width: 2.5cm; max-height: 2.5cm"
                            />
                          </span>
                          <h3 v-if="client.name" class="m-0 mb-3">{{ client.name }}</h3>
                          <h3 v-else-if="client.name_en" class="m-0 mb-3">
                            {{ client.name_en }}
                          </h3>
                          <a
                            class="input-group-text"
                            v-if="client.passport && !client.passport?.name"
                            :href="client.passport"
                            target="_blank"
                          >
                            <span
                              class="avatar avatar-md ms-2"
                              :style="{ backgroundImage: `url(${client.passport})` }"
                            ></span>
                          </a>
                        </div>
                      </div>
                      <div class="row divide-y">
                        <br />
                        <div class="col-3">
                          <label class="form-label">تاريخ الميلاد</label>
                          <div class="form-control-plaintext">{{ client.dob }}</div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">الجنسية</label>
                          <div class="form-control-plaintext">
                            {{ client.nationality_display }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">المهنة</label>
                          <div class="form-control-plaintext">
                            {{ client.occupation_name }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">الحالة الاجتماعية</label>
                          <div class="form-control-plaintext">
                            {{ client.marital_status_display }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-3">
                          <label class="form-label">رقم الهاتف</label>
                          <div class="form-control-plaintext">{{ client.mobile }}</div>
                        </div>

                        <div class="col-3">
                          <label class="form-label">رقم الجواز</label>
                          <div class="form-control-plaintext">
                            {{ client.passport_no }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">مكان الإصدار</label>
                          <div class="form-control-plaintext">
                            {{ client.place_of_issue }}
                          </div>
                        </div>
                        <div class="col-3">
                          <label class="form-label">تاريخ الإصدار</label>
                          <div class="form-control-plaintext">
                            {{ client.date_of_issue }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-4">
                          <label class="form-label"> طول العميل </label>
                          <div class="form-control-plaintext">
                            <template v-if="client.height"
                              >{{ client.height }} سم</template
                            >
                            <template v-else>-</template>
                          </div>
                        </div>
                        <div class="col-8">
                          <label class="form-label">تاريخ آخر فحص</label>
                          <div class="form-control-plaintext">
                            {{ get_last_date_tests() || "-" }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div v-if="client.notes" class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-12">
                          <label class="form-label"> ملاحظات</label>
                          <div class="form-control-plaintext">
                            {{ client.notes || "-" }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div class="card">
                <div class="card-header">
                  <h4 class="card-title">بيانات المكتب</h4>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-12">
                      <div class="row">
                        <br />
                        <div class="col-4">
                          <label class="form-label">رقم الطلب</label>
                          <div class="form-control-plaintext">
                            {{ client.application_no || "-" }}
                          </div>
                        </div>
                        <div class="col-4">
                          <label class="form-label">رقم الخطاب</label>
                          <div class="form-control-plaintext">
                            {{ client.letter_no || "-" }}
                          </div>
                        </div>
                        <div class="col-4">
                          <label class="form-label">تاريخ الخطاب</label>
                          <div class="form-control-plaintext">
                            {{ get_letter_date() || "-" }}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="row divide-y">
                        <br />
                        <div class="col-6">
                          <label class="form-label"> اسم المكتب</label>
                          <div class="form-control-plaintext">
                            {{ client.office_name || "-" }}
                          </div>
                        </div>
                        <div class="col-6">
                          <label class="form-label"> اسم المندوب</label>
                          <div class="form-control-plaintext">
                            {{ client.agent_name || "-" }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-12 col-lg-6">
              <InternalNote :clientID="clientID"></InternalNote>
              <br />
              <div
                v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR || role == ROLES.LAB"
                class="col-12"
              >
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">عينات الدم</h4>
                    <div class="card-actions">
                      <button
                        v-if="role == ROLES.ADMIN || role == ROLES.LAB"
                        @click="
                          $router.push({
                            name: 'height_client',
                            params: { id: client.id },
                          })
                        "
                        class="btn-sm btn btn-primary"
                      >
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
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        عينة دم جديدة
                      </button>
                    </div>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div class="table-responsive">
                          <table
                            class="table card-table table-vcenter table-striped table-hover"
                          >
                            <thead>
                              <tr>
                                <th class="w-1">#</th>
                                <th>كود العينة</th>
                                <th class="text-center">تاريخ العينة</th>
                                <th class="w-1 text-end">الإجراءات</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr
                                v-for="sample in height_blood_samples"
                                :key="sample.blood_test_uid"
                              >
                                <td>
                                  <span class="text-muted small">#{{ sample.id }}</span>
                                </td>

                                <td>
                                  <div class="d-flex align-items-center">
                                    <code class="text-muted fw-bold font-monospace">
                                      {{ sample.blood_test_uid }}
                                    </code>
                                  </div>
                                </td>

                                <td class="text-center text-muted small text-nowrap">
                                  <div
                                    class="d-flex align-items-center justify-content-center"
                                  >
                                    {{ formate_datetime(sample.created) }}
                                  </div>
                                </td>

                                <td class="text-end">
                                  <div class="btn-list flex-nowrap justify-content-end">
                                    <button
                                      v-if="
                                        sample.has_report == 0 &&
                                        (role == ROLES.ADMIN || role == ROLES.DOCTOR)
                                      "
                                      class="btn btn-icon btn-primary"
                                      title="إضافة فحص"
                                      @click="
                                        $router.push({
                                          name: 'add_report_for_blood_sample',
                                          params: {
                                            height_blood_sample_uid:
                                              sample.blood_test_uid,
                                          },
                                        })
                                      "
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="icon icon-tabler-file-plus"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        stroke-width="2"
                                        stroke="currentColor"
                                        fill="none"
                                      >
                                        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                                        <path
                                          d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                                        />
                                        <path d="M12 11l0 6" />
                                        <path d="M9 14l6 0" />
                                      </svg>
                                    </button>

                                    <button
                                      class="btn btn-icon btn-white"
                                      title="كود العينة"
                                      @click="open_sample_code(sample)"
                                    >
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="icon icon-tabler-barcode"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        stroke-width="2"
                                        stroke="currentColor"
                                        fill="none"
                                      >
                                        <path d="M4 7v-1a2 2 0 0 1 2 -2h2" />
                                        <path d="M4 17v1a2 2 0 0 0 2 2h2" />
                                        <path d="M16 4h2a2 2 0 0 1 2 2v1" />
                                        <path d="M16 20h2a2 2 0 0 0 2 -2v-1" />
                                        <path d="M5 11h1v2h-1z" />
                                        <path d="M10 11l0 2" />
                                        <path d="M14 11h1v2h-1z" />
                                        <path d="M19 11l0 2" />
                                      </svg>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <br />
              <div v-if="role == ROLES.ADMIN || role == ROLES.DOCTOR" class="col-12">
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">فحوصات العميل</h4>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div class="table-responsive">
                          <div class="table-responsive">
                            <table
                              class="table card-table table-vcenter table-striped table-hover"
                            >
                              <thead>
                                <tr>
                                  <th class="w-1 text-center">الحالة</th>
                                  <th class="text-center">تاريخ الفحص</th>
                                  <th class="text-center">كود العينة</th>
                                  <th class="text-center">التقارير الصادرة</th>
                                  <th class="w-1 text-end">الإجراءات</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr v-for="report in reports" :key="report.report_uid">
                                  <td>
                                    <div class="d-flex justify-content-center">
                                      <span
                                        :class="[
                                          'status-dot status-dot-animated',
                                          report.moderation_status == 0
                                            ? 'bg-warning'
                                            : 'bg-success',
                                        ]"
                                        :title="
                                          report.moderation_status == 0
                                            ? 'قيد المراجعة'
                                            : 'تم الاعتماد'
                                        "
                                      ></span>
                                    </div>
                                  </td>

                                  <td class="text-center text-muted small">
                                    {{ report.report_date }}
                                  </td>

                                  <td class="text-center">
                                    <code class="text-azure fw-bold font-monospace">
                                      {{ report.sample_data.blood_test_uid }}
                                    </code>
                                  </td>

                                  <td class="text-center">
                                    <DropDown :count="report.reports_issues?.length">
                                      <div class="dropdown-header">
                                        قائمة التقارير المصدرة
                                      </div>

                                      <a
                                        v-for="issue in report.reports_issues"
                                        :key="issue.id"
                                        @click.prevent="open_report_issue(issue)"
                                        href="#"
                                        class="dropdown-item d-flex align-items-center"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          :class="[
                                            'icon me-2',
                                            issue.status == 1 ? 'text-green' : 'text-red',
                                          ]"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          stroke-width="2"
                                          stroke="currentColor"
                                          fill="none"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <path
                                            d="M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2"
                                          />
                                          <path
                                            d="M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4"
                                          />
                                          <rect
                                            x="7"
                                            y="13"
                                            width="10"
                                            height="8"
                                            rx="2"
                                          />
                                        </svg>

                                        <span
                                          :class="[
                                            'badge badge-sm me-2',
                                            issue.is_english
                                              ? 'bg-info-lt'
                                              : 'bg-success-lt',
                                          ]"
                                        >
                                          {{ issue.is_english ? "EN" : "AR" }}
                                        </span>

                                        <span class="flex-fill"
                                          >تقرير {{ issue.created }}</span
                                        >
                                      </a>

                                      <div class="dropdown-divider"></div>

                                      <button
                                        v-if="client.name"
                                        @click="creat_new_issue(report)"
                                        class="dropdown-item"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          class="icon me-2 text-muted"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          stroke-width="2"
                                          stroke="currentColor"
                                          fill="none"
                                        >
                                          <path
                                            d="M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
                                          />
                                          <path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5" />
                                          <path
                                            d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73"
                                          />
                                          <line x1="6" y1="9" x2="18" y2="9" />
                                          <line x1="6" y1="12" x2="9" y2="12" />
                                          <line x1="6" y1="15" x2="8" y2="15" />
                                        </svg>
                                        إصدار تقرير (AR)
                                      </button>

                                      <button
                                        v-if="client.name_en"
                                        @click="creat_new_issue(report, true)"
                                        class="dropdown-item"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          class="icon me-2 text-info"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          stroke-width="2"
                                          stroke="currentColor"
                                          fill="none"
                                        >
                                          <path
                                            d="M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"
                                          />
                                          <path d="M13 17.5v4.5l2 -1.5l2 1.5v-4.5" />
                                          <path
                                            d="M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73"
                                          />
                                          <line x1="6" y1="9" x2="18" y2="9" />
                                          <line x1="6" y1="12" x2="9" y2="12" />
                                          <line x1="6" y1="15" x2="8" y2="15" />
                                        </svg>
                                        إصدار تقرير (EN)
                                      </button>
                                    </DropDown>
                                  </td>

                                  <td class="text-end">
                                    <div class="btn-list flex-nowrap justify-content-end">
                                      <button
                                        v-if="role == ROLES.ADMIN"
                                        @click="
                                          $router.push({
                                            name: 'moderations_object',
                                            params: {
                                              content_type_id: 7,
                                              object_id: report.id,
                                            },
                                          })
                                        "
                                        class="btn btn-white btn-icon"
                                        title="سجل المراجعة"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          class="icon"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          stroke-width="2"
                                          stroke="currentColor"
                                          fill="none"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          />
                                          <polyline points="12 8 12 12 14 14" />
                                          <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                                        </svg>
                                      </button>

                                      <button
                                        class="btn btn-white btn-icon"
                                        title="تعديل الفحص"
                                        @click="
                                          $router.push({
                                            name: 'edit_report',
                                            params: { id: report.report_uid },
                                          })
                                        "
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          class="icon"
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          stroke-width="2"
                                          stroke="currentColor"
                                          fill="none"
                                        >
                                          <path
                                            stroke="none"
                                            d="M0 0h24v24H0z"
                                            fill="none"
                                          ></path>
                                          <path
                                            d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                                          ></path>
                                          <path
                                            d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                                          ></path>
                                          <path d="M16 5l3 3"></path>
                                        </svg>
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <br />
              <div v-if="role == ROLES.ADMIN" class="col-12">
                <div class="card">
                  <div class="card-header">
                    <h4 class="card-title">سجل العميل</h4>
                  </div>
                  <div class="card-body p-0">
                    <div class="row">
                      <div class="col-12">
                        <div
                          class="client-logs-table table-responsive"
                          ref="scrollContainer"
                        >
                          <table
                            class="table card-table table-vcenter table-striped table-hover"
                          >
                            <thead>
                              <tr>
                                <th>المستخدم</th>
                                <th>الإجراء / الوصف</th>
                                <th class="w-1 text-center">التاريخ</th>
                              </tr>
                            </thead>
                            <infinite-scroll
                              api-endpoint="/api/client-logs/"
                              :id="clientID"
                              :container="$refs.scrollContainer"
                            >
                              <template v-slot="{ item }">
                                <tr>
                                  <td class="text-nowrap">
                                    <div class="d-flex align-items-center">
                                      <span class="avatar avatar-xs me-2 bg-muted-lt">
                                        {{ item.actor?.charAt(0) || "U" }}
                                      </span>
                                      <div class="font-weight-medium">
                                        {{ item.actor }}
                                      </div>
                                    </div>
                                  </td>

                                  <td>
                                    <div class="text-dark">
                                      <span class="fw-bold text-muted">{{
                                        item.verb
                                      }}</span>
                                    </div>
                                    <div class="text-muted small mt-1">
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="icon icon-inline me-1"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        stroke-width="2"
                                        stroke="currentColor"
                                        fill="none"
                                      >
                                        <path d="M12 8l0 4l2 2" />
                                        <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
                                      </svg>
                                      منذ {{ item.timesince }}
                                    </div>
                                  </td>

                                  <td class="text-nowrap text-center">
                                    <div
                                      class="text-muted small d-flex align-items-center justify-content-center"
                                    >
                                      {{ formate_datetime(item.timestamp) }}
                                    </div>
                                  </td>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Use the existing ModalWindow component -->

  <ModalWindow :visible="showModal" @close="showModal = false">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">حظر العميل</h5>
      </div>
      <div class="modal-body">
        <div class="mb-3">
          <label for="noteText" class="form-label">ملاحظة</label>
          <textarea v-model="note" class="form-control" id="noteText" rows="3"></textarea>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary ms-auto" @click="confirmBlock">تأكيد</button>
        <button class="btn" @click="showModal = false">إلغاء</button>
      </div>
    </div>
  </ModalWindow>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { useUiStore } from "@/store/ui";

import DropDown from "@/components/ui/DropDown.vue";
import InternalNote from "@/components/ui/InternalNote.vue";
import ModalWindow from "@/components/ui/ModalWindow.vue";
import InfiniteScroll from "@/components/ui/InfiniteScroll.vue";
import { formate_datetime } from "@/utils/utils.js";
import { ROLES } from "@/constants.js";
import api from "@/services/api";

// --- State ---
const route = useRoute();
const ui = useUiStore();
const router = useRouter();
const auth = useAuthStore();
const client = ref({});
const reports = ref([]);
const height_blood_samples = ref([]);

const showModal = ref(false);
const selectedClientId = ref(null);
const note = ref("");
const form_errors = ref([]);
const isLoading = ref(false);

// --- Helpers ---
const role = computed(() => auth.user?.role);

const clientID = computed(() => route.params.id);

// --- Actions ---
const open_sample_code = (sample) => {
  const url = router.resolve({
    name: "examination_label",
    params: { height_blood_sample_uid: sample.blood_test_uid },
  });
  window.open(url.href, "_blank");
};

const open_report_issue = (issue) => {
  const routeName = issue.is_english
    ? "report_issue_with_pin_en"
    : "report_issue_with_pin";

  const url = router.resolve({
    name: routeName,
    params: { pin: issue.random_pin, issue_uid: issue.issue_uid },
  });
  window.open(url.href, "_blank");
};

const getData = async () => {
  try {
    const response = await api.get(`/api/client/${client.value.id}/`);
    let height_blood_samples_response;
    let reports_response;

    if (role.value == ROLES.ADMIN || role.value == ROLES.DOCTOR) {
      reports_response = await api.get(`/api/report/?report_client=${client.value?.id}`);
    }

    if (
      role.value == ROLES.ADMIN ||
      role.value == ROLES.DOCTOR ||
      role.value == ROLES.LAB
    ) {
      height_blood_samples_response = await api.get(
        `/api/sample/?client=${client.value?.id}`
      );
    }

    if (response) client.value = response.data;
    if (reports_response) reports.value = reports_response.data.results;
    if (height_blood_samples_response)
      height_blood_samples.value = height_blood_samples_response.data.results;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

const openModal = (id) => {
  selectedClientId.value = id;
  showModal.value = true;
};

const confirmBlock = async () => {
  if (!note.value) {
    alert("يجب عليك تقديم ملاحظة قبل حظر العميل.");
    return;
  }

  showModal.value = false;

  try {
    const url = `/api/client/${selectedClientId.value}/block/`;
    await api.post(url, {
      status: 0,
      note: note.value,
    });
    client.value.status = 0;
  } catch (error) {
    form_errors.value = error.response.data.fields;
  }
};

const creat_new_issue = async (report, is_english = false) => {
  if (
    (await confirm(
      "إذا أصدرت تقرير جديد سيتم إلغاء التقرير السابق لهذا الفحص بدون عودة."
    )) !== true
  )
    return false;
  isLoading.value = true;

  try {
    const issue_response = await api.post("/api/report-issue/", {
      report: report.id,
      is_english: is_english,
    });

    report.reports_issues.forEach(function (issue) {
      issue.status = 0;
    });
    ui.notify("تم إصدار التقرير بنجاح", "success");

    report.reports_issues.unshift(issue_response.data);
  } catch (error) {
    console.error("Error creating new issue:", error);
  } finally {
    isLoading.value = false;
  }
};

const get_last_date_tests = () => {
  return reports.value[0]?.report_date;
};

const get_letter_date = () => {
  return client.value.letter_date;
};

// --- Lifecycle ---
onMounted(() => {
  client.value.id = route.params.id;
  getData();
});
</script>

<style scoped>
.client-logs-table {
  max-height: 583px;
}
</style>
