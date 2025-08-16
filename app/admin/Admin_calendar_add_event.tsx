import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import Navbar from '../../components/Navbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

const Admin_calendar_add_event = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const [showModal, setShowModal] = useState(false);
    const [Description, setDescription] = useState("");
    const [duration, setDuration] = useState("");
    const [eventType, setEventType] = useState("")
    const [eventTitle, setEventTitle] = useState("");
    const [startTime, setstartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <Navbar/>

            {/* backtrack line */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/AdminDashboard')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                    <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center mr-2 bottom-1 flex-row"
                    style={{marginLeft: 218}}>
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

            <View className='bg-white py-4'>
                            <Text className='text-2xl font-semibold text-center text-black'>Add Events</Text>
                        </View>
            
                        {/* Form Content */}
                        <ScrollView className='flex-1 px-4 py-4'>
                            {/* General Examination Details */}
                            <View className='bg-white rounded-lg p-4 mb-4'>
                                <Text className='text-lg font-semibold mb-4 text-gray-800'>General Event Details</Text>
                                
                                {/* Examination */}
                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>Type*</Text>
                                    <TextInput
                                        placeholder="Type here"
                                        value={eventType}
                                        onChangeText={setEventType}
                                        className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                                    />
                                </View>
            
                                {/* Class */}
                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>Title*</Text>
                                    <TextInput
                                        placeholder="Type here"
                                        value={eventTitle}
                                        onChangeText={setEventTitle}
                                        className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                                    />
                                </View>

            
                                {/* Start Date */}
                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>Date*</Text>
                                    <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                                        <TextInput
                                            placeholder="MM/DD/YYYY"
                                            value={date.toLocaleDateString()}
                                            onChangeText={text => setDate(new Date(text))}
                                            className='flex-1 text-base'
                                        />
                                        <FontAwesome name="calendar" size={16} color="#666" />
                                    </View>
                                </View>

                                {/* class Time */}
                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>Start Time*</Text>
                                    <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                                        <TextInput
                                            placeholder="--:--"
                                            value={startTime}
                                            onChangeText={setstartTime}
                                            className='flex-1 text-base'
                                        />
                                        <FontAwesome name="clock-o" size={16} color="#666" />
                                    </View>
                                </View>

                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>End Time*</Text>
                                    <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                                        <TextInput
                                            placeholder="--:--"
                                            value={endTime}
                                            onChangeText={setEndTime}
                                            className='flex-1 text-base'
                                        />
                                        <FontAwesome name="clock-o" size={16} color="#666" />
                                    </View>
                                </View>
            
                                {/* class End Time */}
                                <View className='mb-4'>
                                    <Text className='text-gray-700 mb-2'>Duration*</Text>
                                    <TextInput
                                        placeholder="Type here"
                                        value={duration}
                                        onChangeText={setDuration}
                                        className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                                    />
                                </View>
            
                                {/* class Days */}
                                <View className='space-y-4'>
                                    <Text className='text-gray-700 mb-2 mt-2'>Description*</Text>
                                    <TextInput
                                        placeholder="Type here"
                                        value={Description}
                                        onChangeText={setDescription}
                                        className='border border-gray-300 rounded-lg px-3 py-3 text-base'
                                        multiline
                                        // style={{ height: 100, textAlignVertical: 'top' }}
                                    />
                                </View>
            
            
                            </View>
                            {/* Submit Button */}
                            <Pressable className='bg-blue-500 rounded-lg py-4 mb-6'
                            onPress={()=> setShowModal(true)}
                            style={{width:305, alignSelf:'center'}}>
                                <Text className='text-white text-center text-lg font-semibold'>Save & Continue</Text>
                            </Pressable>
                        </ScrollView>
                        <Modal
                            visible={showModal}
                            transparent={true}
                            animationType="fade"
                            onRequestClose={() => setShowModal(false)}
                        >
                            <Pressable 
                                className="flex-1 items-center justify-center"
                                style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                                onPress={() => setShowModal(false)}
                            >
                                <View
                                    className='bg-white rounded-lg'
                                    onStartShouldSetResponder={() => true}
                                >
                                    {/* Close Button */}
                                    <Pressable 
                                        onPress={() => setShowModal(false)}
                                        className="absolute top-3 right-3"
                                    >
                                        <FontAwesome5 name="times" size={16} color="#6B7280" />
                                    </Pressable>
                                    <View className='flex-col items-center justify-center m-6 p-6' style={{ width: 280 }}>
                                        {/* Success Icon */}
                                        <View className="w-14 h-14 bg-blue-500 rounded-full items-center justify-center mb-4">
                                            <FontAwesome5 name="check" size={24} color="#ffffff" />
                                        </View>
                                        {/* Success Message */}
                                        <Text className="text-gray-800 text-center text-lg">
                                            Great! successfully added the
                                        </Text>
                                        <Text className="text-gray-800 text-center text-lg">
                                            Your Event.
                                        </Text>
                                    </View>
                                </View>
                            </Pressable>
                        </Modal>
        </View>
    );
}
export default Admin_calendar_add_event;
