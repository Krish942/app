// import React, {useState} from 'react';
// import { SafeAreaView, View, Text, TextInput, Image, Pressable, Alert } from 'react-native';
// import { useRouter } from 'expo-router';
// import Svg, { Polygon } from 'react-native-svg';
// import { Feather, FontAwesome, FontAwesome5 } from '@expo/vector-icons';
// import Constants from "expo-constants";
//   import { useLocalSearchParams } from "expo-router";
// const API_URL = Constants.expoConfig?.extra?.Expo_URL;
// const Admin_setNewpass = () => {



// const { email, otp } = useLocalSearchParams();
//   const [newPassword, setNewPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');
//     const [showNewPassword, setShowNewPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const router = useRouter();
  
//  const handleResetPassword = async () => {
//   if (newPassword !== confirmPassword) {
//     Alert.alert("Error", "Passwords do not match");
//     return;
//   }

//   try {
//     const res = await fetch(`${API_URL}/api/auth/reset-password`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, otp, newPassword }),
//     });

//     const data = await res.json();

//     if (res.ok) {
//       Alert.alert("Success", data.msg || "Password reset successful!");
//       router.push("./Admin_Reset_SuccessScreen");
//     } else {
//       Alert.alert("Error", data.msg || "Reset failed");
//     }
//   } catch (error) {
//     console.error("Reset Error:", error);
//     Alert.alert("Error", "Something went wrong");
//   }
// };

//   const handleGoBack = () => {
//     router.replace('./Admin_OTP');
//   };

//   return (
//     <SafeAreaView className="flex-1 bg-blue-300">
//         <Pressable 
//         className="absolute z-10 w-10 h-10 items-center justify-center rounded-full bg-white/20"
//         style={{ marginTop: 20, marginLeft: 20 }}
//         onPress={handleGoBack}
//         android_ripple={{ color: '#ffffff30' }}
//         >
//             <FontAwesome name="chevron-left" size={20} color="gray" />
//         </Pressable>
//       {/* Background with V-shape */}
//       <View className="w-full" style={{marginTop:-165}}>
//         <Svg height="550" width="100%" viewBox="-1 2 100 100" preserveAspectRatio="none">
//           <Polygon points="-135,0 160,40 50,100" fill="#ffffff" />
//           <View className='flex items-center justify-center'>
//             <Image
//               source={require('../../assets/images/AdminForgotPassword_img.png')}
//               style={{ marginTop: 200, width: 500, height: 235 }}
//               resizeMode="contain"
//               fadeDuration={0}
//             />
//           </View>
//         </Svg>
//       </View>

//       {/* Content Section */}
//       <View className="flex-1 px-8 items-center">
//         <Text className="text-2xl font-semibold text-gray-800 mb-1 text-center"
//         style={{ marginLeft: -120, marginTop: -6 }}>
//         Set New Password
//         </Text>
//         <Text className="text-gray-600 mb-2">
//                   Create a new password to securely update your account and regain access.
//                 </Text>
                
//                 {/* New Password Input */}
//                 <View className="mb-3">
//                   <Text className="text-gray-700 font-medium mb-1">New password</Text>
//                   <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
//                   style={{ width: 300 }}>
//                     <TextInput
//                       value={newPassword}
//                       onChangeText={setNewPassword}
//                       placeholder="Enter your new password"
//                       secureTextEntry={!showNewPassword}
//                       className="flex-1 py-3 text-gray-700"
//                       style={{ fontSize: 14 }}
//                     />
//                     <Pressable onPress={() => setShowNewPassword(!showNewPassword)}>
//                       <Feather name={showNewPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
//                     </Pressable>
//                   </View>
//                 </View>
        
//                 {/* Confirm Password Input */}
//                 <View className="mb-2">
//                   <Text className="text-gray-700 font-medium mb-1">Confirm Password</Text>
//                   <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
//                   style={{ width: 300 }}>
//                     <TextInput
//                       value={confirmPassword}
//                       onChangeText={setConfirmPassword}
//                       placeholder="Enter your confirm password"
//                       secureTextEntry={!showConfirmPassword}
//                       className="flex-1 py-3 text-gray-700"
//                       style={{ fontSize: 14 }}
//                     />
//                     <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
//                       <Feather name={showConfirmPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
//                     </Pressable>
//                   </View>
//                 </View>
        
//                 {/* Password Requirements */}
//                 <Text className="text-gray-500 text-sm mb-3">
//                   Your password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character (e.g., @, #, $, etc.).
//                 </Text>
        
//                 {/* Reset Password Button */}
//                 <Pressable
//                   onPress={handleResetPassword}
//                   className="bg-blue-500 rounded-lg py-3 items-center"
//                   style={{ width: 300 }}
//                   android_ripple={{ color: '#1d4ed8' }}
//                 >
//                   <Text className="text-white font-bold text-lg">Reset password</Text>
//                 </Pressable>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default Admin_setNewpass;





import React, {useState} from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Constants from "expo-constants";

const API_URL = Constants.expoConfig?.extra?.Expo_URL;

const Admin_setNewpass = () => {
  const router = useRouter();
  const { email, otp } = useLocalSearchParams();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleResetPassword = async () => {
    if(newPassword !== confirmPassword) return Alert.alert("Error", "Passwords do not match");

    try {
      const res = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await res.json();
      if(res.ok){
        Alert.alert("Success", data.msg || "Password reset successful!");
        router.push('./AdminLogin');
      } else {
        Alert.alert("Error", data.msg || "Reset failed");
      }
    } catch(error){
      console.error("Reset Error:", error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-blue-300 items-center justify-center">
      <Text className="text-2xl font-semibold mb-4">Set New Password</Text>
      <TextInput
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="New Password"
        secureTextEntry
        className="bg-white w-80 px-4 py-2 rounded-lg mb-4"
      />
      <TextInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm Password"
        secureTextEntry
        className="bg-white w-80 px-4 py-2 rounded-lg mb-4"
      />
      <Pressable
        onPress={handleResetPassword}
        className="bg-blue-500 py-3 w-80 rounded-lg items-center"
      >
        <Text className="text-white font-bold">Reset Password</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Admin_setNewpass;
