// constants.js
export const ROLES = {
  ADMIN: 1,
  RECEPTIONIST: 3,
  LAB: 4,
  DOCTOR: 5,
};

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'مدير نظام (ADMIN)',
  [ROLES.RECEPTIONIST]: 'موظف استقبال (RECEPTIONIST)',
  [ROLES.LAB]: 'مختبر (LAB)',
  [ROLES.DOCTOR]: 'طبيب (DOCTOR)',
};

export const ROLE_OPTIONS = Object.entries(ROLE_LABELS).map(([id, label]) => ({
  id,
  label,
}));
