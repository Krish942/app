// import React from 'react';
// import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Dimensions, Modal, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import Attendance_calendar from '../components/Attendance_calendar';
// import Birthday_leaveRequest from './Birthday_leaveRequest';
import Navbar from '../components/Navbar';

const Attendance = () => {
  const router = useRouter();
  return (
    <View className='flex-1 bg-gray-100'>
        <Navbar/>
        {/* backtrack line */}
        <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/Home_Screen')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>
            </View>
        </View>
        {/* attendance title row */}
        <View className='flex-row items-center justify-between mx-6 my-4'>
            <Text className='text-lg text-gray-800 font-medium'>Student Attendance</Text>
            <Pressable className='flex-row items-center bg-white border border-gray-300 rounded px-3 py-2'>
                <MaterialIcons name="filter-list" size={18} color="#333" />
                <Text className='ml-2 text-sm font-medium'>Filter</Text>
            </Pressable>
        </View>
        <View className='ml-6 mr-6'>
            <Pressable onPress={()=> router.push('/Birthday_leaveRequest')}>
                <View className='border bg-blue-500 rounded border-gray-400 py-2'>
                    <Text className='text-white text-center'>My Leave Request</Text>
                </View>
            </Pressable>
        </View>
        <Attendance_calendar/>
    </View>
  );
};

export default Attendance; 