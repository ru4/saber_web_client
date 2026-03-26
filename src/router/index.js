import { createRouter, createWebHistory } from 'vue-router';
import store from '@/store';
import { ROLES } from '@/constants.js';

// --- View Imports ---
import HomeView from '@/views/HomeView.vue';
import ClientView from '@/views/client/ClientView.vue';
import ClientAddView from '@/views/client/ClientAddView.vue';
import ClientDetailView from '@/views/client/ClientDetailView.vue';
import ChangePasswordView from '@/views/ChangePasswordView.vue';
import AgentView from '@/views/agent/AgentView.vue';
import AgentAddView from '@/views/agent/AgentAddView.vue';
import ClientStatisticsView from '@/views/admin/ClientStatisticsView.vue';
import OfficeView from '@/views/office/OfficeView.vue';
import OfficeAddView from '@/views/office/OfficeAddView.vue';
import OccupationView from '@/views/occupation/OccupationView.vue';
import OccupationAddView from '@/views/occupation/OccupationAddView.vue';
import ClientExaminationLabelView from '@/views/client/ClientExaminationLabelView.vue';
import ClientHeightView from '@/views/sample/ClientHeightView.vue';
import SampleView from '@/views/sample/SampleView.vue';
import ReportView from '@/views/report/ReportView.vue';
import ReportIssueView from '@/views/report/ReportIssueView.vue';
import ReportIssueViewEn from '@/views/report/ReportIssueViewEn.vue';
import ReportIssueAuthView from '@/views/report/ReportIssueAuthView.vue';
import ReportAddView from '@/views/report/ReportAddView.vue';
import LogsView from '@/views/admin/LogsView.vue';
import ModerationsView from '@/views/admin/ModerationsView.vue';
import UserAddView from '@/views/admin/UserAddView.vue';
import UserView from '@/views/admin/UserView.vue';
import LoginOTPView from '@/views/LoginOTPView.vue';
import PageNotFound from '@/views/PageNotFound.vue';
import ClientBlockView from '@/views/admin/ClientBlockView.vue';

const routes = [
  // --- Admin / User Management ---
  {
    path: '/admin/users/:id/',
    name: 'edit_user',
    component: UserAddView,
    meta: { requiresAuth: true, title: 'تعديل مستخدم', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/users/add/',
    name: 'add_user',
    component: UserAddView,
    meta: { requiresAuth: true, title: 'اضافة مستخدم', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/users/',
    name: 'users',
    component: UserView,
    meta: { requiresAuth: true, title: 'المستخدمين', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/logs/',
    name: 'logs',
    component: LogsView,
    meta: { requiresAuth: true, title: 'السجلات', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/client-statistics/',
    name: 'client_statistics',
    component: ClientStatisticsView,
    meta: { requiresAuth: true, title: 'احصائيات العملاء', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/moderations/',
    name: 'moderations',
    component: ModerationsView,
    meta: { requiresAuth: true, title: 'عمليات التعديل', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/moderations/:content_type_id/:object_id/',
    name: 'moderations_object',
    component: ModerationsView,
    meta: { requiresAuth: true, title: 'تعديلات العنصر', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/admin/block-list/',
    name: 'block_list',
    component: ClientBlockView,
    meta: { requiresAuth: true, title: 'قائمة الحظر', authorize: [ROLES.ADMIN] }
  },

  // --- Auth & Profile ---
  {
    path: '/login/',
    name: 'login',
    component: LoginOTPView,
    meta: { title: 'تسجيل الدخول' }
  },
  {
    path: '/change-password/',
    name: 'change_password',
    component: ChangePasswordView,
    meta: { requiresAuth: true, title: 'تغيير كلمة المرور' }
  },

  // --- Clients ---
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true, title: 'الرئيسية' }
  },
  {
    path: '/client/',
    name: 'client',
    component: ClientView,
    meta: { requiresAuth: true, title: 'قائمة العملاء' }
  },
  {
    path: '/client/add/',
    name: 'add_client',
    component: ClientAddView,
    meta: { requiresAuth: true, title: 'اضافة عميل', authorize: [ROLES.ADMIN, ROLES.RECEPTIONIST] }
  },
  {
    path: '/client/:id/',
    name: 'edit_client',
    component: ClientAddView,
    meta: { requiresAuth: true, title: 'تعديل عميل', authorize: [ROLES.ADMIN, ROLES.RECEPTIONIST] }
  },
  {
    path: '/client/detail/:id/',
    name: 'detail_client',
    component: ClientDetailView,
    meta: { requiresAuth: true, title: 'بيانات العميل' }
  },
  {
    path: '/client/detail/:height_blood_sample_uid/examination-label/',
    name: 'examination_label',
    component: ClientExaminationLabelView,
    meta: { requiresAuth: true, title: 'ملصق الفحص' }
  },

  // --- Samples & Height (Lab/Admin/Doctor) ---
  {
    path: '/sample/',
    name: 'sample',
    component: SampleView,
    meta: { requiresAuth: true, title: 'العينات', authorize: [ROLES.ADMIN, ROLES.DOCTOR, ROLES.LAB] }
  },
  {
    path: '/client/height/:id/',
    name: 'height_client',
    component: ClientHeightView,
    meta: { requiresAuth: true, title: 'طول العميل', authorize: [ROLES.ADMIN, ROLES.LAB] }
  },
  {
    path: '/client/height/:id/:blood_test_uid',
    name: 'edit_height_client',
    component: ClientHeightView,
    meta: { requiresAuth: true, title: 'تعديل الطول', authorize: [ROLES.ADMIN, ROLES.LAB] }
  },

  // --- Reports (Doctor/Admin) ---
  {
    path: '/report/',
    name: 'report',
    component: ReportView,
    meta: { requiresAuth: true, title: 'الفحوصات', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: '/report/add/',
    name: 'add_report',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'اضافة فحص', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: '/report/client/:height_blood_sample_uid/add/',
    name: 'add_report_for_blood_sample',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'اضافة فحص عينة', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: '/report/:id/',
    name: 'edit_report',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'تعديل الفحص', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: '/report/issue/:issue_uid/:pin/',
    name: 'report_issue_with_pin',
    component: ReportIssueView,
    meta: { requiresAuth: true, title: 'تقرير طبي', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: "/report/:issue_uid/en/:pin/",
    name: "report_issue_with_pin_en",
    component: ReportIssueViewEn,
    meta: { requiresAuth: true, title: 'Medical Report', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },
  {
    path: '/reports/:uid/',
    name: 'report_issue_issue_uid',
    component: ReportIssueAuthView,
    meta: { title: 'تقرير' }
  },
  {
    path: '/reports/',
    name: 'report_issue_issue',
    component: ReportIssueAuthView,
    meta: { title: 'التقارير', authorize: [ROLES.ADMIN, ROLES.DOCTOR] }
  },

  // --- Office, Agent & Occupation ---
  {
    path: '/office/',
    name: 'office',
    component: OfficeView,
    meta: { requiresAuth: true, title: 'المكاتب', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/office/add/',
    name: 'add_office',
    component: OfficeAddView,
    meta: { requiresAuth: true, title: 'اضافة مكتب', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/office/:id/',
    name: 'edit_office',
    component: OfficeAddView,
    meta: { requiresAuth: true, title: 'تعديل مكتب', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/agent/',
    name: 'agent',
    component: AgentView,
    meta: { requiresAuth: true, title: 'المندوبين', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/agent/add/',
    name: 'add_agent',
    component: AgentAddView,
    meta: { requiresAuth: true, title: 'اضافة مندوب', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/agent/:id/',
    name: 'edit_agent',
    component: AgentAddView,
    meta: { requiresAuth: true, title: 'تعديل مندوب', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/occupation/',
    name: 'occupation',
    component: OccupationView,
    meta: { requiresAuth: true, title: 'المهن', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/occupation/add/',
    name: 'add_occupation',
    component: OccupationAddView,
    meta: { requiresAuth: true, title: 'اضافة مهنة', authorize: [ROLES.ADMIN] }
  },
  {
    path: '/occupation/:id/',
    name: 'edit_occupation',
    component: OccupationAddView,
    meta: { requiresAuth: true, title: 'تعديل مهنة', authorize: [ROLES.ADMIN] }
  },

  // --- 404 ---
  {
    path: '/:pathMatch(.*)*',
    component: PageNotFound,
    meta: { title: '404 - صفحة غير موجودة' }
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  scrollBehavior() { return { top: 0 } },
  routes
});

/**
 * Unified Navigation Guard
 */
router.beforeEach((to, from, next) => {
  const isLoggedIn = store.getters.isLoggedIn;
  const user = store.getters.getUser;
  const userRole = user?.role;

  // 1. Auth Check
  if (to.meta.requiresAuth && !isLoggedIn) {
    return next({ name: 'login' });
  }

  // 2. Role Authorization Check
  if (to.meta.authorize) {
    if (!userRole || !to.meta.authorize.includes(userRole)) {
      return next({ name: 'home' });
    }
  }

  // 3. Document Title Update
  const title = to.meta.title ? `مستشفى صابر | ${to.meta.title}` : 'مستشفى صابر';
  document.title = title;

  next();
});

export default router;