import React from 'react';
import { View, Text, Image, Pressable} from 'react-native';
import { TextInput } from 'react-native-paper';
import { useState } from 'react';
import { Link, useRouter } from 'expo-router';
const ForgotPassword = () => {
     
    const [ number, setNumber ] = useState("");
    const router = useRouter();
    // const handleSubmit = () => {
    //     console.log("Mobile Number: ", number);
    // }
    return (
        <View>
            <Text className="text-3xl text-center mt-7 mb-3">Forgot Password ?</Text>
            <Text className='text-sm text-center text-gray-500 text'>Enter your mobile number we'll send you a code</Text>
            <Text className='text-sm text-center text-gray-500'>to reset your password</Text>
            {/* image container */}
            <View className="items-center justify content mt-10 mb-4">
                <Image
                source={require("../assets/images/Forgot_password_image.png")}
                className="w-4/5 h-48"
                resizeMode="contain"
                style={{
                maxWidth: 350,
                maxHeight: 200,
                aspectRatio: 16/9,
                }}
                fadeDuration={0}
                />
            </View>

            <Text className="flex-col text-xl ml-5 mt-5 mb-3">Registered Mobile Number</Text>
            {/* baki form content ke liye */}
                <TextInput
                className='items-center bg-white text-gray-400 p-1 rounded'
                mode="outlined"
                outlineColor ='#E0E0E0'
                activeOutlineColor='#4CAF50'
                style={{width: 320, alignSelf: 'center',height: 50, fontSize: 13}}
                placeholder='Enter your Number'
                placeholderTextColor="#BDBDBD"
                onChangeText={setNumber}
                value={number}
                keyboardType='phone-pad'
                />
            
        
            <Pressable
            onPress={() => router.push('/OTPscreen')} 
            className="bg-green-600 m-5 mt-10 w-30 py-3 rounded-md"
            style={{ width: 315, alignSelf: 'center'}}
            >
                <Text className="text-white text-lg text-center">Send OTP</Text>
            </Pressable>
            

            <Text className='text-center'>
                Back to <Link href="/Login"><Text className="text-blue-600">Login</Text></Link>
            </Text>
        </View>
    );
}
export default ForgotPassword;
