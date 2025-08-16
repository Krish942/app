import { View, Text, Image, TextInput, Pressable} from 'react-native';
import React from 'react';
import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { router, useRouter } from 'expo-router';
import Glasscard from '../components/Glasscard';

const ChangePassword = () => {
    const router = useRouter();
    const [newPassword , setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    return (
        <View className='bg-gray-200 flex-1'>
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
            <View className="flex-1 px-4 justify-center">
                <Glasscard style={{ width: '100%', maxWidth: 400, minHeight: 500, zIndex: 2, paddingVertical: 30, alignSelf: 'flex-start' }}>
                    <Pressable
                        className="mt-5 p-1 "
                        style={{marginLeft: -270}}
                        onPress={() => {
                        router.replace('/forgotPassword')
                        }}
                    >
                        <FontAwesome name="chevron-left" size={18} color="#6b7280" />
                    </Pressable>
                    <Text className='text-2xl mt-6 ml-10' style={{marginLeft: -110}}>Set New Password</Text>
                    <Text className=' text-gray-500 text-sm mt-1' style={{marginLeft: -25}}>Create a new password to securely update your</Text>
                    <Text className=' text-gray-500 text-sm' style={{marginLeft: -137}}>account and regain cases. </Text> 
                    {/* password form ke liye */}
                   <View className='flex-col'>
                        <Text className='text-xm mb-1 mt-4 ml-8'>New Password</Text>
                            <View className='flex-row ml-8 mr-7 items-center border w-64 px-2 p-1 rounded'
                            style={{width:291, borderColor: '#E0E0E0', borderWidth: 1}}>
                                <TextInput
                                className='flex-1'
                                placeholder='Enter your new password'
                                value={newPassword}
                                onChangeText={setNewPassword}
                                style={{fontSize: 11}}
                                />
                                <FontAwesome name="eye" size={16} color="#888" />
                            </View>
                        <Text className='text-xm mb-1 mt-4 ml-8'>Confirm Password</Text>
                            <View className='flex-row mt- ml-8 mr-7 items-center border w-64 px-2 p-1 rounded'
                            style={{width:291, borderColor: '#E0E0E0', borderWidth: 1}}>
                                <TextInput
                                className='flex-1'
                                placeholder='Enter your new password'
                                style={{fontSize: 11}}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                                />
                                <FontAwesome name="eye-slash" size={16} color="#888" />
                            </View>
                    </View> 
                    <Text className='text-xs mt-2 text-gray-500' style={{marginLeft: -25}}>Your password must be at least 8 characters long and</Text> 
                    <Text className='text-xs text-gray-500' style={{marginLeft: 5}}>include at least one uppercase letter, one number(0-10), and one special character (e.g., @, #, $, etc.).</Text>
                    <Pressable
                    onPress={() => router.push("../Reset_SuccessScreen")}
                    className="bg-blue-600 ml-10 mr-10 mt-6 w-30 py-3 rounded-md"
                    android_ripple={{color: '#1d4ed8'}}
                    style={{ width: 285, alignSelf: 'center'}}
                    >
                        <Text className='text-white text-lg text-center'>Reset Password</Text>
                    </Pressable>
                </Glasscard>
            </View>
        </View>
    );
}
export default ChangePassword;