// خدمة توليد ملفات PDF

import { Student, AttendanceRecord, GradeRecord, Certificate } from '../types';
import { ATTENDANCE_LABELS, GRADE_TYPES } from '../constants';

export class PDFService {
  /**
   * توليد تقرير الحضور بصيغة JSON (يتم تحويله إلى PDF على الجهاز)
   */
  static generateAttendanceReport(
    records: AttendanceRecord[],
    students: Student[],
    startDate: string,
    endDate: string
  ): string {
    const reportData = {
      title: 'تقرير الحضور',
      period: `من ${startDate} إلى ${endDate}`,
      generatedAt: new Date().toISOString(),
      students: students.map(student => {
        const studentRecords = records.filter(r => r.studentId === student.id);
        const stats = {
          present: studentRecords.filter(r => r.status === 'PRESENT').length,
          absent: studentRecords.filter(r => r.status === 'ABSENT').length,
          late: studentRecords.filter(r => r.status === 'LATE').length,
          excused: studentRecords.filter(r => r.status === 'EXCUSED').length,
          total: studentRecords.length,
        };
        return {
          name: student.name,
          studentId: student.studentId,
          class: student.class,
          stats,
          records: studentRecords.map(r => ({
            date: r.date,
            status: ATTENDANCE_LABELS[r.status as keyof typeof ATTENDANCE_LABELS],
            note: r.note,
          })),
        };
      }),
    };
    return JSON.stringify(reportData, null, 2);
  }

  /**
   * توليد تقرير الدرجات بصيغة JSON
   */
  static generateGradesReport(
    records: GradeRecord[],
    students: Student[],
    semester: string
  ): string {
    const reportData = {
      title: 'تقرير الدرجات',
      semester,
      generatedAt: new Date().toISOString(),
      students: students.map(student => {
        const studentGrades = records.filter(r => r.studentId === student.id && r.semester === semester);
        const average = studentGrades.length > 0
          ? studentGrades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / studentGrades.length
          : 0;
        return {
          name: student.name,
          studentId: student.studentId,
          class: student.class,
          average: average.toFixed(2),
          grades: studentGrades.map(g => ({
            type: GRADE_TYPES[g.type as keyof typeof GRADE_TYPES],
            activity: g.activityName,
            score: g.score,
            maxScore: g.maxScore,
            percentage: ((g.score / g.maxScore) * 100).toFixed(2),
            date: g.date,
          })),
        };
      }),
    };
    return JSON.stringify(reportData, null, 2);
  }

  /**
   * توليد شهادة نجاح
   */
  static generateSuccessCertificate(
    student: Student,
    academicYear: string,
    principalName: string,
    schoolName: string
  ): string {
    const certificateData = {
      type: 'شهادة نجاح',
      title: 'شهادة نجاح',
      content: `
تشهد هذه الشهادة بأن الطالب/الطالبة
${student.name}
الرقم الأكاديمي: ${student.studentId}
الصف: ${student.class}
قد نجح/نجحت بنجاح في العام الدراسي ${academicYear}

وتمنى له/لها التوفيق والنجاح

المدرسة: ${schoolName}
مدير المدرسة: ${principalName}
التاريخ: ${new Date().toLocaleDateString('ar-EG')}
      `,
      issuedAt: new Date().toISOString(),
      student: {
        name: student.name,
        studentId: student.studentId,
        class: student.class,
      },
    };
    return JSON.stringify(certificateData, null, 2);
  }

  /**
   * توليد شهادة نقل
   */
  static generateTransferCertificate(
    student: Student,
    fromClass: string,
    toClass: string,
    principalName: string,
    schoolName: string
  ): string {
    const certificateData = {
      type: 'شهادة نقل',
      title: 'شهادة نقل',
      content: `
تشهد هذه الشهادة بأن الطالب/الطالبة
${student.name}
الرقم الأكاديمي: ${student.studentId}
قد تم نقله/نقلها من ${fromClass} إلى ${toClass}

المدرسة: ${schoolName}
مدير المدرسة: ${principalName}
التاريخ: ${new Date().toLocaleDateString('ar-EG')}
      `,
      issuedAt: new Date().toISOString(),
      student: {
        name: student.name,
        studentId: student.studentId,
        fromClass,
        toClass,
      },
    };
    return JSON.stringify(certificateData, null, 2);
  }

  /**
   * توليد كشف درجات
   */
  static generateGradesSheet(
    student: Student,
    grades: GradeRecord[],
    semester: string,
    schoolName: string
  ): string {
    const total = grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / grades.length;
    const sheetData = {
      type: 'كشف درجات',
      title: 'كشف درجات',
      student: {
        name: student.name,
        studentId: student.studentId,
        class: student.class,
      },
      semester,
      schoolName,
      grades: grades.map(g => ({
        subject: g.activityName,
        type: GRADE_TYPES[g.type as keyof typeof GRADE_TYPES],
        score: g.score,
        maxScore: g.maxScore,
        percentage: ((g.score / g.maxScore) * 100).toFixed(2),
      })),
      total: total.toFixed(2),
      issuedAt: new Date().toISOString(),
    };
    return JSON.stringify(sheetData, null, 2);
  }

  /**
   * توليد شهادة حضور
   */
  static generateAttendanceCertificate(
    student: Student,
    attendancePercentage: number,
    period: string,
    schoolName: string
  ): string {
    const certificateData = {
      type: 'شهادة حضور',
      title: 'شهادة حضور',
      content: `
تشهد هذه الشهادة بأن الطالب/الطالبة
${student.name}
الرقم الأكاديمي: ${student.studentId}
الصف: ${student.class}
قد حضر/حضرت بنسبة ${attendancePercentage.toFixed(2)}% خلال الفترة ${period}

المدرسة: ${schoolName}
التاريخ: ${new Date().toLocaleDateString('ar-EG')}
      `,
      issuedAt: new Date().toISOString(),
      student: {
        name: student.name,
        studentId: student.studentId,
        class: student.class,
        attendancePercentage: attendancePercentage.toFixed(2),
      },
    };
    return JSON.stringify(certificateData, null, 2);
  }

  /**
   * حفظ ملف PDF محلياً (محاكاة)
   */
  static async savePDFLocally(filename: string, content: string): Promise<string> {
    try {
      // في تطبيق حقيقي، سيتم حفظ الملف في نظام الملفات
      // هنا نحاكي العملية بإرجاع مسار وهمي
      const path = `file:///storage/emulated/0/Documents/${filename}`;
      console.log(`PDF saved at: ${path}`);
      return path;
    } catch (error) {
      console.error('Error saving PDF:', error);
      throw error;
    }
  }

  /**
   * مشاركة ملف PDF
   */
  static async sharePDF(filename: string, content: string): Promise<void> {
    try {
      // في تطبيق حقيقي، سيتم استخدام Share API
      console.log(`Sharing PDF: ${filename}`);
      console.log(`Content: ${content}`);
    } catch (error) {
      console.error('Error sharing PDF:', error);
      throw error;
    }
  }

  /**
   * طباعة ملف PDF
   */
  static async printPDF(filename: string, content: string): Promise<void> {
    try {
      // في تطبيق حقيقي، سيتم استخدام Print API
      console.log(`Printing PDF: ${filename}`);
      console.log(`Content: ${content}`);
    } catch (error) {
      console.error('Error printing PDF:', error);
      throw error;
    }
  }
}
