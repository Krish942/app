import { View, Text, Image, TextInput, Pressable} from 'react-native'
import React from 'react';
import { useState } from 'react';
import { useRouter, Link } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Glasscard from '../components/Glasscard';

// import { } from 'react-native-paper';

const OTPscreen = () =>{
    // const [OTP, setOTP] =useState([]);
    // const handleVerification = () => {
    //     console.log("")
    // }
    const router = useRouter();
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
            <View className="flex-1 px-4 justify-center items-center">
                <Glasscard style={{ width: '100%', maxWidth: 400, minHeight: 500, zIndex: 2, paddingVertical: 30 }}>
                    {/* Back Button */}
                    <Pressable
                        className="absolute top-8 left-8 p-2"
                        style={{marginLeft: -16}}
                        onPress={() => {
                            router.replace('/forgotPassword')
                        }}
                    >
                        <FontAwesome name="chevron-left" size={18} color="#6b7280" />
                    </Pressable>
                    <Text className='text-2xl text-center mt-16 mb-2'>Enter Verification Code</Text>
                    <Text className='text-sm+1 text-center' >
                        we've sent a code to <Text className='text-blue-600'>9568523450</Text> 
                    </Text>
                    {/* OTP ke digits ke liye container */}
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: 40,
                            alignSelf: 'center',
                            width: 290,
                            paddingHorizontal: 0,
                        }}
                    >
                        {[...Array(6)].map((_, idx) => (
                            <View
                                key={idx}
                                style={{
                                    width: 40,
                                    height: 48,
                                    backgroundColor: '#fff',
                                    borderWidth: 1,
                                    borderColor: '#E0E0E0',
                                    borderRadius: 8,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <TextInput
                                    maxLength={1}
                                    keyboardType="number-pad"
                                    style={{
                                        fontSize: 22,
                                        textAlign: 'center',
                                        width: '100%',
                                        height: '100%',
                                    }}
                                />
                            </View>
                        ))}
                    </View>
                    {/* continue button */}
                    <Pressable
                        onPress={() => router.push("/ChangePassword")}
                        className="bg-blue-500 m-5 mt-10 w-30 py-3 rounded-md"
                        android_ripple={{color: '#1d4ed8'}}
                        style={{ width: 290, alignSelf: 'center' }}
                    >
                        <Text className='text-white text-lg text-center'>Continue</Text>
                    </Pressable>
                    <Text className='text-sm+1 mt-5 text-center'>
                        Didn't receive the code ? <Link href="/forgotPassword"> <Text className='text-blue-600 underline'>Resent</Text></Link>
                    </Text>
                </Glasscard>
            </View>
        </View>
    );
}
export default OTPscreen;