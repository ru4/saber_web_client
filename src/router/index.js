import { createRouter, createWebHistory } from 'vue-router';

import { ROLES } from '@/constants.js';
import i18n from '@/i18n';
import { useAuthStore } from '@/store/auth';

// --- View Imports ---
const ClientView = () => import('@/views/client/ClientView.vue');
const HomeView = () => import('@/views/HomeView.vue');
const ClientAddView = () => import('@/views/client/ClientAddView.vue');
const ClientDetailView = () => import('@/views/client/ClientDetailView.vue');
const ChangePasswordView = () => import('@/views/auth/ChangePasswordView.vue');
const AgentView = () => import('@/views/agent/AgentView.vue');
const AgentAddView = () => import('@/views/agent/AgentAddView.vue');
const ClientStatisticsView = () => import('@/views/admin/ClientStatisticsView.vue');
const OfficeView = () => import('@/views/office/OfficeView.vue');
const OfficeAddView = () => import('@/views/office/OfficeAddView.vue');
const OccupationView = () => import('@/views/occupation/OccupationView.vue');
const OccupationAddView = () => import('@/views/occupation/OccupationAddView.vue');
const SampleLabelView = () => import('@/views/sample/SampleLabelView.vue');
const SampleAddView = () => import('@/views/sample/SampleAddView.vue');
const SampleView = () => import('@/views/sample/SampleView.vue');
const ReportView = () => import('@/views/report/ReportView.vue');
const ReportIssueView = () => import('@/views/reportIssue/ReportIssueView.vue');
const ReportIssueAuthView = () => import('@/views/reportIssue/ReportIssueAuthView.vue');
const ReportAddView = () => import('@/views/report/ReportAddView.vue');
const LogsView = () => import('@/views/admin/LogsView.vue');
const ModerationsView = () => import('@/views/admin/ModerationsView.vue');
const UserAddView = () => import('@/views/admin/user/UserAddView.vue');
const UserView = () => import('@/views/admin/user/UserView.vue');
const LoginOTPView = () => import('@/views/auth/LoginOTPView.vue');
const PageNotFound = () => import('@/components/common/PageNotFound.vue');
const ClientBlockView = () => import('@/views/admin/ClientBlockView.vue');

const routes = [
  // --- Admin / User Management ---
  {
    path: '/admin/users/:id/',
    name: 'edit_user',
    component: UserAddView,
    meta: { requiresAuth: true, title: 'تعديل مستخدم', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/users/add/',
    name: 'add_user',
    component: UserAddView,
    meta: { requiresAuth: true, title: 'اضافة مستخدم', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/users/',
    name: 'users',
    component: UserView,
    meta: { requiresAuth: true, title: 'المستخدمين', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/logs/',
    name: 'logs',
    component: LogsView,
    meta: { requiresAuth: true, title: 'السجلات', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/client-statistics/',
    name: 'client_statistics',
    component: ClientStatisticsView,
    meta: { requiresAuth: true, title: 'احصائيات العملاء', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/moderations/',
    name: 'moderations',
    component: ModerationsView,
    meta: { requiresAuth: true, title: 'عمليات التعديل', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/moderations/:content_type_id/:object_id/',
    name: 'moderations_object',
    component: ModerationsView,
    meta: { requiresAuth: true, title: 'تعديلات العنصر', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/admin/block-list/',
    name: 'block_list',
    component: ClientBlockView,
    meta: { requiresAuth: true, title: 'قائمة الحظر', authorize: [ROLES.ADMIN] },
  },

  // --- Auth & Profile ---
  {
    path: '/login/',
    name: 'login',
    component: LoginOTPView,
    meta: {
      title: 'تسجيل الدخول',
      hideSidebar: true,
    },
  },
  {
    path: '/change-password/',
    name: 'change_password',
    component: ChangePasswordView,
    meta: { requiresAuth: true, title: 'تغيير كلمة المرور' },
  },

  // --- Clients ---
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true, title: 'الرئيسية' },
  },
  {
    path: '/client/',
    name: 'client',
    component: ClientView,
    meta: { requiresAuth: true, title: 'قائمة العملاء' },
  },
  {
    path: '/client/add/',
    name: 'add_client',
    component: ClientAddView,
    meta: { requiresAuth: true, title: 'اضافة عميل', authorize: [ROLES.ADMIN, ROLES.RECEPTIONIST] },
  },
  {
    path: '/client/:id/',
    name: 'edit_client',
    component: ClientAddView,
    meta: {
      requiresAuth: true,
      title: 'تعديل عميل',
      authorize: [ROLES.ADMIN, ROLES.RECEPTIONIST, ROLES.DOCTOR],
    },
  },
  {
    path: '/client/detail/:id/',
    name: 'detail_client',
    component: ClientDetailView,
    meta: { requiresAuth: true, title: 'بيانات العميل' },
  },
  {
    path: '/client/detail/:height_blood_sample_uid/examination-label/',
    name: 'examination_label',
    component: SampleLabelView,
    meta: { requiresAuth: true, title: 'ملصق الفحص', hideSidebar: true },
  },

  // --- Samples & Height (Lab/Admin/Doctor) ---
  {
    path: '/sample/',
    name: 'sample',
    component: SampleView,
    meta: {
      requiresAuth: true,
      title: 'العينات',
      authorize: [ROLES.ADMIN, ROLES.DOCTOR, ROLES.LAB],
    },
  },
  {
    path: '/client/height/:id/',
    name: 'height_client',
    component: SampleAddView,
    meta: { requiresAuth: true, title: 'طول العميل', authorize: [ROLES.ADMIN, ROLES.LAB] },
  },
  {
    path: '/client/height/:id/:blood_test_uid',
    name: 'edit_height_client',
    component: SampleAddView,
    meta: { requiresAuth: true, title: 'تعديل الطول', authorize: [ROLES.ADMIN, ROLES.LAB] },
  },

  // --- Reports (Doctor/Admin) ---
  {
    path: '/report/',
    name: 'report',
    component: ReportView,
    meta: { requiresAuth: true, title: 'الفحوصات', authorize: [ROLES.ADMIN, ROLES.DOCTOR] },
  },
  {
    path: '/report/add/',
    name: 'add_report',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'اضافة فحص', authorize: [ROLES.ADMIN, ROLES.DOCTOR] },
  },
  {
    path: '/report/client/:height_blood_sample_uid/add/',
    name: 'add_report_for_blood_sample',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'اضافة فحص عينة', authorize: [ROLES.ADMIN, ROLES.DOCTOR] },
  },
  {
    path: '/report/:report_uid/',
    name: 'edit_report',
    component: ReportAddView,
    meta: { requiresAuth: true, title: 'تعديل الفحص', authorize: [ROLES.ADMIN, ROLES.DOCTOR] },
  },
  {
    path: '/report/issue/:issue_uid/:pin/',
    name: 'report_issue_with_pin',
    component: ReportIssueView,
    meta: {
      requiresAuth: true,
      title: 'تقرير طبي',
      authorize: [ROLES.ADMIN, ROLES.DOCTOR],
      hideSidebar: true,
    },
  },
  {
    path: '/:lang/report/issue/:issue_uid/:pin/',
    name: 'report_issue_with_pin_en',
    component: ReportIssueView,
    meta: {
      requiresAuth: true,
      title: 'Medical Report',
      authorize: [ROLES.ADMIN, ROLES.DOCTOR],
      hideSidebar: true,
    },
  },
  {
    path: '/reports/:uid/',
    name: 'report_issue_issue_uid',
    component: ReportIssueAuthView,
    meta: { title: 'تقرير', hideSidebar: true },
  },
  {
    path: '/reports/',
    name: 'report_issue_issue',
    component: ReportIssueAuthView,
    meta: { title: 'التقارير', authorize: [ROLES.ADMIN, ROLES.DOCTOR], hideSidebar: true },
  },

  // --- Office, Agent & Occupation ---
  {
    path: '/office/',
    name: 'office',
    component: OfficeView,
    meta: { requiresAuth: true, title: 'المكاتب', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/office/add/',
    name: 'add_office',
    component: OfficeAddView,
    meta: { requiresAuth: true, title: 'اضافة مكتب', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/office/:id/',
    name: 'edit_office',
    component: OfficeAddView,
    meta: { requiresAuth: true, title: 'تعديل مكتب', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/agent/',
    name: 'agent',
    component: AgentView,
    meta: { requiresAuth: true, title: 'المندوبين', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/agent/add/',
    name: 'add_agent',
    component: AgentAddView,
    meta: { requiresAuth: true, title: 'اضافة مندوب', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/agent/:id/',
    name: 'edit_agent',
    component: AgentAddView,
    meta: { requiresAuth: true, title: 'تعديل مندوب', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/occupation/',
    name: 'occupation',
    component: OccupationView,
    meta: { requiresAuth: true, title: 'المهن', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/occupation/add/',
    name: 'add_occupation',
    component: OccupationAddView,
    meta: { requiresAuth: true, title: 'اضافة مهنة', authorize: [ROLES.ADMIN] },
  },
  {
    path: '/occupation/:id/',
    name: 'edit_occupation',
    component: OccupationAddView,
    meta: { requiresAuth: true, title: 'تعديل مهنة', authorize: [ROLES.ADMIN] },
  },

  // --- 404 ---
  {
    path: '/:pathMatch(.*)*',
    component: PageNotFound,
    meta: { title: '404 - صفحة غير موجودة' },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 };
  },
  routes,
});

/**
 * Unified Navigation Guard
 */
/**
 * Modern Navigation Guard (Return Pattern)
 */
router.beforeEach(async (to) => {
  const lang = to.params.lang;
  if (lang && ['en', 'ar'].includes(lang)) {
    // Force the value update
    if (i18n.mode === 'legacy') {
      i18n.global.locale = lang;
    } else {
      i18n.global.locale.value = lang;
    }

    // Crucial: Update the HTML tag for CSS/RTL purposes
    document.querySelector('html').setAttribute('lang', lang);
    document.querySelector('html').setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }

  // 1. Set Page Title
  const title = to.meta.title ? `مستشفى صابر | ${to.meta.title}` : 'مستشفى صابر';
  document.title = title;

  const auth = useAuthStore();
  const isLoggedIn = auth.isLoggedIn;
  const mustChange = auth.mustChangePassword;
  const userRole = auth.user?.role;

  // 2. Logic: Not authenticated? Go to Login
  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'login' };
  }

  // 3. Logic: Force Password Change (Priority)
  if (isLoggedIn && mustChange && to.name !== 'change_password') {
    return { name: 'change_password' };
  }

  // 4. Logic: Logged in users shouldn't see Login page
  if (isLoggedIn && to.name === 'login' && !mustChange) {
    return { name: 'home' };
  }

  // 5. Logic: Role Authorization
  if (to.meta.authorize) {
    // Check for null/undefined role
    if (userRole === null || userRole === undefined) {
      return { name: 'login' };
    }

    const hasAccess = to.meta.authorize.includes(Number(userRole));
    if (!hasAccess) {
      return { name: 'home' };
    }
  }

  // 6. Explicitly return true to allow the navigation
  return true;
});

export default router;
