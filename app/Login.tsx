import { View, Text, Image, TextInput, Pressable , SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native'
import React from 'react';
import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Link, useRouter} from 'expo-router';
import Glasscard from '../components/Glasscard'; // path apne hisaab se set karo
import { Checkbox } from 'react-native-paper';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRemember, setIsPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const router = useRouter();
  
  // Debug logging to check if component is rendering
  console.log("🔍 DEBUG: Login component rendered");
  
  return (
    <SafeAreaView className="flex-1 bg-gray-200">
      {/* Background Image - Fixed Position */}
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
          zIndex: 1
        }}
      />
      
      {/* Main Content Container with Keyboard Avoidance */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View className="flex-1 justify-center items-center px-4">
          <Glasscard style={{ width: '100%', maxWidth: 400, height: 750, zIndex: 2 }}>
            {/* Back Button */}
            <Pressable
              className="absolute top-8 left-8 p-2"
              style={{marginLeft: -16}}
              onPress={() => {
                router.replace('/Student_welcome_Screen')
              }}
            >
              <FontAwesome name="chevron-left" size={18} color="#6b7280" />
            </Pressable>
            
            {/* Title - Centered */}
            <Text className="text-2xl text-gray-800 font-semibold mt-16 mb-8 text-center" style={{marginLeft: -240}}>Login</Text>

            {/* Form Container */}
            <View className="w-full px-8">
              {/* Email Input */}
              <Text className="mb-2 text-gray-700 font-medium" style={{marginLeft: -22}}>Email</Text>
              <View className='flex-row items-center border border-blue-300 p-1 rounded-lg mb-4 bg-white'
               style={{marginLeft: -22, marginRight: 10, width: 295, height: 50}}>
                <TextInput
                  className='flex-1 px-3'
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize='none'
                  placeholderTextColor="#BDBDBD"
                />
                <FontAwesome name="envelope" size={16} color="#888" style={{marginRight: 12}} />
              </View>
              
              {/* Password Input */}
              <Text className='mb-2 text-gray-700 font-medium' style={{marginLeft: -22}}>Password</Text>
              <View className='flex-row items-center border border-blue-300 p-1 rounded-lg mb-2 bg-white'
              style={{marginLeft: -22, width: 295, height: 50}}>
                <TextInput
                  className='flex-1 px-3'
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholderTextColor="#BDBDBD"
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} style={{marginRight: 12}}>
                  <FontAwesome name={showPassword ? "eye-slash" : "eye"} size={16} color="#888" />
                </Pressable>
              </View>
            </View>

            {/* Remember Me and Forgot Password */}
            <View className='flex-row items-center justify-between w-full px-13 mb-8'>
              <View className="flex-row items-center"
              style={{marginLeft: -4}}>
                <Checkbox
                  status={isRemember? 'checked' : 'unchecked'}
                  onPress={()=> setIsPassword(!isRemember)}
                  color="#007AFF"
                  theme={{ colors: { outline: '#E0E0E0' } }}
                />
                <Text className="text-base text-gray-700">Remember me</Text>
              </View>
              <Link href="/forgotPassword">
                <Text className="text-base text-gray-500 ml-20">Forgot Password?</Text>
              </Link>
            </View>

            {/* Login Button */}
            <Pressable 
              onPress={() => router.push('/Home_Screen')} 
              className="bg-blue-500 py-4 rounded-lg w-full mx-8"
              android_ripple={{ color: '#1d4ed8' }}
            >
              <Text className="text-white text-center text-lg font-bold">Login</Text>
            </Pressable>
          </Glasscard>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  ) 
}

export default Login;