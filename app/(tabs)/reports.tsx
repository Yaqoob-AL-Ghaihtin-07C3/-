import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { PDFService } from '@/lib/services/pdf';
import { Student, AttendanceRecord, GradeRecord } from '@/lib/types';

export default function ReportsScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [studentsData, attendanceData, gradesData] = await Promise.all([
        StorageService.getStudents(),
        StorageService.getAttendanceRecords(),
        StorageService.getGradeRecords(),
      ]);

      setStudents(studentsData);
      setAttendance(attendanceData);
      setGrades(gradesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateAttendanceReport = async () => {
    setIsGenerating(true);
    try {
      const today = new Date();
      const startDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
      const endDate = today.toISOString().split('T')[0];

      const reportData = PDFService.generateAttendanceReport(
        attendance,
        students,
        startDate,
        endDate
      );

      const filename = `attendance_report_${endDate}.json`;
      await PDFService.savePDFLocally(filename, reportData);

      Alert.alert('نجح', 'تم توليد تقرير الحضور بنجاح');
    } catch (error) {
      console.error('Error generating report:', error);
      Alert.alert('خطأ', 'حدث خطأ في توليد التقرير');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateGradesReport = async () => {
    setIsGenerating(true);
    try {
      const reportData = PDFService.generateGradesReport(
        grades,
        students,
        'الفصل الأول'
      );

      const filename = `grades_report_${new Date().toISOString().split('T')[0]}.json`;
      await PDFService.savePDFLocally(filename, reportData);

      Alert.alert('نجح', 'تم توليد تقرير الدرجات بنجاح');
    } catch (error) {
      console.error('Error generating report:', error);
      Alert.alert('خطأ', 'حدث خطأ في توليد التقرير');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGeneratePerformanceReport = async () => {
    setIsGenerating(true);
    try {
      const avgAttendance = attendance.length > 0
        ? (attendance.filter(a => a.status === 'PRESENT').length / attendance.length) * 100
        : 0;

      const avgGrade = grades.length > 0
        ? grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / grades.length
        : 0;

      const reportData = {
        title: 'تقرير الأداء',
        generatedAt: new Date().toISOString(),
        statistics: {
          totalStudents: students.length,
          totalAttendanceRecords: attendance.length,
          totalGradeRecords: grades.length,
          averageAttendance: avgAttendance.toFixed(2),
          averageGrade: avgGrade.toFixed(2),
        },
      };

      const filename = `performance_report_${new Date().toISOString().split('T')[0]}.json`;
      await PDFService.savePDFLocally(filename, JSON.stringify(reportData, null, 2));

      Alert.alert('نجح', 'تم توليد تقرير الأداء بنجاح');
    } catch (error) {
      console.error('Error generating report:', error);
      Alert.alert('خطأ', 'حدث خطأ في توليد التقرير');
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#2563eb" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4 pb-8">
          {/* الرأس */}
          <View className="gap-2">
            <Text className="text-foreground text-2xl font-bold">التقارير</Text>
            <Text className="text-muted text-sm">
              توليد التقارير والإحصائيات
            </Text>
          </View>

          {/* الإحصائيات */}
          <View className="bg-primary/10 rounded-lg p-4 border border-primary/20 gap-3">
            <Text className="text-foreground font-bold">الإحصائيات العامة</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text className="text-muted text-sm">عدد الطلاب:</Text>
                <Text className="text-foreground font-semibold">{students.length}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-muted text-sm">سجلات الحضور:</Text>
                <Text className="text-foreground font-semibold">{attendance.length}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-muted text-sm">سجلات الدرجات:</Text>
                <Text className="text-foreground font-semibold">{grades.length}</Text>
              </View>
              {attendance.length > 0 && (
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">نسبة الحضور:</Text>
                  <Text className="text-success font-semibold">
                    {(
                      (attendance.filter(a => a.status === 'PRESENT').length /
                        attendance.length) *
                      100
                    ).toFixed(2)}
                    %
                  </Text>
                </View>
              )}
              {grades.length > 0 && (
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">متوسط الدرجات:</Text>
                  <Text className="text-warning font-semibold">
                    {(
                      grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) /
                      grades.length
                    ).toFixed(2)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* أزرار التقارير */}
          <View className="gap-3">
            <Text className="text-foreground font-bold">التقارير المتاحة</Text>

            {/* تقرير الحضور */}
            <TouchableOpacity
              onPress={handleGenerateAttendanceReport}
              disabled={isGenerating}
              className={`rounded-lg p-4 border border-border ${
                isGenerating ? 'opacity-50' : ''
              }`}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="text-foreground font-bold">تقرير الحضور</Text>
                  <Text className="text-muted text-xs mt-1">
                    تقرير شامل لحضور الطلاب
                  </Text>
                </View>
                {isGenerating ? (
                  <ActivityIndicator color="#2563eb" />
                ) : (
                  <Text className="text-primary text-xl">→</Text>
                )}
              </View>
            </TouchableOpacity>

            {/* تقرير الدرجات */}
            <TouchableOpacity
              onPress={handleGenerateGradesReport}
              disabled={isGenerating}
              className={`rounded-lg p-4 border border-border ${
                isGenerating ? 'opacity-50' : ''
              }`}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="text-foreground font-bold">تقرير الدرجات</Text>
                  <Text className="text-muted text-xs mt-1">
                    تقرير شامل لدرجات الطلاب
                  </Text>
                </View>
                {isGenerating ? (
                  <ActivityIndicator color="#2563eb" />
                ) : (
                  <Text className="text-primary text-xl">→</Text>
                )}
              </View>
            </TouchableOpacity>

            {/* تقرير الأداء */}
            <TouchableOpacity
              onPress={handleGeneratePerformanceReport}
              disabled={isGenerating}
              className={`rounded-lg p-4 border border-border ${
                isGenerating ? 'opacity-50' : ''
              }`}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="text-foreground font-bold">تقرير الأداء</Text>
                  <Text className="text-muted text-xs mt-1">
                    تقرير إحصائي للأداء العام
                  </Text>
                </View>
                {isGenerating ? (
                  <ActivityIndicator color="#2563eb" />
                ) : (
                  <Text className="text-primary text-xl">→</Text>
                )}
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
