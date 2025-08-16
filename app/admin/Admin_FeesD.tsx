import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Image, Dimensions} from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';



const feeRecords = [
    {
      id: 1,
      name: "Abhinav Kumar",
      class: "8th Class",
      rollNo: "316506",
      gender: "Male",
      dob: "14-08-2002",
      phone: "9999999999",
      totalFee: 6000,
      dueAmount: 4200,
      paidAmount: 4200,
    },
    {
      id: 2,
      name: "Abhinav Kumar",
      class: "8th Class",
      rollNo: "316506",
      gender: "Male",
      dob: "14-08-2002",
      phone: "9999999999",
      totalFee: 6000,
      dueAmount: 4200,
      paidAmount: 4200,
    },
    {
      id: 3,
      name: "Abhinav Kumar",
      class: "8th Class",
      rollNo: "316506",
      gender: "Male",
      dob: "14-08-2002",
      phone: "9999999999",
      totalFee: 6000,
      dueAmount: 4200,
      paidAmount: 4200,
    },
  ];
const Admin_Fees = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>

            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/Admin_Fees')}>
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
                        <Text className='ml-2 text-sm font-medium'>Filter</Text>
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
                <ScrollView className="flex-1 bg-gray-50">
                {feeRecords.map((record) => (
                <View key={record.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-4">
                    <View className="flex-row">
                    <View className="bg-blue-500 w-12 justify-center items-center">
                        <Text className="text-white font-bold text-lg">0{record.id}</Text>
                    </View>

                    {/* Main content */}
                    <View className="flex-1 p-4">
                        {/* Student info header */}
                        <View className="flex-row justify-between items-start mb-2">
                        <View className="flex-row items-center">
                            <Text className="font-semibold text-gray-900 text-base">{record.name}</Text>
                            <Text className="text-gray-500"> | </Text>
                            <Text className="text-gray-500">{record.class}</Text>
                        </View>
                        <Text className="text-gray-500 text-sm">{record.rollNo}</Text>
                        </View>

                        {/* Personal details */}
                        <Text className="text-sm text-gray-500 mb-3">
                        {record.gender} | {record.dob} | {record.phone}
                        </Text>

                        {/* Fee details */}
                        <View className="flex-row justify-between items-center mb-2">
                        <Text className="text-sm text-gray-700">Total Fee - {record.totalFee}</Text>
                        <Pressable className="ml-auto"
                        onPress={()=>router.replace('/admin/Admin_add_fee')}
                        >
                            <Text className="text-blue-500 text-sm">Add Fees</Text>
                        </Pressable>
                        <Text className='p-1'>/</Text>
                        <Pressable className="mr-2">
                            <Text className='text-green-400 text-sm'>Edit Fees</Text>
                        </Pressable>
                        </View>

                        {/* Payment details */}
                        <Text className="text-sm text-center border border-gray-300 rounded py-1 text-gray-700 mb-3">
                         Total Due Amount - {record.dueAmount} | Paid Amount - {record.paidAmount}
                        </Text>

                        {/* View Fee Slip button */}
                        <Pressable className="w-full py-2 border border-blue-500 rounded items-center"
                        onPress={() => router.replace('/admin/Admin_Viewslip')}>
                        <Text className="text-blue-500 text-sm">View Fee Slip</Text>
                        </Pressable>
                    </View>
                    </View>
                </View>
                ))}
            {/* </View> */}
            </ScrollView>
            </View>
        </View>

)
}
export default Admin_Fees;
