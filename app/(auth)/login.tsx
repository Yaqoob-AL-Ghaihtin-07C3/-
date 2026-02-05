import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { StorageService } from '@/lib/services/storage';
import { UserRole } from '@/lib/types';
import { VERIFICATION_CODE, MOCK_ADMIN } from '@/lib/constants';

export default function LoginScreen() {
  const router = useRouter();
  const [step, setStep] = useState<'LOGIN' | 'VERIFY'>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLoginSubmit = async () => {
    setIsLoading(true);
    setError('');

    try {
      // التحقق من البريد الإلكتروني
      const teachers = await StorageService.getTeachers();
      const foundTeacher = teachers.find(t => t.email === email);

      if (foundTeacher || (email === MOCK_ADMIN.email && password === 'admin')) {
        setStep('VERIFY');
      } else {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      }
    } catch (err) {
      setError('حدث خطأ في التحقق من البيانات');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifySubmit = async () => {
    setIsLoading(true);
    setError('');

    try {
      const codeStr = verificationCode.join('');

      if (codeStr === VERIFICATION_CODE) {
        // البحث عن المستخدم وحفظه
        const teachers = await StorageService.getTeachers();
        let userData = teachers.find(t => t.email === email);

        if (!userData && email === MOCK_ADMIN.email) {
          userData = MOCK_ADMIN;
        }

        if (userData) {
          await StorageService.setCurrentUser(userData);
          await StorageService.addLog('تسجيل دخول ناجح', userData);

          // التوجيه إلى الشاشة الرئيسية
          router.replace('/(tabs)');

        }
      } else {
        setError('كود التحقق غير صحيح، يرجى المحاولة مرة أخرى');
      }
    } catch (err) {
      setError('حدث خطأ في التحقق');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // الانتقال للحقل التالي تلقائياً
      if (value && index < 5) {
        // التركيز على الحقل التالي
      }
    }
  };

  if (step === 'LOGIN') {
    return (
      <ScreenContainer className="flex-1 justify-center p-6 bg-background">
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
          <View className="gap-8">
            {/* الرأس */}
            <View className="items-center gap-4">
              <View className="w-20 h-20 bg-primary rounded-full items-center justify-center">
                <Text className="text-4xl">🎓</Text>
              </View>
              <Text className="text-3xl font-bold text-foreground text-center">
                إدارة المدرسة الذكية
              </Text>
              <Text className="text-base text-muted text-center">
                بوابة المدرسين والإداريين
              </Text>
            </View>

            {/* نموذج الدخول */}
            <View className="gap-4">
              {/* حقل البريد الإلكتروني */}
              <View className="gap-2">
                <Text className="text-sm font-bold text-muted">البريد الإلكتروني</Text>
                <TextInput
                  placeholder="teacher@school.edu"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  editable={!isLoading}
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
                  placeholderTextColor="#999"
                />
              </View>

              {/* حقل كلمة المرور */}
              <View className="gap-2">
                <Text className="text-sm font-bold text-muted">كلمة المرور</Text>
                <TextInput
                  placeholder="••••••••"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  editable={!isLoading}
                  className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
                  placeholderTextColor="#999"
                />
              </View>

              {/* رسالة الخطأ */}
              {error ? (
                <View className="bg-error/10 border border-error rounded-lg p-3">
                  <Text className="text-error text-sm font-semibold">{error}</Text>
                </View>
              ) : null}

              {/* زر الدخول */}
              <TouchableOpacity
                onPress={handleLoginSubmit}
                disabled={isLoading || !email || !password}
                className={`rounded-lg py-4 items-center justify-center flex-row gap-2 ${
                  isLoading || !email || !password
                    ? 'bg-primary/50'
                    : 'bg-primary'
                }`}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <>
                    <Text className="text-white font-bold text-base">متابعة للتحقق</Text>
                    <Text className="text-white text-xl">→</Text>
                  </>
                )}
              </TouchableOpacity>

              {/* نص المساعدة */}
              <Text className="text-xs text-muted text-center">
                كود التحقق: {VERIFICATION_CODE}
              </Text>
            </View>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="flex-1 justify-center p-6 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <View className="gap-8">
          {/* الرأس */}
          <View className="items-center gap-4">
            <Text className="text-2xl font-bold text-foreground">التحقق من الهوية</Text>
            <Text className="text-sm text-muted text-center">
              أدخل كود التحقق المكون من 6 أرقام المرسل إلى بريدك الإلكتروني
            </Text>
          </View>

          {/* حقول كود التحقق */}
          <View className="gap-4">
            <View className="flex-row justify-between gap-2">
              {verificationCode.map((digit, idx) => (
                <TextInput
                  key={idx}
                  value={digit}
                  onChangeText={(value) => handleCodeChange(idx, value)}
                  maxLength={1}
                  keyboardType="numeric"
                  editable={!isLoading}
                  className="flex-1 bg-surface border border-border rounded-lg py-4 text-center text-xl font-bold text-primary"
                  placeholderTextColor="#999"
                />
              ))}
            </View>

            {/* رسالة الخطأ */}
            {error ? (
              <View className="bg-error/10 border border-error rounded-lg p-3">
                <Text className="text-error text-sm font-semibold text-center">{error}</Text>
              </View>
            ) : null}

            {/* زر التأكيد */}
            <TouchableOpacity
              onPress={handleVerifySubmit}
              disabled={isLoading || verificationCode.some(d => !d)}
              className={`rounded-lg py-4 items-center justify-center ${
                isLoading || verificationCode.some(d => !d)
                  ? 'bg-primary/50'
                  : 'bg-primary'
              }`}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-base">تأكيد الدخول</Text>
              )}
            </TouchableOpacity>

            {/* زر العودة */}
            <TouchableOpacity
              onPress={() => {
                setStep('LOGIN');
                setError('');
                setVerificationCode(['', '', '', '', '', '']);
              }}
              disabled={isLoading}
            >
              <Text className="text-primary text-sm font-semibold text-center">
                العودة لتعديل البريد الإلكتروني
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
