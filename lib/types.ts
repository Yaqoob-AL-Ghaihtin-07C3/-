// أنواع البيانات الأساسية للتطبيق

export enum UserRole {
  TEACHER = 'TEACHER',
  CONTROL_STAFF = 'CONTROL_STAFF',
  ADMIN = 'ADMIN',
  SUPERVISOR = 'SUPERVISOR',
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
}

export enum GradeType {
  CLASSWORK = 'CLASSWORK',
  MIDTERM = 'MIDTERM',
  FINAL = 'FINAL',
}

export enum CertificateType {
  SUCCESS = 'SUCCESS',
  TRANSFER = 'TRANSFER',
  GRADES = 'GRADES',
  ATTENDANCE = 'ATTENDANCE',
}

// واجهة المستخدم
export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  assignedLevels: string[];
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
  verificationCode?: string;
  codeExpiry?: string;
}

// واجهة الطالب
export interface Student {
  id: string;
  name: string;
  studentId: string;
  class: string;
  gender: string;
  birthDate: string;
  parentName: string;
  parentPhone: string;
  address: string;
  email?: string;
  registeredAt: string;
  isActive: boolean;
}

// واجهة سجل الحضور
export interface AttendanceRecord {
  id: string;
  studentId: string;
  teacherId: string;
  date: string;
  status: AttendanceStatus;
  note?: string;
  recordedAt: string;
  isSynced: boolean;
}

// واجهة سجل الدرجات
export interface GradeRecord {
  id: string;
  studentId: string;
  teacherId: string;
  type: GradeType;
  activityName: string;
  score: number;
  maxScore: number;
  date: string;
  recordedAt: string;
  semester: string;
}

// واجهة الفصل الدراسي
export interface Class {
  id: string;
  levelName: string;
  stage: string;
  gradeOrder: number;
  teacherId: string;
  students: Student[];
}

// واجهة الشهادة
export interface Certificate {
  id: string;
  studentId: string;
  type: CertificateType;
  issuedBy: string;
  issueDate: string;
  filePath: string;
  isArchived: boolean;
  createdAt: string;
}

// واجهة سجل العمليات
export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
  details?: string;
}

// واجهة الإحصائيات
export interface Statistics {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  averageAttendance: number;
  averageGrade: number;
  activeUsers: number;
}

// واجهة التقرير
export interface Report {
  id: string;
  type: 'ATTENDANCE' | 'GRADES' | 'PERFORMANCE' | 'SYSTEM';
  generatedBy: string;
  generatedAt: string;
  data: any;
  filePath?: string;
}

// واجهة الإشعار
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
  isRead: boolean;
  createdAt: string;
}

// واجهة الإعدادات
export interface AppSettings {
  appName: string;
  schoolName: string;
  schoolAddress: string;
  schoolPhone: string;
  schoolEmail: string;
  principalName: string;
  academicYear: string;
  theme: 'light' | 'dark';
  language: 'ar' | 'en';
  backupEnabled: boolean;
  autoSyncEnabled: boolean;
}
