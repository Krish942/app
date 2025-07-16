import { View, Text, Image, TextInput, Pressable} from 'react-native'
import React from 'react';
import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Link, useRouter} from 'expo-router';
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
    // 1st view ye pure page ka container hai
    <View className='flex-col'>
      <Text className="mt-20 ml-10 text-2xl ">Welcome back !</Text>
      <Text className="text-sm ml-10 text-gray-500">Please enter your details to login</Text>
      {/* 2nd container image ke liye */}
      <View className="flex-row items-center justify-center mt-10 mb-10">
        <Image 
        source={require("../assets/images/Welcome_back_screen.png")} 
        className="w-4/5 h-48"
        resizeMode="contain"
        style={{
          maxWidth: 350,
          maxHeight: 200,
          aspectRatio: 16/9,
        }}
        // Figma images ke liye better quality
        fadeDuration={0}
        />
      </View>
      {/* 3rd container form ke liye */}
      <View className="flex-col">
        <Text className="mb-1 ml-5">Email </Text>
        {/* icon aur input ko contain karne ke liye */}
        <View className='flex-row items-center border w-64 p-1 ml-5 mb-1 px-3 rounded'
          style={{width: 320, borderColor: '#E0E0E0', borderWidth: 1}}
        >
          <TextInput
            className='flex-1'
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize='none'
            placeholderTextColor="#BDBDBD"
          />
          <FontAwesome name="envelope" size={16} color="#888" />
        </View>
        <Text className='mb-1 ml-5'>Password </Text>
          <View className='flex-row items-center border w-64 p-1 ml-5 mb-1 px-3 rounded'
           style={{width: 320, borderColor: '#E0E0E0', borderWidth: 1}}>
            <TextInput
            className='flex-1'
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholderTextColor="#BDBDBD"
            />

            <Pressable onPress={() => setShowPassword(!showPassword)}>
            <FontAwesome name={showPassword ? "eye-slash" : "eye"} size={16} color="#888" />
            </Pressable>
            
  
          </View>
      {/* form close */}
      </View>
{/* remember me forgot pass */}
      <View className='flex-row items-center justify-between w-64 ml-3 mb-2'>
        <View className="flex-row items-center mr-24">
          <Checkbox
          status={isRemember? 'checked' : 'unchecked'}
          onPress={()=> setIsPassword(!isRemember)}
          color="#007AFF"
          // style={{borderColor:}}
          />
          <Text className="text-s text-gray-500">Remember me</Text>
        </View>
        <Link href="/forgotPassword">
          <Text className="text-s text-gray-500">Forgot Password?</Text>
        </Link>
      </View>

      <Pressable 
        onPress={() => router.push('/Home_Screen')} 
        className="bg-green-600 m-5 w-30 py-3 rounded-md"
        style={{ width: 300, alignSelf: 'center'}}
        >
        <Text className="text-white text-center text-lg font-bold">Login</Text>
      </Pressable>

    </View>
  ) 
}

export default Login