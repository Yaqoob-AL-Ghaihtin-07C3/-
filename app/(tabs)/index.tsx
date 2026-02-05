import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { User, Student, AttendanceRecord, GradeRecord } from '@/lib/types';
import { MENU_ITEMS } from '@/lib/constants';

export default function DashboardScreen() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAttendance: 0,
    averageGrade: 0,
    activeUsers: 0,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const currentUser = await StorageService.getCurrentUser();
      setUser(currentUser);

      // جلب الإحصائيات
      const students = await StorageService.getStudents();
      const attendance = await StorageService.getAttendanceRecords();
      const grades = await StorageService.getGradeRecords();

      const avgAttendance = attendance.length > 0
        ? (attendance.filter(a => a.status === 'PRESENT').length / attendance.length) * 100
        : 0;

      const avgGrade = grades.length > 0
        ? grades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / grades.length
        : 0;

      setStats({
        totalStudents: students.length,
        totalAttendance: Math.round(avgAttendance),
        averageGrade: Math.round(avgGrade),
        activeUsers: 1,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    if (user) {
      await StorageService.addLog('تسجيل خروج', user);
    }
    await StorageService.setCurrentUser(null);
    router.replace('/(auth)/login');
  };

  const getMenuItemsForRole = () => {
    if (!user) return [];
    return MENU_ITEMS.filter(item => item.roles.includes(user.role));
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
        <View className="gap-6 pb-8">
          {/* الرأس */}
          <View className="bg-primary rounded-2xl p-6 gap-2">
            <Text className="text-white text-sm font-semibold">مرحباً بك</Text>
            <Text className="text-white text-2xl font-bold">{user?.fullName}</Text>
            <Text className="text-white/80 text-xs">
              {user?.role === 'ADMIN' ? 'مدير النظام' : user?.role === 'TEACHER' ? 'مدرس' : 'موظف كنترول'}
            </Text>
          </View>

          {/* الإحصائيات */}
          <View className="gap-3">
            <Text className="text-foreground text-lg font-bold">الإحصائيات</Text>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-muted text-xs font-semibold mb-2">عدد الطلاب</Text>
                <Text className="text-primary text-2xl font-bold">{stats.totalStudents}</Text>
              </View>
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-muted text-xs font-semibold mb-2">الحضور</Text>
                <Text className="text-success text-2xl font-bold">{stats.totalAttendance}%</Text>
              </View>
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-muted text-xs font-semibold mb-2">متوسط الدرجات</Text>
                <Text className="text-warning text-2xl font-bold">{stats.averageGrade}</Text>
              </View>
              <View className="flex-1 bg-surface rounded-xl p-4 border border-border">
                <Text className="text-muted text-xs font-semibold mb-2">المستخدمون النشطون</Text>
                <Text className="text-info text-2xl font-bold">{stats.activeUsers}</Text>
              </View>
            </View>
          </View>

          {/* الخيارات السريعة */}
          <View className="gap-3">
            <Text className="text-foreground text-lg font-bold">الخيارات السريعة</Text>
            <View className="gap-2">
              {getMenuItemsForRole().slice(0, 4).map((item) => (
                <TouchableOpacity
                  key={item.id}
                  className="bg-surface rounded-xl p-4 border border-border flex-row items-center justify-between active:bg-surface/80"
                >
                  <Text className="text-foreground font-semibold">{item.label}</Text>
                  <Text className="text-primary text-xl">→</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* زر تسجيل الخروج */}
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error rounded-xl p-4 items-center active:bg-error/80"
          >
            <Text className="text-white font-bold">تسجيل الخروج</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
