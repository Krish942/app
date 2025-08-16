import React from 'react';
import { SafeAreaView, View, Text, TextInput, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Polygon } from 'react-native-svg';
import { Feather, FontAwesome, FontAwesome5 } from '@expo/vector-icons';

const Admin_forgot_pass = () => {
  const router = useRouter();
  const [otp, setOtp] = React.useState(['', '', '', '', '', '']);
  const inputRefs = React.useRef<TextInput[]>([]);

  const handleGoBack = () => {
    router.replace('./Admin_forgot_pass');
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus to next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      console.log('OTP entered:', otpString);
      // Navigate to reset password screen
      router.push('./Admin_setNewpass');
    }
  };

  const handleResend = () => {
    console.log('Resending OTP...');
    // Add resend OTP logic here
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
        style={{ marginTop: -6 }}>
        Enter the Verification Code
        </Text>
        <Text className="text-gray-600 mb-6">
                  We're sent a code to{' '}
                  <Text className="text-blue-500 font-medium">9876543210</Text>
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
                      className="w-12 h-12 bg-white border border-gray-300 rounded-lg m-1 text-center text-lg font-bold"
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
                  style={{ width: 300 }}
                  android_ripple={{ color: '#1d4ed8' }}
                >
                  <Text className="text-white font-bold text-lg">Continue</Text>
                </Pressable>
        
                {/* Resend Link */}
                <View className="items-center">
                  <Text className="text-gray-600">
                    Didn't receive the code?{' '}
                    <Text 
                      className="text-blue-500 font-medium"
                      onPress={handleResend}
                    >
                      Resend
                    </Text>
                  </Text>
                </View>
      </View>
    </SafeAreaView>
  );
};

export default Admin_forgot_pass;