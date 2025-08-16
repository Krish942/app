import React from 'react';
import { SafeAreaView, View, Text, TextInput, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Polygon } from 'react-native-svg';
import { Feather, FontAwesome, FontAwesome5 } from '@expo/vector-icons';

const Admin_Splash = () => {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleLogin = () => {
    router.push('./AdminDashboard');
  };
  const handleGoBack = () => {
    router.replace('./Admin_Splash');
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
                source={require('../../assets/images/AdminLogin_img.png')}
                style={{ marginTop: 200, height: 235 }}
                resizeMode="contain"
                fadeDuration={0}
              />
            </View>
          </Svg>
      </View>

      {/* Content Section */}
      <View className="flex-1 px-8 items-center">
        <Text className="text-2xl font-semibold text-gray-800 mb-5 text-center"
        style={{ marginLeft: -251, marginTop: -6 }}>
          Sign up
        </Text>
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Email</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
          style={{ width: 300 }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              className="flex-1 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <FontAwesome5 name="envelope" size={16} color="#9CA3AF"/>
          </View>
        </View>

        {/* Password Input */}
        <View className="mb-4">
          <Text className="text-gray-700 font-medium mb-2">Create Password</Text>
          <View className="flex-row items-center bg-white rounded-lg border border-gray-200 px-4"
          style={{ width: 300 }}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              className="flex-1 py-3 text-gray-700"
              style={{ fontSize: 16 }}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color="#9CA3AF" />
            </Pressable>
          </View>
        </View>

        {/* Remember Me and Forgot Password
        <View className="flex-row justify-between items-center mb-6">
          <Pressable
            onPress={() => setRememberMe(!rememberMe)}
            className="flex-row items-center"
          >
            <View className={`w-5 h-5 border-2 rounded mr-2 ${rememberMe ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
              {rememberMe && (
                <FontAwesome name="check" size={12} color="white" style={{ textAlign: 'center', lineHeight: 16 }} />
              )}
            </View>
            <Text className="text-gray-700">Remember me</Text>
          </Pressable>
          
          <Pressable onPress={() => router.push('./Admin_forgot_pass')}
            style={{ marginLeft: 65 }}>
            <Text className="text-blue-500 font-medium">Forgot password?</Text>
          </Pressable>
        </View> */}

        {/* Login Button */}
        <Pressable
          onPress={()=> router.push('/admin/AdminLogin')}
          className="bg-blue-500 rounded-lg py-4 mt-4 items-center"
          style={{ width: 300 }}
          android_ripple={{ color: '#1d4ed8' }}
        >
          <Text className="text-white font-bold text-lg">Sign Up</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Admin_Splash;