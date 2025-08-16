import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import Navbar from '../../app/components/NavBar';
import { useRouter } from 'expo-router';

const Teacher_updateclass = () => {
    const router = useRouter();
    const [className, setClassName] = useState('1');
    const [subject, setSubject] = useState('Hindi');
    const [startTime, setStartTime] = useState('10.00 AM');
    const [endTime, setEndTime] = useState('10.40 AM');
    const [teacherName, setTeacherName] = useState('Raja');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    
    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>
            
            {/* Header */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={()=>router.replace('/ClassScedule/ClassScedule')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            <ScrollView className="flex-1 px-4 pt-6">
                {/* Title */}
                <Text className='text-xl font-semibold text-gray-800 mb-6 mt-2'>Add Class</Text>

                {/* Form Fields */}
                <View className="space-y-4">
                    {/* Class*/}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Class<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            value={className}
                            onChangeText={setClassName}
                        />
                    </View>

                    {/* Subject */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Subject<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            value={subject}
                            onChangeText={setSubject}
                        />
                    </View>

                    {/* Start Time */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Start Time<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-3">
                            <TextInput
                                className="flex-1 text-gray-800"
                                value={startTime}
                                onChangeText={setStartTime}
                            />
                            <Feather name="chevron-down" size={16} color="#666" />
                        </View>
                    </View>

                    {/* End Time Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            End Time<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4">
                            <TextInput
                                className="flex-1 text-gray-800"
                                style={{marginLeft: -3}}
                                value={endTime}
                                onChangeText={setEndTime}
                            />
                        </View>
                    </View>

                    {/* Teacher Name Field */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Teacher Name<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            value={teacherName}
                            onChangeText={setTeacherName}
                        />
                    </View>
                </View>

                {/* Action Buttons */}
                <View className="mt-8 mb-6 space-y-3">
                    {/* Update Button */}
                    <Pressable 
                        className="bg-blue-500 rounded-md py-2 mb-2"
                        onPress={() => {
                            setShowSuccessModal(true);
                        }}
                    >
                        <Text className="text-white text-center font-medium text-lg">Update</Text>
                    </Pressable>

                    {/* Delete Button */}
                    <Pressable 
                        className="bg-white border border-red-500 rounded-md py-2"
                        onPress={() => {
                            router.replace('/teacher/Teacher_classschedule');
                        }}
                    >
                        <Text className="text-red-500 text-center font-medium text-lg">Cancel</Text>
                    </Pressable>
                </View>
            </ScrollView>

            {/* Success Modal */}
            <Modal
                visible={showSuccessModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowSuccessModal(false)}
            >
                <Pressable 
                    className="flex-1 items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                    onPress={() => setShowSuccessModal(false)}
                >
                    <View
                        className='bg-white rounded-lg'
                        onStartShouldSetResponder={() => true}
                    >
                        {/* Close Button */}
                        <Pressable 
                            onPress={() => setShowSuccessModal(false)}
                            className="absolute top-3 right-3"
                        >
                            <FontAwesome5 name="times" size={16} color="#6B7280" />
                        </Pressable>
                        
                        <View className='flex-col items-center justify-center m-6 p-6'
                        style={{ width:278 }}>
                            {/* Success Icon */}
                            <View className="w-16 h-16 bg-blue-500 rounded-full items-center justify-center mb-4">
                                <FontAwesome5 name="check" size={24} color="#ffffff" />
                            </View>
                            
                            {/* Success Message */}
                            <Text className="text-gray-800 text-center text-lg">
                                Great! Successfully Updated
                            </Text>
                            <Text className="text-gray-800 text-center text-lg">
                                the Schedule 
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default Teacher_updateclass;