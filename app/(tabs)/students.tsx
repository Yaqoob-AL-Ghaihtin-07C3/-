import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { Student } from '@/lib/types';

export default function StudentsScreen() {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [searchQuery, students]);

  const loadStudents = async () => {
    try {
      const data = await StorageService.getStudents();
      setStudents(data);
      setFilteredStudents(data);
    } catch (error) {
      console.error('Error loading students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterStudents = () => {
    if (!searchQuery.trim()) {
      setFilteredStudents(students);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = students.filter(
      student =>
        student.name.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query) ||
        student.class.toLowerCase().includes(query)
    );
    setFilteredStudents(filtered);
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
            <Text className="text-foreground text-2xl font-bold">إدارة الطلاب</Text>
            <Text className="text-muted text-sm">
              إجمالي الطلاب: {students.length}
            </Text>
          </View>

          {/* حقل البحث */}
          <View className="gap-2">
            <TextInput
              placeholder="ابحث عن طالب..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              placeholderTextColor="#999"
            />
          </View>

          {/* قائمة الطلاب */}
          {filteredStudents.length > 0 ? (
            <View className="gap-2">
              {filteredStudents.map((student) => (
                <TouchableOpacity
                  key={student.id}
                  onPress={() => setSelectedStudent(student)}
                  className="bg-surface rounded-lg p-4 border border-border active:bg-surface/80"
                >
                  <View className="flex-row justify-between items-start gap-2">
                    <View className="flex-1">
                      <Text className="text-foreground font-bold text-base">
                        {student.name}
                      </Text>
                      <Text className="text-muted text-xs mt-1">
                        الرقم: {student.studentId}
                      </Text>
                      <Text className="text-muted text-xs">
                        الصف: {student.class}
                      </Text>
                    </View>
                    <View className="bg-primary/10 rounded-full w-10 h-10 items-center justify-center">
                      <Text className="text-primary font-bold">
                        {student.name.charAt(0)}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View className="items-center justify-center py-12">
              <Text className="text-muted text-base">لا توجد نتائج</Text>
            </View>
          )}

          {/* تفاصيل الطالب المختار */}
          {selectedStudent && (
            <View className="bg-primary/10 rounded-lg p-4 border border-primary/20 gap-3">
              <View className="flex-row justify-between items-start">
                <Text className="text-foreground font-bold text-base">
                  تفاصيل الطالب
                </Text>
                <TouchableOpacity onPress={() => setSelectedStudent(null)}>
                  <Text className="text-primary font-bold text-lg">✕</Text>
                </TouchableOpacity>
              </View>

              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">الاسم:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.name}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">الرقم الأكاديمي:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.studentId}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">الصف:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.class}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">النوع:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.gender}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">تاريخ الميلاد:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.birthDate}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">اسم ولي الأمر:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.parentName}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">هاتف ولي الأمر:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.parentPhone}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted text-sm">العنوان:</Text>
                  <Text className="text-foreground font-semibold">
                    {selectedStudent.address}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
