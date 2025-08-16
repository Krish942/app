import React from 'react';
import { View, Text, Image, Pressable, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';

const TeacherSplash = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">

        <Pressable
            className="p-2"
            style={{marginLeft: 35, marginTop: 15}}
            onPress={() => {
            router.replace('/Student_welcome_Screen')
            }}
        >
            <FontAwesome name="chevron-left" size={18} color="#6b7280" />
        </Pressable>
      {/* Top Half - Illustration */}
      <View className="flex-1 bg-white justify-center items-center px-6" style={{marginBottom: 35}}>
        {/* <View className="items-center"> */}
          <Image
            source={require('../../assets/images/TeacherSplash_img.png')}
            className="w-64 h-64"
            resizeMode="contain"
          />
        {/* </View> */}
      </View>

      {/* Bottom Half - Text and Button */}
      <View className="bg-blue-100 px-6 py-20" style={{bottom: 65}}>
        <View className="items-center">
          {/* Greeting */}
          <Text className="text-2xl font-bold text-gray-800 mb-4">
            👋 Hello, Teacher!
          </Text>
          
          {/* Welcome Message */}
          <Text className="text-base text-center text-gray-700 mb-8 leading-6">
            We are delighted to have you on board! Your dedication and expertise will shape the future of our students. Access your dashboard to manage classes, track student progress, and enhance the learning experience.
          </Text>
          
          {/* Login Button */}
          <Pressable
            onPress={() => router.replace('/teacher/TeacherLogin')}
            className="bg-blue-500 rounded-lg py-4 px-8 w-full max-w-sm"
            android_ripple={{ color: '#1d4ed8' }}
          >
            <Text className="text-white font-bold text-lg text-center">Login</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TeacherSplash; 