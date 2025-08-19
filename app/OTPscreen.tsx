import { View, Text, Image, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';
import { useRouter, useLocalSearchParams, Link } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Glasscard from '../components/Glasscard';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL; // ✅ Your backend URL

const OTPscreen = () => {
  const router = useRouter();
  const { email } = useLocalSearchParams(); // ✅ Get email from ForgotPassword
  const [otp, setOtp] = useState(Array(6).fill(""));

  // Update OTP digit
  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
  };

  // ✅ Verify OTP API call
  const handleVerifyOTP = async () => {
    const code = otp.join(""); // join digits into a full OTP
    if (code.length < 6) {
      alert("Please enter a 6-digit OTP");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: code }),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("✅ OTP Verified:", data);

        // Navigate to ChangePassword, pass email
        router.push({ pathname: "/ChangePassword", params: { email } });
      } else {
        alert(data.message || "Invalid OTP!");
      }
    } catch (error) {
      console.error("❌ OTP Verification Error:", error);
      alert("Server not reachable!");
    }
  };

  return (
    <View className="bg-gray-200 flex-1">
      {/* Background Image */}
      <Image
        source={require('../assets/images/LMS_mandatory_bg.png')}
        className="absolute bottom-0 right-0 w-64 h-64"
        resizeMode="contain"
        style={{
          position: 'absolute',
          bottom: 30,
          right: -20,
          width: 256,
          height: 256,
          zIndex: 1,
        }}
      />

      <View className="flex-1 px-4 justify-center items-center">
        <Glasscard style={{ width: '100%', maxWidth: 400, minHeight: 500, zIndex: 2, paddingVertical: 30 }}>
          
          {/* Back Button */}
          <Pressable
            className="absolute top-8 left-8 p-2"
            style={{ marginLeft: -16 }}
            onPress={() => router.replace('/forgotPassword')}
          >
            <FontAwesome name="chevron-left" size={18} color="#6b7280" />
          </Pressable>

          <Text className="text-2xl text-center mt-16 mb-2">Enter Verification Code</Text>
          <Text className="text-sm text-center">
            We've sent a code to <Text className="text-blue-600">{email}</Text>
          </Text>

          {/* OTP Input Boxes */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 40,
              alignSelf: 'center',
              width: 290,
            }}
          >
            {otp.map((digit, idx) => (
              <View
                key={idx}
                style={{
                  width: 40,
                  height: 48,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: '#E0E0E0',
                  borderRadius: 8,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <TextInput
                  maxLength={1}
                  keyboardType="number-pad"
                  value={digit}
                  onChangeText={(text) => handleChange(text, idx)}
                  style={{
                    fontSize: 22,
                    textAlign: 'center',
                    width: '100%',
                    height: '100%',
                  }}
                />
              </View>
            ))}
          </View>

          {/* Continue Button */}
          <Pressable
            onPress={handleVerifyOTP}
            className="bg-blue-500 m-5 mt-10 w-30 py-3 rounded-md"
            android_ripple={{ color: '#1d4ed8' }}
            style={{ width: 290, alignSelf: 'center' }}
          >
            <Text className="text-white text-lg text-center">Continue</Text>
          </Pressable>

          <Text className="text-sm mt-5 text-center">
            Didn't receive the code?{" "}
            <Link href="/forgotPassword">
              <Text className="text-blue-600 underline">Resend</Text>
            </Link>
          </Text>
        </Glasscard>
      </View>
    </View>
  );
};

export default OTPscreen;
