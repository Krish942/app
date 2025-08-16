import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { Feather, FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import Navbar from '../../app/components/NavBar';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { Platform } from 'react-native';

const Teacher_addclass = () => {
    const router = useRouter();
    const [className, setClassName] = useState('');
    const [subject, setSubject] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [teacherName, setTeacherName] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    
    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };


    return(
        <View className='flex-1 bg-gray-100'>
            <Navbar/>
            
            {/* Header */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={()=>router.back()}>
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

            <ScrollView className="flex-1 px-4 pt-6">
                {/* Title */}
                <Text className='text-xl font-semibold text-gray-800 mt-2 mb-6'>Add Class</Text>

                {/* Form Fields */}
                <View className="space-y-4">
                    {/* Class Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Class <Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-2 mb-2 text-gray-800"
                            placeholder="Type here"
                            value={className}
                            onChangeText={setClassName}
                        />
                    </View>

                    {/* Subject Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Subject<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-2 mb-2 text-gray-800"
                            placeholder="Type here"
                            value={subject}
                            onChangeText={setSubject}
                        />
                    </View>

                    {/* Start Time Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Start Time <Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-1 mb-2">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="--:--"
                                value={startTime}
                                onChangeText={setStartTime}
                            />
                            <Feather name="clock" size={16} color="#666" />
                        </View>
                    </View>

                    {/* End Time Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            End Time<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-1 mb-2">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="--:--"
                                value={endTime}
                                onChangeText={setEndTime}
                            />
                            <Feather name="clock" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Teacher Name Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Teacher Name <Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={teacherName}
                            onChangeText={setTeacherName}
                        />
                    </View>
                </View>

                {/* Save Button */}
                <Pressable 
                    className="bg-blue-500 rounded-md py-3 mt-8 mb-6"
                    onPress={() => {
                        // Handle save logic here
                        router.replace('/teacher/Teacher_updateclass');
                    }}
                >
                    <Text className="text-white text-center font-medium text-lg">Save</Text>
                </Pressable>
            </ScrollView>
        </View>
    );
};

export default Teacher_addclass;