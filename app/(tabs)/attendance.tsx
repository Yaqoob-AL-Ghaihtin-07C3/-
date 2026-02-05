import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { Student, AttendanceStatus, AttendanceRecord } from '@/lib/types';
import { ATTENDANCE_LABELS, ATTENDANCE_COLORS } from '@/lib/constants';

export default function AttendanceScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await StorageService.getCurrentUser();
      setUser(currentUser);

      const data = await StorageService.getStudents();
      setStudents(data);

      // تهيئة الحضور
      const initialAttendance: Record<string, AttendanceStatus> = {};
      data.forEach(student => {
        initialAttendance[student.id] = AttendanceStatus.PRESENT;
      });
      setAttendance(initialAttendance);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = async () => {
    try {
      const currentUser = await StorageService.getCurrentUser();
      if (!currentUser) return;

      for (const [studentId, status] of Object.entries(attendance)) {
        const record: AttendanceRecord = {
          id: `${studentId}-${selectedDate}-${Date.now()}`,
          studentId,
          teacherId: currentUser.id,
          date: selectedDate,
          status: status as AttendanceStatus,
          recordedAt: new Date().toISOString(),
          isSynced: false,
        };
        await StorageService.addAttendanceRecord(record);
      }

      await StorageService.addLog('حفظ سجل الحضور', currentUser, `التاريخ: ${selectedDate}`);
      alert('تم حفظ سجل الحضور بنجاح');
    } catch (error) {
      console.error('Error saving attendance:', error);
      alert('حدث خطأ في حفظ البيانات');
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#2563eb" />
      </ScreenContainer>
    );
  }

  const statusOptions: AttendanceStatus[] = [AttendanceStatus.PRESENT, AttendanceStatus.ABSENT, AttendanceStatus.LATE, AttendanceStatus.EXCUSED];

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4 pb-8">
          {/* الرأس */}
          <View className="gap-2">
            <Text className="text-foreground text-2xl font-bold">تسجيل الحضور</Text>
            <Text className="text-muted text-sm">
              التاريخ: {selectedDate}
            </Text>
          </View>

          {/* معلومات الطلاب والحضور */}
          <View className="gap-3">
            {students.map((student) => (
              <View key={student.id} className="bg-surface rounded-lg p-4 border border-border gap-3">
                <View className="flex-row justify-between items-start gap-2">
                  <View className="flex-1">
                    <Text className="text-foreground font-bold">{student.name}</Text>
                    <Text className="text-muted text-xs mt-1">{student.studentId}</Text>
                  </View>
                  <View className="bg-primary/10 rounded-full w-10 h-10 items-center justify-center">
                    <Text className="text-primary font-bold">
                      {student.name.charAt(0)}
                    </Text>
                  </View>
                </View>

                {/* أزرار الحالة */}
                <View className="flex-row gap-2">
                  {statusOptions.map((status) => (
                    <TouchableOpacity
                      key={status}
                      onPress={() => handleAttendanceChange(student.id, status)}
                      className={`flex-1 rounded-lg py-2 items-center justify-center border-2 ${
                        attendance[student.id] === status
                          ? `border-[${ATTENDANCE_COLORS[status]}] bg-[${ATTENDANCE_COLORS[status]}]/10`
                          : 'border-border bg-surface'
                      }`}
                      style={{
                        borderColor: attendance[student.id] === status ? ATTENDANCE_COLORS[status] : '#E5E7EB',
                        backgroundColor: attendance[student.id] === status ? ATTENDANCE_COLORS[status] + '10' : '#ffffff',
                      }}
                    >
                      <Text
                        className={`text-xs font-bold ${
                          attendance[student.id] === status ? 'text-white' : 'text-muted'
                        }`}
                        style={{
                          color: attendance[student.id] === status ? ATTENDANCE_COLORS[status] : '#999',
                        }}
                      >
                        {ATTENDANCE_LABELS[status]}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
          </View>

          {/* زر الحفظ */}
          <TouchableOpacity
            onPress={handleSaveAttendance}
            className="bg-primary rounded-lg p-4 items-center active:bg-primary/80"
          >
            <Text className="text-white font-bold text-base">حفظ سجل الحضور</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
