// import React from 'react';
// import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Dimensions, Modal, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
// import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import HorizontalScroll from '../../components/HorizontalScroll';
import Attendance_calendar from '../../components/Attendance_calendar';
import Navbar from '../../components/Navbar';

const Attendance = () => {
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const router = useRouter();

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };
  return (
    <View className='flex-1 bg-gray-100'>
        <Navbar/>
        {/* backtrack line */}
        <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/teacher/TeacherDashboard')}>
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
        {/* attendance title row */}
        <View className='flex-row items-center justify-between mx-6 my-4'>
            <Text className='text-lg text-gray-800 font-medium'>Student Attendance</Text>
            <Pressable className='flex-row items-center bg-white border border-gray-300 rounded px-3 py-2'>
                <MaterialIcons name="filter-list" size={18} color="#333" />
                <Text className='ml-2 text-sm font-medium'>Filter</Text>
            </Pressable>
        </View>
        <Attendance_calendar/>
    </View>
  );
};

export default Attendance; 