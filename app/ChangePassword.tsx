import { View, Text, Image, TextInput, Pressable} from 'react-native';
import React from 'react';
import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { router, useRouter } from 'expo-router';

const ChangePassword = () => {

    const [newPassword , setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    return (
        <View>
            <Text className='text-center text-2xl mt-10'>Set New Password</Text>
            <Text className='text-center text-gray-500 text-sm mt-2'>Create a new password to securely update your</Text>
            <Text className='text-center text-gray-500 text-sm'> account and regain cases. </Text> 

            {/* password form ke liye */}
           <View className='flex-col'>
                <Text className='text-xl mb-1 mt-10 ml-4'>New Password</Text>
                    <View className='flex-row mt-2 ml-4 items-center border w-64 p-1 rounded'
                    style={{width:320, borderColor: '#E0E0E0', borderWidth: 1}}>
                        <TextInput
                        className='flex-1'
                        placeholder='Enter your new password'
                        value={newPassword}
                        onChangeText={setNewPassword}
                        style={{fontSize: 11}}
                        />
                        <FontAwesome name="eye" size={20} color="#888" />
                    </View>

                <Text className='text-xl mb-1 mt-5 ml-4'>Confirm Password</Text>
                    <View className='flex-row mt-2 ml-4 items-center border w-64 p-1 rounded'
                    style={{width:320, borderColor: '#E0E0E0', borderWidth: 1}}>
                        <TextInput
                        className='flex-1'
                        placeholder='Enter your new password'
                        style={{fontSize: 11}}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry
                        />
                        <FontAwesome name="eye-slash" size={20} color="#888" />
                    </View>
            </View> 

                <Text className='text-xs mt-4 ml-5 mr-4 text-gray-400'>Your password must be at least 8 characters long and include at least one uppercase letter, one number, and one special character (e.g., @, #, $, etc.).</Text>
                {/* <Text className='text-xs ml-1 text-gray-400'>uppercase letter, one number, and one special character (e.g., @, #, $, etc.).</Text> */}

            <Pressable
            onPress={() => router.push("/Reset_SuccessScreen")}
            className="bg-green-600 m-5 mt-10 w-30 py-3 rounded-md"
            style={{ width: 315, alignSelf: 'center'}}
            >
                <Text className='text-white text-lg text-center'>Reset Password</Text>
            </Pressable>

        </View>
    );
}
export default ChangePassword;