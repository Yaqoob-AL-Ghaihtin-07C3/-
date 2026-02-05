// خدمة التخزين المحلي باستخدام AsyncStorage

import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Student, AttendanceRecord, GradeRecord, AuditLog, AppSettings } from '../types';
import { STORAGE_KEYS, MOCK_TEACHERS, MOCK_STUDENTS, MOCK_ADMIN } from '../constants';

// إعادة تصدير الثوابت للاستخدام في الملفات الأخرى
export { STORAGE_KEYS, MOCK_TEACHERS, MOCK_STUDENTS, MOCK_ADMIN } from '../constants';

export class StorageService {
  /**
   * الحصول على المستخدم الحالي
   */
  static async getCurrentUser(): Promise<User | null> {
    try {
      const user = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  /**
   * حفظ المستخدم الحالي
   */
  static async setCurrentUser(user: User | null): Promise<void> {
    try {
      if (user) {
        await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      } else {
        await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    } catch (error) {
      console.error('Error setting current user:', error);
    }
  }

  /**
   * الحصول على قائمة المدرسين
   */
  static async getTeachers(): Promise<User[]> {
    try {
      const teachers = await AsyncStorage.getItem(STORAGE_KEYS.TEACHERS);
      if (teachers) {
        return JSON.parse(teachers) as User[];
      }
      // إذا لم توجد بيانات، استخدم البيانات الوهمية
      await AsyncStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(MOCK_TEACHERS));
      return MOCK_TEACHERS;
    } catch (error) {
      console.error('Error getting teachers:', error);
      return MOCK_TEACHERS;
    }
  }

  /**
   * إضافة مدرس جديد
   */
  static async addTeacher(teacher: User): Promise<void> {
    try {
      const teachers = await this.getTeachers();
      teachers.push(teacher);
      await AsyncStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
    } catch (error) {
      console.error('Error adding teacher:', error);
    }
  }

  /**
   * تحديث بيانات مدرس
   */
  static async updateTeacher(teacherId: string, updates: Partial<User>): Promise<void> {
    try {
      const teachers = await this.getTeachers();
      const index = teachers.findIndex(t => t.id === teacherId);
      if (index !== -1) {
        teachers[index] = { ...teachers[index], ...updates };
        await AsyncStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
      }
    } catch (error) {
      console.error('Error updating teacher:', error);
    }
  }

  /**
   * حذف مدرس
   */
  static async deleteTeacher(teacherId: string): Promise<void> {
    try {
      const teachers = await this.getTeachers();
      const filtered = teachers.filter(t => t.id !== teacherId);
      await AsyncStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting teacher:', error);
    }
  }

  /**
   * الحصول على قائمة الطلاب
   */
  static async getStudents(): Promise<Student[]> {
    try {
      const students = await AsyncStorage.getItem(STORAGE_KEYS.STUDENTS);
      if (students) {
        return JSON.parse(students) as Student[];
      }
      await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(MOCK_STUDENTS));
      return MOCK_STUDENTS;
    } catch (error) {
      console.error('Error getting students:', error);
      return MOCK_STUDENTS;
    }
  }

  /**
   * إضافة طالب جديد
   */
  static async addStudent(student: Student): Promise<void> {
    try {
      const students = await this.getStudents();
      students.push(student);
      await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    } catch (error) {
      console.error('Error adding student:', error);
    }
  }

  /**
   * تحديث بيانات طالب
   */
  static async updateStudent(studentId: string, updates: Partial<Student>): Promise<void> {
    try {
      const students = await this.getStudents();
      const index = students.findIndex(s => s.id === studentId);
      if (index !== -1) {
        students[index] = { ...students[index], ...updates };
        await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
      }
    } catch (error) {
      console.error('Error updating student:', error);
    }
  }

  /**
   * الحصول على سجلات الحضور
   */
  static async getAttendanceRecords(): Promise<AttendanceRecord[]> {
    try {
      const records = await AsyncStorage.getItem(STORAGE_KEYS.ATTENDANCE);
      return records ? (JSON.parse(records) as AttendanceRecord[]) : [];
    } catch (error) {
      console.error('Error getting attendance records:', error);
      return [];
    }
  }

  /**
   * إضافة سجل حضور
   */
  static async addAttendanceRecord(record: AttendanceRecord): Promise<void> {
    try {
      const records = await this.getAttendanceRecords();
      records.push(record);
      await AsyncStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(records));
    } catch (error) {
      console.error('Error adding attendance record:', error);
    }
  }

  /**
   * الحصول على سجلات الدرجات
   */
  static async getGradeRecords(): Promise<GradeRecord[]> {
    try {
      const records = await AsyncStorage.getItem(STORAGE_KEYS.GRADES);
      return records ? (JSON.parse(records) as GradeRecord[]) : [];
    } catch (error) {
      console.error('Error getting grade records:', error);
      return [];
    }
  }

  /**
   * إضافة سجل درجات
   */
  static async addGradeRecord(record: GradeRecord): Promise<void> {
    try {
      const records = await this.getGradeRecords();
      records.push(record);
      await AsyncStorage.setItem(STORAGE_KEYS.GRADES, JSON.stringify(records));
    } catch (error) {
      console.error('Error adding grade record:', error);
    }
  }

  /**
   * الحصول على سجل العمليات
   */
  static async getAuditLogs(): Promise<AuditLog[]> {
    try {
      const logs = await AsyncStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
      return logs ? (JSON.parse(logs) as AuditLog[]) : [];
    } catch (error) {
      console.error('Error getting audit logs:', error);
      return [];
    }
  }

  /**
   * إضافة سجل عملية
   */
  static async addLog(action: string, user: User, details?: string): Promise<void> {
    try {
      const logs = await this.getAuditLogs();
      const log: AuditLog = {
        id: Date.now().toString(),
        userId: user.id,
        userName: user.fullName,
        action,
        timestamp: new Date().toISOString(),
        details,
      };
      logs.push(log);
      await AsyncStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(logs));
    } catch (error) {
      console.error('Error adding audit log:', error);
    }
  }

  /**
   * الحصول على الإعدادات
   */
  static async getSettings(): Promise<AppSettings> {
    try {
      const settings = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (settings) {
        return JSON.parse(settings) as AppSettings;
      }
      const defaultSettings: AppSettings = {
        appName: 'إدارة المدرسة الذكية',
        schoolName: 'المدرسة النموذجية',
        schoolAddress: 'القاهرة',
        schoolPhone: '0123456789',
        schoolEmail: 'school@edu.eg',
        principalName: 'مدير المدرسة',
        academicYear: '2024/2025',
        theme: 'light',
        language: 'ar',
        backupEnabled: true,
        autoSyncEnabled: true,
      };
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
      return defaultSettings;
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        appName: 'إدارة المدرسة الذكية',
        schoolName: 'المدرسة النموذجية',
        schoolAddress: 'القاهرة',
        schoolPhone: '0123456789',
        schoolEmail: 'school@edu.eg',
        principalName: 'مدير المدرسة',
        academicYear: '2024/2025',
        theme: 'light',
        language: 'ar',
        backupEnabled: true,
        autoSyncEnabled: true,
      };
    }
  }

  /**
   * تحديث الإعدادات
   */
  static async updateSettings(updates: Partial<AppSettings>): Promise<void> {
    try {
      const settings = await this.getSettings();
      const updated = { ...settings, ...updates };
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  }

  /**
   * مسح جميع البيانات
   */
  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  }

  /**
   * تصدير جميع البيانات
   */
  static async exportAllData(): Promise<string> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const allData = await AsyncStorage.multiGet(allKeys);
      const dataObject = Object.fromEntries(allData);
      return JSON.stringify(dataObject, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      return '';
    }
  }

  /**
   * استيراد البيانات
   */
  static async importData(data: string): Promise<void> {
    try {
      const dataObject = JSON.parse(data);
      const entries = Object.entries(dataObject);
      for (const [key, value] of entries) {
        await AsyncStorage.setItem(key, value as string);
      }
    } catch (error) {
      console.error('Error importing data:', error);
    }
  }
}
