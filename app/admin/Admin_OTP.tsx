// import React, { useState } from 'react';
// import { SafeAreaView, View, Text, TextInput, Image, Pressable, Alert, Modal } from 'react-native';
// import { useRouter, useLocalSearchParams } from 'expo-router';
// import Svg, { Polygon } from 'react-native-svg';
// import { FontAwesome } from '@expo/vector-icons';
// import Constants from "expo-constants";

// const API_URL = Constants.expoConfig?.extra?.Expo_URL;

// const Admin_forgot_pass = () => {
//   const router = useRouter();
//   const { email } = useLocalSearchParams();
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);
//   const inputRefs = React.useRef<TextInput[]>([]);
//   const [modalVisible, setModalVisible] = useState(false); // ✅ for Modal

//   const handleGoBack = () => {
//     router.replace('./Admin_forgot_pass');
//   };

//   const handleOtpChange = (text: string, index: number) => {
//     const newOtp = [...otp];
//     newOtp[index] = text;
//     setOtp(newOtp);

//     if (text && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyPress = (e: any, index: number) => {
//     if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
//       inputRefs.current[index - 1]?.focus();
//     }
//   };

//   const handleContinue = async () => {
//     const otpString = otp.join('');
//     if (otpString.length !== 6) {
//       Alert.alert("Error", "Please enter a valid 6-digit OTP");
//       return;
//     }

//     try {
//       const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, otp: otpString }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         Alert.alert("Success", "OTP Verified!");
//         router.push({
//           pathname: "./Admin_setNewpass",
//           params: { email, otp: otpString },
//         });
//       } else {
//         Alert.alert("Error", data.message || "Invalid OTP");
//       }
//     } catch (error) {
//       console.error("OTP Error:", error);
//       Alert.alert("Error", "Something went wrong");
//     }
//   };

//   // ✅ Resend OTP API + Modal
//   const handleResend = async () => {
//     try {
//       const res = await fetch(`${API_URL}/api/auth/resend-otp`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setModalVisible(true); // ✅ show success modal
//       } else {
//         Alert.alert("Error", data.message || "Failed to resend OTP");
//       }
//     } catch (error) {
//       console.error("Resend Error:", error);
//       Alert.alert("Error", "Something went wrong");
//     }
//   };

//   return (
//     <SafeAreaView className="flex-1 bg-blue-300">
//       {/* Back button */}
//       <Pressable
//         className="absolute z-10 w-10 h-10 items-center justify-center rounded-full bg-white/20"
//         style={{ marginTop: 20, marginLeft: 20 }}
//         onPress={handleGoBack}
//       >
//         <FontAwesome name="chevron-left" size={20} color="gray" />
//       </Pressable>

//       {/* Background with V-shape */}
//       <View className="w-full" style={{ marginTop: -165 }}>
//         <Svg height="550" width="100%" viewBox="-1 2 100 100" preserveAspectRatio="none">
//           <Polygon points="-135,0 160,40 50,100" fill="#ffffff" />
//           <View className='flex items-center justify-center'>
//             <Image
//               source={require('../../assets/images/AdminForgotPassword_img.png')}
//               style={{ marginTop: 200, width: 500, height: 235 }}
//               resizeMode="contain"
//             />
//           </View>
//         </Svg>
//       </View>

//       {/* Content Section */}
//       <View className="flex-1 px-8 items-center">
//         <Text className="text-2xl font-semibold text-gray-800 mb-5 text-center">
//           Enter the Verification Code
//         </Text>
//         <Text className="text-gray-600 mb-6">
//           We've sent a code to <Text className="text-blue-500 font-medium">{email}</Text>
//         </Text>

//         {/* OTP Inputs */}
//         <View className="flex-row justify-between mb-6">
//           {otp.map((digit, index) => (
//             <TextInput
//               key={index}
//               ref={(ref) => {
//                 if (ref) inputRefs.current[index] = ref;
//               }}
//               value={digit}
//               onChangeText={(text) => handleOtpChange(text, index)}
//               onKeyPress={(e) => handleKeyPress(e, index)}
//               className="w-12 h-12 bg-white border border-gray-300 rounded-lg m-1 text-center text-lg font-bold"
//               maxLength={1}
//               keyboardType="numeric"
//               style={{ fontSize: 18 }}
//             />
//           ))}
//         </View>

//         {/* Continue Button */}
//         <Pressable
//           onPress={handleContinue}
//           className="bg-blue-500 rounded-lg py-4 items-center mb-6"
//           style={{ width: 300 }}
//         >
//           <Text className="text-white font-bold text-lg">Continue</Text>
//         </Pressable>

//         {/* Resend Link */}
//         <View className="items-center">
//           <Text className="text-gray-600">
//             Didn't receive the code?{' '}
//             <Text
//               className="text-blue-500 font-medium"
//               onPress={handleResend}
//             >
//               Resend
//             </Text>
//           </Text>
//         </View>
//       </View>

//       {/* ✅ Modal for Resend Confirmation */}
//       <Modal
//         transparent={true}
//         visible={modalVisible}
//         animationType="fade"
//         onRequestClose={() => setModalVisible(false)}
//       >
//         <View className="flex-1 justify-center items-center bg-black/50">
//           <View className="bg-white rounded-2xl p-6 w-80 items-center">
//             <FontAwesome name="envelope" size={30} color="blue" />
//             <Text className="text-lg font-semibold mt-2">OTP Resent!</Text>
//             <Text className="text-gray-600 text-center mt-1">
//               A new OTP has been sent to {email}.
//             </Text>
//             <Pressable
//               onPress={() => setModalVisible(false)}
//               className="bg-blue-500 rounded-lg py-2 px-6 mt-4"
//             >
//               <Text className="text-white font-bold">OK</Text>
//             </Pressable>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// export default Admin_forgot_pass;



import React, { useState, useRef } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, Alert, Modal } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Constants from "expo-constants";
import { FontAwesome } from '@expo/vector-icons';

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const Admin_OTP = () => {
  const router = useRouter();
  const { email } = useLocalSearchParams();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<TextInput[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleContinue = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) return Alert.alert("Error", "Please enter a valid 6-digit OTP");

    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otpString }),
      });
      const data = await res.json();
      if (res.ok) {
        Alert.alert("Success", "OTP Verified!");
        router.push({ pathname: "./Admin_setNewpass", params: { email, otp: otpString } });
      } else {
        Alert.alert("Error", data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("OTP Error:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  const handleResend = async () => {
    try {
      const res = await fetch(`${API_URL}/api/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) setModalVisible(true);
      else Alert.alert("Error", data.message || "Failed to resend OTP");
    } catch (error) {
      console.error("Resend Error:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-blue-300 items-center justify-center">
      <Text className="text-2xl font-semibold mb-4">Enter OTP</Text>
      <View className="flex-row justify-between mb-6">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => { if(ref) inputRefs.current[index] = ref; }}
            value={digit}
            onChangeText={text => handleOtpChange(text, index)}
            maxLength={1}
            keyboardType="numeric"
            className="w-12 h-12 bg-white border rounded text-center mx-1 text-lg font-bold"
          />
        ))}
      </View>

      <Pressable
        onPress={handleContinue}
        className="bg-blue-500 py-3 w-80 rounded-lg items-center mb-4"
      >
        <Text className="text-white font-bold">Continue</Text>
      </Pressable>

      <Text className="text-blue-500" onPress={handleResend}>Resend OTP</Text>

      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white rounded-2xl p-6 w-80 items-center">
            <FontAwesome name="envelope" size={30} color="blue" />
            <Text className="text-lg font-semibold mt-2">OTP Resent!</Text>
            <Pressable
              onPress={() => setModalVisible(false)}
              className="bg-blue-500 rounded-lg py-2 px-6 mt-4"
            >
              <Text className="text-white font-bold">OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Admin_OTP;
