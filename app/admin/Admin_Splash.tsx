import React from 'react';
import { SafeAreaView, View, Text, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Polygon } from 'react-native-svg';
import { FontAwesome } from '@expo/vector-icons';

const Admin_Splash = () => {
  const router = useRouter();

  const handleSignIn = () => {
    router.push('./AdminLogin');
  };

  const handleSignUp = () => {
    router.push('./Admin_signup');
  };

  const handleGoBack = () => {
    router.replace('../Student_welcome_Screen');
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
              source={require('../../assets/images/AdminSplash_Logo.png')}
              style={{ marginTop: 200, width: 500, height: 220 }}
              resizeMode="contain"
              fadeDuration={0}
            />
          </View>
        </Svg>
      </View>

      {/* Content Section */}
      <View className="flex-1 px-8 items-center">
        {/* Greeting */}
        <Text className="text-2xl font-bold text-gray-800 mb-5 text-center">
          👋 Hello, Admin!
        </Text>
        
        {/* Welcome Description */}
        <Text className="text-base text-gray-600 text-center leading-6 mb-10 px-2">
          Welcome to your centralized school management system, where you can efficiently oversee and streamline daily operations. Stay in control of student records, teacher performance, fee tracking, communication, and more - all in one place!
        </Text>
        
        {/* Buttons Container */}
        <View className="w-full gap-4">
          {/* Sign In Button */}
          <Pressable 
            className="bg-blue-500 py-3 mt-2 rounded-lg items-center shadow-sm"
            onPress={handleSignIn}
            android_ripple={{ color: '#ffffff30' }}
          >
            <Text className="text-white text-lg font-semibold">
              Sign In
            </Text>
          </Pressable>
          
          {/* Sign Up Button */}
          <Pressable 
            className="bg-white py-3 rounded-lg items-center border border-blue-500 shadow-sm"
            onPress={()=> router.push('./Admin_signup')}
            android_ripple={{ color: '#00000010' }}
          >
            <Text className="text-blue-500 text-lg font-semibold">
              Sign UP
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Admin_Splash;