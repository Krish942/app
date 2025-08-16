import { View, Text, Image, Pressable, SafeAreaView } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import Glasscard from '../components/Glasscard'; // path apne hisaab se set karo
import { Feather } from '@expo/vector-icons';

const welcome_Screen = () => {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    setShowDropdown(false);
  };

  const handleLoginPress = () => {
    if (selectedRole === '') {
      setShowDropdown(!showDropdown);
    } else {
      // Navigate based on selected role
      switch (selectedRole) {
        case 'Student':
          router.replace('/Login');
          break;
        case 'Teacher':
          router.replace('/teacher/TeacherSplash');
          break;
        case 'Admin':
          router.replace('/admin/Admin_Splash');
          break;
        default:
          router.replace('/Login');
      }
      // Reset selected role after navigation
      setSelectedRole('');
    }
  };

  const getButtonText = () => {
    if (selectedRole === '') {
      return 'Login';
    }
    return `Login as ${selectedRole}`;
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-200">
      <Image
        source={require('../assets/images/LMS_mandatory_bg.png')}
        className="absolute bottom-0 right-0 w-64 h-64"
        resizeMode="contain"
        style={{ marginRight: -20, marginBottom: 30 }}
      />
      <View className="flex-1 justify-center items-center px-4">
        <Glasscard style={{ width: '100%', maxWidth: 400, height: 750 }}>
          <Text className="text-xl mt-60 font-semibold mb-2">👋 Hello {selectedRole}!</Text>
          <Text className="text-base text-center">
            Welcome back, Ready to learn and grow
          </Text>
          <Text className='mb-16'>today? 🚀</Text>
          
          {/* Login Button with Dropdown */}
          <View className="relative" style={{ width: 275 }}>
            <Pressable
              onPress={handleLoginPress}
              className="bg-blue-500 rounded-lg py-3 w-full items-center flex-row justify-center"
              style={{ elevation: 0 }}
              android_ripple={{ color: '#1d4ed8' }}
            >
              <Text className="text-white font-bold text-lg mr-2">{getButtonText()}</Text>
              <Feather 
                name={showDropdown ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#fff" 
              />
            </Pressable>

            {/* Dropdown Menu */}
            {showDropdown && (
              <View className="absolute top-full left-0 right-0 bg-white rounded-lg mt-1 shadow-lg border border-gray-200 z-10">
                <Pressable
                  onPress={() => handleRoleSelect('Student')}
                  className="px-4 py-3 border-b border-gray-100"
                  android_ripple={{ color: '#f3f4f6' }}
                >
                  <Text className="text-gray-800 font-medium">Login as Student</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleRoleSelect('Teacher')}
                  className="px-4 py-3 border-b border-gray-100"
                  android_ripple={{ color: '#f3f4f6' }}
                >
                  <Text className="text-gray-800 font-medium">Login as Teacher</Text>
                </Pressable>
                <Pressable
                  onPress={() => handleRoleSelect('Admin')}
                  className="px-4 py-3"
                  android_ripple={{ color: '#f3f4f6' }}
                >
                  <Text className="text-gray-800 font-medium">Login as Admin</Text>
                </Pressable>
              </View>
            )}
          </View>
        </Glasscard>
      </View>
    </SafeAreaView>
  );
};

export default welcome_Screen;