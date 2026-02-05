import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { Student, GradeRecord, GradeType } from '@/lib/types';
import { GRADE_TYPES } from '@/lib/constants';

export default function GradesScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [grades, setGrades] = useState<Record<string, Record<string, string>>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<GradeType>(GradeType.CLASSWORK);
  const [subject, setSubject] = useState('');
  const [maxScore, setMaxScore] = useState('100');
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

      // تهيئة الدرجات
      const initialGrades: Record<string, Record<string, string>> = {};
      data.forEach(student => {
        initialGrades[student.id] = {
          score: '0',
        };
      });
      setGrades(initialGrades);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGradeChange = (studentId: string, value: string) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        score: value,
      },
    }));
  };

  const handleSaveGrades = async () => {
    if (!subject.trim()) {
      alert('يرجى إدخال اسم المادة');
      return;
    }

    try {
      const currentUser = await StorageService.getCurrentUser();
      if (!currentUser) return;

      const maxScoreNum = parseFloat(maxScore) || 100;

      for (const [studentId, gradeData] of Object.entries(grades)) {
        const score = parseFloat(gradeData.score) || 0;

        const record: GradeRecord = {
          id: `${studentId}-${selectedType}-${Date.now()}`,
          studentId,
          teacherId: currentUser.id,
          type: selectedType,
          activityName: subject,
          score: Math.min(score, maxScoreNum),
          maxScore: maxScoreNum,
          date: new Date().toISOString().split('T')[0],
          recordedAt: new Date().toISOString(),
          semester: 'الفصل الأول',
        };
        await StorageService.addGradeRecord(record);
      }

      await StorageService.addLog('حفظ سجل الدرجات', currentUser, `المادة: ${subject}`);
      alert('تم حفظ الدرجات بنجاح');

      // إعادة تعيين النموذج
      setSubject('');
      setMaxScore('100');
      loadData();
    } catch (error) {
      console.error('Error saving grades:', error);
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

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4 pb-8">
          {/* الرأس */}
          <View className="gap-2">
            <Text className="text-foreground text-2xl font-bold">إدارة الدرجات</Text>
            <Text className="text-muted text-sm">
              عدد الطلاب: {students.length}
            </Text>
          </View>

          {/* خيارات الإدخال */}
          <View className="bg-surface rounded-lg p-4 border border-border gap-3">
            {/* نوع الدرجة */}
            <View className="gap-2">
              <Text className="text-foreground font-bold text-sm">نوع الدرجة</Text>
              <View className="flex-row gap-2">
                {Object.entries(GRADE_TYPES).map(([key, label]) => (
                  <TouchableOpacity
                    key={key}
                    onPress={() => setSelectedType(key as GradeType)}
                    className={`flex-1 rounded-lg py-2 items-center border ${
                      selectedType === key
                        ? 'bg-primary border-primary'
                        : 'bg-surface border-border'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        selectedType === key ? 'text-white' : 'text-muted'
                      }`}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* اسم المادة */}
            <View className="gap-2">
              <Text className="text-foreground font-bold text-sm">اسم المادة</Text>
              <TextInput
                placeholder="مثال: الرياضيات"
                value={subject}
                onChangeText={setSubject}
                className="bg-background border border-border rounded-lg px-3 py-2 text-foreground"
                placeholderTextColor="#999"
              />
            </View>

            {/* الدرجة القصوى */}
            <View className="gap-2">
              <Text className="text-foreground font-bold text-sm">الدرجة القصوى</Text>
              <TextInput
                placeholder="100"
                value={maxScore}
                onChangeText={setMaxScore}
                keyboardType="numeric"
                className="bg-background border border-border rounded-lg px-3 py-2 text-foreground"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* قائمة الطلاب */}
          <View className="gap-3">
            {students.map((student) => (
              <View key={student.id} className="bg-surface rounded-lg p-4 border border-border gap-2">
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

                {/* حقل إدخال الدرجة */}
                <TextInput
                  placeholder="أدخل الدرجة"
                  value={grades[student.id]?.score || '0'}
                  onChangeText={(value) => handleGradeChange(student.id, value)}
                  keyboardType="numeric"
                  className="bg-background border border-border rounded-lg px-3 py-2 text-foreground"
                  placeholderTextColor="#999"
                />
              </View>
            ))}
          </View>

          {/* زر الحفظ */}
          <TouchableOpacity
            onPress={handleSaveGrades}
            className="bg-primary rounded-lg p-4 items-center active:bg-primary/80"
          >
            <Text className="text-white font-bold text-base">حفظ الدرجات</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
