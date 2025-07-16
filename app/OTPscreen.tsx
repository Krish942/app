import { View, Text, Image, TextInput, Pressable} from 'react-native'
import React from 'react';
import { useState } from 'react';
import { useRouter } from 'expo-router';
// import { } from 'react-native-paper';

const OTPscreen = () =>{
    // const [OTP, setOTP] =useState([]);
    // const handleVerification = () => {
    //     console.log("")
    // }
    const router = useRouter();
    return (
        <View>
            <Text className='text-2xl text-center mt-10'>Enter Verification Code</Text>
            <Text className='text-sm+1 text-center'>we've sent a code to 9568523450</Text>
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
                {/* <View className="bg-white ml-5 mr-3"
                style={{width:48, height:48, alignSelf: 'center', 
                        borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View>
                <View className="bg-white ml-4"
                style={{width:48, height:48, alignSelf: 'center', borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View>
                <View className="bg-white ml-4"
                style={{width:48, height:48, alignSelf: 'center', borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View>
                <View className="bg-white ml-4"
                style={{width:48, height:48, alignSelf: 'center', borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View>
                <View className="bg-white ml-4"
                style={{width:48, height:48, alignSelf: 'center', borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View>
                <View className="bg-white ml-4"
                style={{width:48, height:48, alignSelf: 'center', borderWidth:1, borderColor: '#E0E0E0'}}>
                    <TextInput maxLength={1} keyboardType='phone-pad'></TextInput>
                </View> */}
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
                className="bg-green-600 m-5 mt-10 w-30 py-3 rounded-md"
                style={{ width: 290, alignSelf: 'center' }}
            >
                <Text className='text-white text-lg text-center'>Continue</Text>
            </Pressable>
            <Text className='text-sm+1 mt-5 text-center'>Didn't recieve the code ? Resent</Text>
        </View>
    );
}
export default OTPscreen;