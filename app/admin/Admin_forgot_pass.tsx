import React from 'react';
import { SafeAreaView, View, Text, TextInput, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Polygon } from 'react-native-svg';
import { Feather, FontAwesome, FontAwesome5 } from '@expo/vector-icons';

const Admin_forgot_pass = () => {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [newPassword, setNewPassword] = React.useState(false);
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleSendOTP = () => {
    router.push('./Admin_OTP');
  };
  const handleGoBack = () => {
    router.replace('./AdminLogin');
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
      <View className="w-full" style={{marginTop:-165}}>
        <Svg height="550" width="100%" viewBox="-1 2 100 100" preserveAspectRatio="none">
          <Polygon points="-135,0 160,40 50,100" fill="#ffffff" />
          <View className='flex items-center justify-center'>
            <Image
              source={require('../../assets/images/AdminForgotPassword_img.png')}
              style={{ marginTop: 200, width: 500, height: 235 }}
              resizeMode="contain"
              fadeDuration={0}
            />
          </View>
        </Svg>
      </View>

      {/* Content Section */}
      <View className="flex-1 px-8 items-center">
        <Text className="text-2xl font-semibold text-gray-800 mb-5 text-center"
        style={{ marginLeft: -122, marginTop: -6 }}>
        Forgot Password ?
        </Text>
        <Text className="text-gray-600 mb-6">
                  Enter your mobile number we'll send you a code reset your password
                </Text>
                
                {/* Mobile Number Input */}
                <View className="mb-6">
                  <Text className="text-gray-700 font-medium mb-2">Register Mobile Number</Text>
                  <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
                  style={{ width: 300 }}>
                    <TextInput
                      value={mobileNumber}
                      onChangeText={setMobileNumber}
                      placeholder="Enter your number"
                      keyboardType="phone-pad"
                      className="flex-1 py-3 text-gray-700"
                      style={{ fontSize: 16 }}
                    />
                    <FontAwesome5 name="mobile-alt" size={16} color="#9CA3AF" />
                  </View>
                </View>
        
                {/* Send OTP Button */}
                <Pressable
                  onPress={handleSendOTP}
                  className="bg-blue-500 rounded-lg py-4 items-center mb-6"
                  style={{ width: 300 }}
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

export default Admin_forgot_pass;