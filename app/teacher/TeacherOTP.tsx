import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Pressable, Image, SafeAreaView, Modal, ActivityIndicator } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const TeacherOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const inputRefs = useRef<TextInput[]>([]);
  const router = useRouter();
  const { email } = useLocalSearchParams();  // ✅ get email from params

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = async () => {
    const otpString = otp.join("");

    if (otpString.length === 6) {
      try {
        const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            otp: otpString,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          console.log("OTP Verified:", data);

          router.push({
            pathname: "/teacher/TeacherResetPassword",
            params: { email },
          });
        } else {
          alert(data.message || "Invalid OTP!");
        }
      } catch (error) {
        console.error("OTP Verify Error:", error);
        alert("Server not reachable!");
      }
    } else {
      alert("Please enter the 6-digit OTP.");
    }
  };

  const handleResend = async () => {
    setModalVisible(true);
    setLoading(true);
    setResendMessage("");

    try {
      const res = await fetch(`${API_URL}/api/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setResendMessage("OTP has been resent successfully to your email.");
      } else {
        setResendMessage(data.message || "Failed to resend OTP.");
      }
    } catch (error) {
      console.error("Resend OTP Error:", error);
      setResendMessage("Server not reachable!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Section */}
      <View className="flex-row items-center p-4">
        <Pressable
          className="p-2"
          onPress={() => router.replace('/teacher/TeacherForgotPassword')}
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
      <View className="bg-blue-200 px-8 py-8 mx-3 mb-4" style={{ marginTop: -8 }}>
        <Text className="text-2xl font-semibold text-gray-800 mb-2">
          Enter the verification code
        </Text>

        <Text className="text-gray-600 mb-6">
          We sent a code to{" "}
          <Text className="text-blue-500 font-medium">{email}</Text>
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
            Didn't receive the code?{" "}
            <Text
              className="text-blue-500 font-medium"
              onPress={handleResend}
            >
              Resend
            </Text>
          </Text>
        </View>
      </View>

      {/* Resend OTP Modal */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white w-80 rounded-2xl p-6">
            {loading ? (
              <ActivityIndicator size="large" color="#2563eb" />
            ) : (
              <>
                <Text className="text-lg font-semibold text-gray-800 mb-4">
                  Resend OTP
                </Text>
                <Text className="text-gray-600 mb-6">{resendMessage}</Text>
                <Pressable
                  onPress={() => setModalVisible(false)}
                  className="bg-blue-500 rounded-lg py-3 items-center"
                >
                  <Text className="text-white font-bold text-lg">OK</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default TeacherOTP;
