import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Pressable, Image, SafeAreaView } from 'react-native';
import { FontAwesome5, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const TeacherOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<TextInput[]>([]);
  const router = useRouter();

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus to next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      console.log('OTP entered:', otpString);
      // Navigate to reset password screen
      router.push('/teacher/TeacherResetPassword');
    }
  };

  const handleResend = () => {
    console.log('Resending OTP...');
    // Add resend OTP logic here
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Section */}
      <View className="flex-row items-center p-4">
        <Pressable
          className="p-2"
          onPress={() => router.replace('/teacher/Teacher_forgotPassword')}
        >
          <FontAwesome name="chevron-left" size={18} color="#374151" />
        </Pressable>
      </View>

      {/* Logo Section */}
      <View className="items-center justify-center px-4">
        <Image
          source={require('../../assets/images/Teacher_OTP.png')}
          className="h-64 w-64"
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>

      {/* Form Section */}
      <View className="bg-blue-200 px-8 py-8 mx-3 mb-4" style={{marginTop: -8}}>
        <Text className="text-2xl font-semibold text-gray-800 mb-2">
          Enter the verification code
        </Text>
        
        <Text className="text-gray-600 mb-6">
          We're sent a code to{' '}
          <Text className="text-blue-500 font-medium">9876543210</Text>
        </Text>
        
        {/* OTP Input Fields */}
        <View className="flex-row justify-between mb-6">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                if (ref) inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              className="w-12 h-12 bg-white border border-gray-300 rounded-lg text-center text-lg font-bold"
              maxLength={1}
              keyboardType="numeric"
              style={{ fontSize: 18 }}
            />
          ))}
        </View>

        {/* Continue Button */}
        <Pressable
          onPress={handleContinue}
          className="bg-blue-500 rounded-lg py-4 items-center mb-6"
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Continue</Text>
        </Pressable>

        {/* Resend Link */}
        <View className="items-center">
          <Text className="text-gray-600">
            Didn't receive the code?{' '}
            <Text 
              className="text-blue-500 font-medium"
              onPress={handleResend}
            >
              Resend
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TeacherOTP;
