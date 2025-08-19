import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, SafeAreaView } from 'react-native';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const TeacherForgotPassword = () => {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleSendOTP = async () => {
    try {
      const res = await fetch(`${API_URL}/api/auth/request-reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log("OTP Sent:", data);

        // Pass email to OTP screen
        router.push({
          pathname: "/teacher/TeacherOTP",
          params: { email },
        });
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Forgot Password Error:", error);
      alert("Server not reachable!");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Section */}
      <View className="flex-row items-center p-4">
        <Pressable className="p-2" onPress={() => router.back()}>
          <FontAwesome name="chevron-left" size={18} color="#374151" />
        </Pressable>
      </View>

      {/* Logo Section */}
      <View className="items-center justify-center px-4">
        <Image
          source={require('../../assets/images/Teacher_forgotPassword.png')}
          className="h-64 w-64"
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>

      {/* Form Section */}
      <View className="bg-blue-200 px-8 py-8 mx-3 mb-4" style={{ marginTop: -8 }}>
        <Text className="text-2xl font-semibold text-gray-800 mb-2">
          Forgot Password?
        </Text>

        <Text className="text-gray-600 mb-6">
          Enter your registered email and we’ll send you a code to reset your password
        </Text>

        {/* Email Input */}
        <View className="mb-6">
          <Text className="text-gray-700 font-medium mb-2">Registered Email</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <MaterialIcons name="email" size={18} color="#9CA3AF" />
          </View>
        </View>

        {/* Send OTP Button */}
        <Pressable
          onPress={handleSendOTP}
          className="bg-blue-500 rounded-lg py-4 items-center mb-6"
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Send OTP</Text>
        </Pressable>

        {/* Back to Login Link */}
        <View className="items-center">
          <Text className="text-gray-600">
            Back to{' '}
            <Text
              className="text-blue-500 font-medium"
              onPress={() => router.push('/teacher/TeacherLogin')}
            >
              Log in
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TeacherForgotPassword;
