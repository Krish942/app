import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const   Admin_update_liveclass = () => {
    const router = useRouter();
    const [startTime, setStartTime] = useState('');
    const [showModal , setShowModal] = useState(false);
    const [classTopic, setClassTopic] = useState('');
    const [section, setSection] = useState('');
    const [LiveRoom, setNameLiveRoom] = useState('');
    const [Date, setDate] = useState('');
    const [duration, setDuration] = useState('');
    const [Assign, setAssign] = useState('');
    const [Note, setNote] = useState('');
    const [subjects, setSubjects] = useState([
        { id: 1, subject: '', examDate: '' },
        { id: 2, subject: '', examDate: '' }
    ]);

    const addSubject = () => {
        const newSubject = {
            id: subjects.length + 1,
            subject: '',
            examDate: ''
        };
        setSubjects([...subjects, newSubject]);
    };

    const removeSubject = (id: number) => {
        if (subjects.length > 1) {
            setSubjects(subjects.filter(subject => subject.id !== id));
        }
    };

    const updateSubject = (id: number, field: string, value: string) => {
        setSubjects(subjects.map(subject => 
            subject.id === id ? { ...subject, [field]: value } : subject
        ));
    };

    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/admin/Admin_add_liveclass')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            {/* Form Title */}
            <View className='bg-white py-4'>
                <Text className='text-2xl font-semibold text-center text-black'>Update Live CLass</Text>
            </View>

            {/* Form Content */}
            <ScrollView className='flex-1 px-4 py-4'>
                {/* General Examination Details */}
                <View className='bg-white rounded-lg p-4 mb-4'>
                    <Text className='text-lg font-semibold mb-4 text-gray-800'>General Live CLass Details</Text>
                    
                    {/* Examination */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Live Class Topic*</Text>
                        <TextInput
                            placeholder="Design"
                            value={classTopic}
                            onChangeText={setClassTopic}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* Class */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Section*</Text>
                        <TextInput
                            placeholder="A"
                            value={section}
                            onChangeText={setSection}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>
                    {/* INstructor EMail */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Live Room*</Text>
                        <TextInput
                            placeholder="class"
                            value={LiveRoom}
                            onChangeText={setNameLiveRoom}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* Start Date */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Date*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="09/14/2003"
                                value={Date}
                                onChangeText={setDate}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="calendar" size={16} color="#666" />
                        </View>
                    </View>


                    {/* class Time */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Time*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="10:00 AM"
                                value={startTime}
                                onChangeText={setStartTime}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="clock-o" size={16} color="#666" />
                        </View>
                    </View>

                    {/* class End Time */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Duration*</Text>
                        <TextInput
                            placeholder="2 Hours"
                            value={duration}
                            onChangeText={setDuration}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* Assign to */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Assign To*</Text>
                        <TextInput
                            placeholder="Teacher"
                            value={Assign}
                            onChangeText={setAssign}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* class Days */}
                    <View className='space-y-4'>
                    {/* <View className='mb-4'> */}
                        <Text className='text-gray-700 mb-2 mt-2'>Note to the students*</Text>
                        <TextInput
                            placeholder="Nothing"
                            value={Note}
                            onChangeText={setNote}
                            className='border border-gray-300 rounded-lg px-3 py-3 text-base'
                            multiline
                            style={{ height: 100, textAlignVertical: 'top' }}
                        />
                    {/* </View> */}

                    </View>


                </View>
                {/* Submit Button */}
                <Pressable className='bg-blue-500 rounded-lg py-4 mb-6'
                onPress={()=> setShowModal(true)}>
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
                                Great! successfully updated the
                            </Text>
                            <Text className="text-gray-800 text-center text-lg">
                                Live Class Details.
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

export default Admin_update_liveclass;