import React from 'react';
import { View, Text, Image, Pressable , TextInput, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
// import {  } from 'react-native-paper';
import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Link, useRouter } from 'expo-router';
import Glasscard from '../components/Glasscard';

const ForgotPassword = () => {
     
    const [ number, setNumber ] = useState("");
    const router = useRouter();
    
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
                <View className="flex-1 px-4">
                    <Glasscard style={{ width: '100%', maxWidth: 400, height: 750, zIndex: 2 }}>
                        {/* Back Button */}
                        <Pressable
                            className="absolute top-8 left-8 p-2"
                            style={{marginLeft: -16}}
                            onPress={() => {
                                router.replace('/Login')
                            }}
                        >
                            <FontAwesome name="chevron-left" size={18} color="#6b7280" />
                        </Pressable>
                        
                        {/* Title */}
                        <Text className="text-2xl text-gray-800 font-semibold mt-16 mb-2 text-center "style={{marginLeft: -120}}>Forgot Password ?</Text>
                        
                        {/* Description */}
                        <Text className='text-sm text-gray-500 text-center px-8'style={{marginLeft: -31}}>
                            Enter your mobile number we'll send you a code 
                        </Text>
                        <Text className='text-sm text-gray-500 text-center px-8 mb-8'style={{marginLeft: -163}}>
                            to reset your password
                        </Text>

                        {/* Form Container */}
                        <View className="w-full px-8">
                            <Text className="text-lg text-gray-800 mb-3" style={{marginLeft: -20}}>Registered Mobile Number</Text>
                            
                            {/* Phone Input */}
                            <View className='flex-row items-center border border-blue-300 p-1 rounded-lg mb-6 bg-white'
                            style={{marginLeft: -22, width: 295, height: 50}}>
                                <TextInput
                                    className='flex-1 px-3'
                                    placeholder='Enter your Number'
                                    placeholderTextColor="#BDBDBD"
                                    onChangeText={setNumber}
                                    value={number}
                                    keyboardType='phone-pad'
                                />
                                <FontAwesome name="phone" size={16} color="#888" style={{marginRight: 12}} />
                            </View>
                        </View>

                        {/* Send OTP Button */}
                        <Pressable
                            onPress={() => router.push('/OTPscreen')} 
                            className="bg-blue-500 py-3 rounded-lg mx-8 mb-6"
                            style={{marginLeft: 30, width: 295, height: 45}}
                            android_ripple={{ color: '#1d4ed8' }}
                        >
                            <Text className="text-white text-center text-lg font-bold">Send OTP</Text>
                        </Pressable>

                        {/* Back to Login Link */}
                        <Text className='text-center text-gray-600'>
                            Back to <Link href="/Login"><Text className="text-blue-600 underline">Login</Text></Link>
                        </Text>
                    </Glasscard>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

export default ForgotPassword;
