import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Image, Dimensions} from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';
   
const Admin_Fees = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());

    const onChange = (event: any, selectedDate?: Date | undefined) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
    }
    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>

            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/AdminDashboard')}>
                    <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                    <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center mr-2 bottom-1 flex-row"
                    style={{marginLeft:218}}>
                                <Pressable onPress={() => setShowPicker(true)}>
                                    <FontAwesome name="calendar-o" size={16} color="#ffffff"/>
                                </Pressable>
                                {showPicker && (
                                    <DateTimePicker
                                        value={date}
                                        mode="date"
                                        display="default"
                                        onChange={onChange}
                                    />
                                )}
                                <Text className="ml-1 text-sm text-white ">Fri, July 12</Text>
                    </View>
                </View>
            </View>

            {/* Student List Interface below navigation */}
            <View className='flex-1 px-4 pt-4'>
                {/* Stats Header */}
                <View className='flex-col justify-between gap-2 mb-4'>
                    <Text className='text-gray-700 text-base'>Total Student: <Text className='font-semibold'>23467</Text></Text>
                    <Text className='text-blue-500 text-base font-semibold'>Collect Amount: 1,00,000</Text>
                </View>

                {/* Search and Filter */}
                <View className='flex-row items-center mb-4 gap-3'>
                    <View className='flex-1 bg-white rounded-lg px-3 py-2 flex-row items-center border border-gray-200'>
                        <FontAwesome name="search" size={16} color="#9CA3AF" />
                        <Text className='ml-2 text-gray-400 flex-1'>Search...</Text>
                    </View>
                    <Pressable className='bg-white rounded-lg px-4 py-2 flex-row items-center border border-gray-200'>
                        <FontAwesome name="filter" size={16} color="#6B7280" />
                        <Text className='ml-2 text-gray-600'>Filter</Text>
                    </Pressable>
                </View>

                {/* Message Options */}
                <View className='flex-row items-center mb-4 gap-2'>
                    <Text className='text-gray-700 mr-2'>Message</Text>
                    <View className='flex-row gap-2'>
                        <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                            <FontAwesome name="whatsapp" size={16} color="#25D366" />
                        </Pressable>
                        <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                            <FontAwesome name="comment" size={14} color="#1877F2" />
                        </Pressable>
                        <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                            <FontAwesome name="envelope" size={14} color="#EA4335" />
                        </Pressable>
                    </View>
                </View>

                {/* Student List */}
                <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
                    {[1, 2, 3, 4, 5].map((item, index) => (
                        <View key={index} className='bg-white rounded-lg mb-3 overflow-hidden border border-gray-200'>
                            <View className='flex-row'>
                                {/* <View className='w-1 bg-blue-500' /> */}
                                <View className="bg-blue-500 w-12 justify-center items-center">
                                    <Text className="text-white font-bold text-lg">
                                        {item < 10 ? `0${item}` : item}
                                    </Text>
                                </View>
                                <View className='flex-1 p-4'>
                                    <View className='flex-row items-center justify-between mb-2'>
                                        <View className='flex-row items-center'>
                                            {/* <Text className='text-blue-500 font-bold text-lg mr-4'>
                                                {String(index + 1).padStart(2, '0')}
                                            </Text> */}
                                            <View>
                                                < Pressable onPress={() => router.replace('/admin/Admin_FeesD')}>
                                                    <Text className='text-blue-500 font-semibold text-base underline'>
                                                        Abhinav Kumar
                                                    </Text>
                                                </Pressable>
                                                <Text className='text-gray-600 text-sm'>8th Class</Text>
                                            </View>
                                        </View>
                                        <Text className='text-gray-700 font-semibold'>316608</Text>
                                    </View>
                                    <Text className='text-gray-500 text-sm mb-2'>
                                        Male | 14-08-2002 | 9999999999
                                    </Text>
                                    <Pressable>
                                        <Text className='text-blue-500 text-sm underline'>Due Amount</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </View>
        </View>
    )
};

export default Admin_Fees;