import React, { useState } from 'react';
import { 
  View, Text, Image, Pressable, TextInput, SafeAreaView, 
  KeyboardAvoidingView, Platform 
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Link, useRouter } from 'expo-router';
import Glasscard from '../components/Glasscard';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL; // ✅ Your backend URL

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const router = useRouter();

  // ✅ Send OTP Handler
  const handleSendOTP = async () => {
    if (!email) {
      alert("Please enter your registered email");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/auth/request-reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("✅ OTP Sent:", data);

        // Navigate to OTP Screen and pass email
        router.push({ pathname: "/OTPscreen", params: { email } });
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("❌ Forgot Password Error:", error);
      alert("Server not reachable!");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-200">
      {/* Background Image */}
      <Image
        source={require('../assets/images/LMS_mandatory_bg.png')}
        className="absolute bottom-0 right-0 w-64 h-64"
        resizeMode="contain"
        style={{ position: 'absolute', bottom: 30, right: -20, width: 256, height: 256, zIndex: 1 }}
      />
      
      {/* Main Content */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View className="flex-1 px-4">
          <Glasscard style={{ width: '100%', maxWidth: 400, height: 750, zIndex: 2 }}>
            
            {/* Back Button */}
            <Pressable
              className="absolute top-8 left-8 p-2"
              style={{ marginLeft: -16 }}
              onPress={() => router.replace('/Login')}
            >
              <FontAwesome name="chevron-left" size={18} color="#6b7280" />
            </Pressable>
            
            {/* Title */}
            <Text className="text-2xl text-gray-800 font-semibold mt-16 mb-2 text-center" style={{ marginLeft: -120 }}>
              Forgot Password?
            </Text>
            
            {/* Description */}
            <Text className="text-sm text-gray-500 text-center px-8" style={{ marginLeft: -31 }}>
              Enter your registered email, we'll send you a code 
            </Text>
            <Text className="text-sm text-gray-500 text-center px-8 mb-8" style={{ marginLeft: -163 }}>
              to reset your password
            </Text>

            {/* Email Input */}
            <View className="w-full px-8">
              <Text className="text-lg text-gray-800 mb-3" style={{ marginLeft: -20 }}>Registered Email</Text>
              
              <View 
                className="flex-row items-center border border-blue-300 p-1 rounded-lg mb-6 bg-white"
                style={{ marginLeft: -22, width: 295, height: 50 }}
              >
                <TextInput
                  className="flex-1 px-3"
                  placeholder="Enter your email"
                  placeholderTextColor="#BDBDBD"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <FontAwesome name="envelope" size={16} color="#888" style={{ marginRight: 12 }} />
              </View>
            </View>

            {/* Send OTP Button */}
            <Pressable
              onPress={handleSendOTP}
              className="bg-blue-500 py-3 rounded-lg mx-8 mb-6"
              style={{ marginLeft: 30, width: 295, height: 45 }}
              android_ripple={{ color: '#1d4ed8' }}
            >
              <Text className="text-white text-center text-lg font-bold">Send OTP</Text>
            </Pressable>

            {/* Back to Login */}
            <Text className="text-center text-gray-600">
              Back to <Link href="/Login"><Text className="text-blue-600 underline">Login</Text></Link>
            </Text>
          </Glasscard>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPassword;
