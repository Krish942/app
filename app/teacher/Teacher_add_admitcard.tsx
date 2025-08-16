import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../app/components/NavBar';
import { useRouter } from 'expo-router';

const Teacher_add_admitcard = () => {
    const router = useRouter();
    const [examination, setExamination] = useState('');
    const [className, setClassName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [endTime, setEndTime] = useState('');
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

    const removeSubject = (id) => {
        if (subjects.length > 1) {
            setSubjects(subjects.filter(subject => subject.id !== id));
        }
    };

    const updateSubject = (id, field, value) => {
        setSubjects(subjects.map(subject =>
            subject.id === id ? { ...subject, [field]: value } : subject
        ));
    };

    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar />

            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_admit_report_card')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff" />
                    </Pressable>
                </View>
            </View>

            {/* Form Title */}
            <View className='bg-white py-4'>
                <Text className='text-2xl font-bold text-center text-black'>Admit Card</Text>
            </View>

            {/* Form Content */}
            <ScrollView className='flex-1 px-4'>
                {/* General Examination Details */}
                <View className='bg-white rounded-lg p-4 mb-4'>
                    <Text className='text-lg font-semibold mb-4 text-gray-800'>General Examination Details</Text>

                    {/* Examination */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Examination*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={examination}
                            onChangeText={setExamination}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* Class */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Class*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={className}
                            onChangeText={setClassName}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                        />
                    </View>

                    {/* Start Date */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Start Date*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="MM/DD/YYYY"
                                value={startDate}
                                onChangeText={setStartDate}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* End Date */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>End Date*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="MM/DD/YYYY"
                                value={endDate}
                                onChangeText={setEndDate}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Exam Starting Time */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Exam Starting Time*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="--:--"
                                value={startTime}
                                onChangeText={setStartTime}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="clock-o" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Exam Ending Time */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Exam Ending Time*</Text>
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
                </View>

                {/* Add Exam Subject Section */}
                <View className='bg-white rounded-lg p-4 mb-4'>
                    <Text className='text-lg font-semibold mb-4 text-gray-800'>Add Exam Subject</Text>

                    {subjects.map((subject, index) => (
                        <View
                            key={subject.id}
                            className={`mb-4 p-4 rounded-lg ${index === 1 ? 'bg-gray-50' : 'bg-white'} border border-gray-200`}
                        >
                            {index === 1 && (
                                <View className='absolute top-2 right-2'>
                                    <Pressable onPress={() => removeSubject(subject.id)}>
                                        <FontAwesome name="trash" size={16} color="red" />
                                    </Pressable>
                                </View>
                            )}

                            {/* Subject */}
                            <View className='mb-4'>
                                <Text className='text-gray-700 mb-2'>Subject*</Text>
                                <TextInput
                                    placeholder="Type here"
                                    value={subject.subject}
                                    onChangeText={(value) => updateSubject(subject.id, 'subject', value)}
                                    className='border border-gray-300 rounded-lg px-3 py-2 text-base'
                                />
                            </View>

                            {/* Examination Date */}
                            <View className='mb-4'>
                                <Text className='text-gray-700 mb-2'>Examination Date*</Text>
                                <View className='flex-row items-center border border-gray-300 rounded-lg px-3 py-2'>
                                    <TextInput
                                        placeholder="MM/DD/YYYY"
                                        value={subject.examDate}
                                        onChangeText={(value) => updateSubject(subject.id, 'examDate', value)}
                                        className='flex-1 text-base'
                                    />
                                    <FontAwesome name="calendar" size={16} color="#666" />
                                </View>
                            </View>
                        </View>
                    ))}

                    {/* Add Subject Button */}
                    <Pressable onPress={addSubject} className='mb-4'>
                        <Text className='text-blue-500 text-center font-medium'>Add Subject</Text>
                    </Pressable>
                </View>

                {/* Submit Button */}
                <Pressable
                    className='bg-blue-500 rounded-lg py-4 mb-6'
                    onPress={() => setShowModal(true)}
                >
                    <Text className='text-white text-center text-lg font-semibold'>Submit</Text>
                </Pressable>
            </ScrollView>

            {/* Modal */}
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
                                Admit Card Details.
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default Teacher_add_admitcard;
