import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, SafeAreaView } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const TeacherResetPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();
  const { email } = useLocalSearchParams(); // ✅ get email from params

  const handleResetPassword = async () => {
    if (newPassword === confirmPassword && newPassword.length >= 8) {
      try {
        const res = await fetch(`${API_URL}/api/auth/reset-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,   // ✅ send email, not mobileNumber
            newPassword,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          console.log("Password reset successful:", data);
          router.push("/teacher/Teacher_Reset_SuccessScreen");
        } else {
          alert(data.message || "Reset failed!");
        }
      } catch (error) {
        console.error("Reset Password Error:", error);
        alert("Server not reachable!");
      }
    } else {
      alert("Passwords do not match or invalid format!");
    }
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
          source={require('../../assets/images/Teacher_New_Password.png')}
          className="h-64 w-64"
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>

      {/* Form Section */}
      <View className="bg-blue-200 px-8 py-8 mx-3 mb-4" style={{ marginTop: -8 }}>
        <Text className="text-2xl font-semibold text-gray-800 mb-2">
          Set new password
        </Text>

        <Text className="text-gray-600 mb-6">
          Create a new password to securely update your account and regain access.
        </Text>

        {/* New Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">New password</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="Enter your new password"
              secureTextEntry={!showNewPassword}
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <Pressable onPress={() => setShowNewPassword(!showNewPassword)}>
              <Feather name={showNewPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
            </Pressable>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Confirm Password</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
            <TextInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Enter your confirm password"
              secureTextEntry={!showConfirmPassword}
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <Feather name={showConfirmPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
            </Pressable>
          </View>
        </View>

        {/* Password Requirements */}
        <Text className="text-gray-500 text-sm mb-6">
          Your password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character (e.g., @, #, $, etc.).
        </Text>

        {/* Reset Password Button */}
        <Pressable
          onPress={handleResetPassword}
          className="bg-blue-500 rounded-lg py-4 items-center"
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Reset password</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default TeacherResetPassword;
