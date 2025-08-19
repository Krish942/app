import React from 'react';
import { SafeAreaView, View, Text, TextInput, Image, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Polygon } from 'react-native-svg';
import { Feather, FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import Constants from "expo-constants";
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const Admin_Splash = () => {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);

  const routeByRole = (role:any) => {
    if (role === "Admin") {
      router.push("/admin/AdminDashboard");
    } else if (role === "Teacher") {
      router.push("/teacher/TeacherDashboard");
    } else if (role === "Student") {
      router.push("/Home_Screen");
    } else {
      Alert.alert("Error", "No valid role found.");
    }
  };

  // Called when user explicitly picks a role
  const loginWithRole = async (role) => {
    try {
      console.log("[loginWithRole] trying role:", role);
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // include chosen role so backend can set active role / issue tokens accordingly
        body: JSON.stringify({ email, password, asRole: role }),
        credentials: 'include', // attempt to include cookies (may depend on platform)
      });

      const data = await response.json().catch(() => ({ message: 'Invalid JSON from server' }));
      console.log("[loginWithRole] raw response:", response.status, data);

      if (response.ok) {
        // store tokens (if backend returned them) — optional, depends on your backend
        if (data.accessToken) {
          await AsyncStorage.setItem('accessToken', data.accessToken).catch(() => {});
        }
        if (data.refreshToken) {
          await AsyncStorage.setItem('refreshToken', data.refreshToken).catch(() => {});
        }
        routeByRole(role);
      } else {
        // Show backend's message (try common keys)
        const msg = data.message || data.msg || JSON.stringify(data) || 'Login failed';
        Alert.alert("Login Failed", msg);
      }
    } catch (error) {
      console.error("loginWithRole Error:", error);
      Alert.alert("Error", error.message || "Something went wrong during role login.");
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }

    try {
      console.log("[handleLogin] calling login API", { email });
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: 'include', // try to include cookies set by server
      });

      // parse JSON safely
      const data = await response.json().catch(() => ({ message: 'Invalid JSON from server' }));
      console.log("[handleLogin] response:", response.status, data);

      if (response.ok) {
        // Backend might return: { roles: [...], activeRole, accessToken, refreshToken, message }
        // If multiple roles and backend didn't set activeRole -> ask user to choose
        if (data.roles && Array.isArray(data.roles) && !data.activeRole && data.roles.length > 1) {
          // Build buttons for Alert
          const buttons = data.roles.map((role) => ({
            text: role,
            onPress: () => loginWithRole(role),
          }));
          // add cancel
          buttons.push({ text: 'Cancel', style: 'cancel' });

          Alert.alert("Choose Role", "Select which role you want to login as.", buttons);
          return;
        }

        // If backend gave activeRole or only one role -> proceed
        const chosenRole = data.activeRole || (Array.isArray(data.roles) && data.roles[0]) || data.role;
        // store tokens locally if provided (optional)
        if (data.accessToken) {
          await AsyncStorage.setItem('accessToken', data.accessToken).catch(() => {});
        }
        if (data.refreshToken) {
          await AsyncStorage.setItem('refreshToken', data.refreshToken).catch(() => {});
        }

        Alert.alert("Success", data.message || "Login successful!");
        // route to dashboard based on role
        routeByRole(chosenRole || 'Admin');
      } else {
        // Show clear backend error (helps debugging)
        const msg = data.message || data.msg || JSON.stringify(data) || `Server returned ${response.status}`;
        console.warn("[handleLogin] failed:", msg);
        Alert.alert("Login Failed", msg);
      }
    } catch (error) {
      console.error("Login Error:", error);
      // Show concrete error to user
      Alert.alert("Error", error.message || "Something went wrong. Please try again.");
    }
  };

  const handleGoBack = () => {
    router.replace('./Admin_Splash');
  };

  return (
    <SafeAreaView className="flex-1 bg-blue-300">
      <Pressable
        className="absolute z-10 w-10 h-10 items-center justify-center rounded-full bg-white/20"
        style={{ marginTop: 20, marginLeft: 20 }}
        onPress={handleGoBack}
        android_ripple={{ color: '#ffffff30' }}
      >
        <FontAwesome name="chevron-left" size={20} color="gray" />
      </Pressable>

      {/* Background with V-shape */}
      <View className="w-full" style={{ marginTop: -165 }}>
        <Svg height="550" width="100%" viewBox="-1 2 100 100" preserveAspectRatio="none">
          <Polygon points="-135,0 160,40 50,100" fill="#ffffff" />
          <View className='flex items-center justify-center'>
            <Image
              source={require('../../assets/images/AdminLogin_img.png')}
              style={{ marginTop: 200, height: 235 }}
              resizeMode="contain"
              fadeDuration={0}
            />
          </View>
        </Svg>
      </View>

      {/* Content Section */}
      <View className="flex-1 px-8 items-center">
        <Text className="text-2xl font-semibold text-gray-800 mb-5 text-center"
          style={{ marginLeft: -250, marginTop: -6 }}>
          Login
        </Text>

        {/* Email */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Email</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
            style={{ width: 300 }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              className="flex-1 text-gray-700"
              style={{ fontSize: 16 }}
              autoCapitalize="none"
            />
            <FontAwesome5 name="envelope" size={16} color="#9CA3AF" />
          </View>
        </View>

        {/* Password */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Password</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
            style={{ width: 300 }}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
              autoCapitalize="none"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
            </Pressable>
          </View>
        </View>

        {/* Remember Me + Forgot Password */}
        <View className="flex-row justify-between items-center mb-6" style={{ width: 300 }}>
          <Pressable onPress={() => setRememberMe(!rememberMe)} className="flex-row items-center">
            <View style={{
              width: 20, height: 20, borderWidth: 2, borderRadius: 4, marginRight: 8,
              backgroundColor: rememberMe ? '#3b82f6' : 'transparent', borderColor: rememberMe ? '#3b82f6' : '#d1d5db'
            }}>
              {rememberMe && (
                <FontAwesome name="check" size={12} color="white" style={{ textAlign: 'center', lineHeight: 16 }} />
              )}
            </View>
            <Text className="text-gray-700">Remember me</Text>
          </Pressable>

          <Pressable onPress={() => router.push('./Admin_forgot_pass')}>
            <Text className="text-blue-500 font-medium">Forgot password?</Text>
          </Pressable>
        </View>

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          className="bg-blue-500 rounded-lg py-4 items-center"
          style={{ width: 300 }}
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Login</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Admin_Splash;
