import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, SafeAreaView, Alert } from 'react-native';
import { FontAwesome5, Feather, FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const TeacherLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        Alert.alert("Success", "Login successful!");
        // Store token if needed
        // await AsyncStorage.setItem("token", data.token);
        router.replace('/teacher/TeacherDashboard');
      } else {
        Alert.alert("Login Failed", data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      Alert.alert("Error", "Something went wrong. Try again.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Section */}
      <View className="flex-row items-center p-4">
        <Pressable
          className="p-2"
          onPress={() => router.replace('/teacher/TeacherSplash')}
        >
          <FontAwesome name="chevron-left" size={18} color="#374151" />
        </Pressable>
      </View>

      {/* Logo Section */}
      <View className="items-center justify-center px-4">
        <Image
          source={require('../../assets/images/TeacherLogin_Logo.png')}
          className="h-64 w-64"
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>

      {/* Login Form Section */}
      <View className="bg-blue-200 px-8 py-8 mx-3 mb-4" style={{ marginTop: -8 }}>
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Login
        </Text>
        
        {/* Email Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Email</Text>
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
            <FontAwesome5 name="envelope" size={16} color="#9CA3AF"/>
          </View>
        </View>

        {/* Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Password</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4">
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
            </Pressable>
          </View>
        </View>

        {/* Remember Me and Forgot Password */}
        <View className="flex-row justify-between items-center mb-6">
          <Pressable
            onPress={() => setRememberMe(!rememberMe)}
            className="flex-row items-center"
          >
            <View className={`w-5 h-5 border-2 rounded mr-2 ${rememberMe ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
              {rememberMe && (
                <FontAwesome name="check" size={12} color="white" style={{ textAlign: 'center', lineHeight: 16 }} />
              )}
            </View>
            <Text className="text-gray-700">Remember me</Text>
          </Pressable>
          
          <Pressable onPress={() => router.push('/teacher/Teacher_forgotPassword')}>
            <Text className="text-blue-500 font-medium">Forgot password?</Text>
          </Pressable>
        </View>

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          className="bg-blue-500 rounded-lg py-4 items-center"
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Login</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default TeacherLogin;
