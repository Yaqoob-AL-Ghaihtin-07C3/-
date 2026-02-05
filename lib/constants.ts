// الثوابت والإعدادات الأساسية للتطبيق

import { User, UserRole, Student } from './types';

export const COLORS = {
  primary: '#2563eb',
  secondary: '#64748b',
  success: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  surface: '#ffffff',
  background: '#f8fafc',
  text: '#11181C',
  textMuted: '#687076',
  border: '#E5E7EB',
};

export const STUDY_LEVELS = [
  'المستوى الأول الابتدائي',
  'المستوى الثاني الابتدائي',
  'المستوى الثالث الابتدائي',
  'المستوى الرابع الابتدائي',
  'المستوى الخامس الابتدائي',
  'المستوى السادس الابتدائي',
  'المستوى السابع الإعدادي',
  'المستوى الثامن الإعدادي',
  'المستوى التاسع الإعدادي',
  'المستوى الأول الثانوي',
  'المستوى الثاني الثانوي',
  'المستوى الثالث الثانوي',
];

export const ATTENDANCE_LABELS = {
  PRESENT: 'حاضر',
  ABSENT: 'غائب',
  LATE: 'متأخر',
  EXCUSED: 'بعذر',
};

export const ATTENDANCE_COLORS = {
  PRESENT: '#22c55e',
  ABSENT: '#ef4444',
  LATE: '#f59e0b',
  EXCUSED: '#3b82f6',
};

export const GRADE_TYPES = {
  CLASSWORK: 'أعمال السنة',
  MIDTERM: 'منتصف الفصل',
  FINAL: 'اختبار نهائي',
};

export const CERTIFICATE_TYPES = {
  SUCCESS: 'شهادة نجاح',
  TRANSFER: 'شهادة نقل',
  GRADES: 'كشف درجات',
  ATTENDANCE: 'شهادة حضور',
};

export const MENU_ITEMS = [
  {
    id: 'dashboard',
    label: 'لوحة التحكم',
    icon: 'home',
    roles: ['TEACHER', 'CONTROL_STAFF', 'ADMIN', 'SUPERVISOR'],
  },
  {
    id: 'admin-teachers',
    label: 'إدارة المدرسين',
    icon: 'users',
    roles: ['ADMIN'],
  },
  {
    id: 'students',
    label: 'إدارة الطلاب',
    icon: 'users',
    roles: ['TEACHER', 'ADMIN', 'CONTROL_STAFF'],
  },
  {
    id: 'attendance',
    label: 'تسجيل الحضور',
    icon: 'check-square',
    roles: ['TEACHER', 'ADMIN'],
  },
  {
    id: 'grades',
    label: 'إدارة الدرجات',
    icon: 'award',
    roles: ['TEACHER', 'ADMIN'],
  },
  {
    id: 'reports',
    label: 'التقارير',
    icon: 'file-text',
    roles: ['TEACHER', 'ADMIN', 'SUPERVISOR'],
  },
  {
    id: 'certificates',
    label: 'إصدار الشهادات',
    icon: 'award',
    roles: ['CONTROL_STAFF', 'ADMIN'],
  },
  {
    id: 'settings',
    label: 'الإعدادات',
    icon: 'settings',
    roles: ['ADMIN'],
  },
  {
    id: 'about',
    label: 'عن التطبيق',
    icon: 'info',
    roles: ['TEACHER', 'CONTROL_STAFF', 'ADMIN', 'SUPERVISOR'],
  },
  {
    id: 'privacy',
    label: 'سياسة الخصوصية',
    icon: 'shield',
    roles: ['TEACHER', 'CONTROL_STAFF', 'ADMIN', 'SUPERVISOR'],
  },
];

export const STORAGE_KEYS = {
  CURRENT_USER: 'current_user',
  TEACHERS: 'teachers',
  STUDENTS: 'students',
  ATTENDANCE: 'attendance_records',
  GRADES: 'grade_records',
  CLASSES: 'classes',
  CERTIFICATES: 'certificates',
  AUDIT_LOGS: 'audit_logs',
  NOTIFICATIONS: 'notifications',
  SETTINGS: 'app_settings',
  SYNC_QUEUE: 'sync_queue',
};

export const MOCK_TEACHERS: User[] = [
  {
    id: '1',
    fullName: 'أحمد محمد علي',
    email: 'ahmed@school.edu',
    phone: '0123456789',
    role: UserRole.TEACHER,
    avatar: undefined,
    assignedLevels: ['المستوى الأول الابتدائي', 'المستوى الثاني الابتدائي'],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    fullName: 'فاطمة علي محمود',
    email: 'fatima@school.edu',
    phone: '0123456790',
    role: UserRole.TEACHER,
    avatar: undefined,
    assignedLevels: ['المستوى الثالث الابتدائي', 'المستوى الرابع الابتدائي'],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    fullName: 'محمود حسن إبراهيم',
    email: 'mahmoud@school.edu',
    phone: '0123456791',
    role: UserRole.TEACHER,
    avatar: undefined,
    assignedLevels: ['المستوى الخامس الابتدائي', 'المستوى السادس الابتدائي'],
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_STUDENTS: Student[] = [
  {
    id: '101',
    name: 'علي محمد أحمد',
    studentId: 'S001',
    class: 'المستوى الأول الابتدائي',
    gender: 'ذكر',
    birthDate: '2015-05-10',
    parentName: 'محمد أحمد',
    parentPhone: '0123456789',
    address: 'القاهرة',
    email: 'ali@student.edu',
    registeredAt: new Date().toISOString(),
    isActive: true,
  },
  {
    id: '102',
    name: 'سارة علي محمود',
    studentId: 'S002',
    class: 'المستوى الأول الابتدائي',
    gender: 'أنثى',
    birthDate: '2015-08-15',
    parentName: 'علي محمود',
    parentPhone: '0123456790',
    address: 'الجيزة',
    email: 'sarah@student.edu',
    registeredAt: new Date().toISOString(),
    isActive: true,
  },
  {
    id: '103',
    name: 'محمد حسن إبراهيم',
    studentId: 'S003',
    class: 'المستوى الأول الابتدائي',
    gender: 'ذكر',
    birthDate: '2015-03-20',
    parentName: 'حسن إبراهيم',
    parentPhone: '0123456791',
    address: 'الإسكندرية',
    email: 'mohammed@student.edu',
    registeredAt: new Date().toISOString(),
    isActive: true,
  },
];

export const MOCK_ADMIN: User = {
  id: 'admin1',
  fullName: 'مدير المدرسة',
  email: 'admin@school.edu',
  phone: '0123456792',
  role: UserRole.ADMIN,
  avatar: undefined,
  assignedLevels: [],
  isActive: true,
  createdAt: new Date().toISOString(),
};

export const VERIFICATION_CODE = '123456';
export const VERIFICATION_CODE_EXPIRY = 10 * 60 * 1000; // 10 دقائق

export const APP_VERSION = '1.0.0';
export const APP_NAME = 'إدارة المدرسة الذكية';
export const APP_DESCRIPTION = 'تطبيق متكامل لإدارة خدمات الطلاب والمدرسين';
