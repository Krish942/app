import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Teacher_add_homework = () => {
    const router = useRouter();
    const [assignmentCode, setAssignmentCode] = useState('');
    const [assignmentTitle, setAssignmentTitle] = useState('');
    const [StartDate, setStartDate] = useState('');
    const [attachments, setAttachments] = useState('');
    const [submissionMethod, setSubmissionMethod] = useState('Select');
    const [marks, setMarks] = useState('');
    const [EndDate, setEndDate] = useState('');
    const [selectedClass, setSelectedClass] = useState('Select');
    const [assignTo, setAssignTo] = useState('Select');
    const [courseDescription, setCourseDescription] = useState('');
    const [fileName, setFileName] = useState('No file chosen');
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>
            
            {/* Header */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_homework')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            <ScrollView className="flex-1 px-4 pt-6 mt-2">
                {/* Title */}
                <Text className='text-xl font-semibold text-gray-800 mb-6'>Add Homework</Text>

                {/* Form Fields */}
                <View className="space-y-4">
                    {/* Assignment Code */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Class<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={assignmentCode}
                            onChangeText={setAssignmentCode}
                        />
                    </View>

                    {/* Assignment Title */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Subject<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={assignmentTitle}
                            onChangeText={setAssignmentTitle}
                        />
                    </View>

                    {/* Due Date */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Chapter<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="MM/DD/YYYY"
                                value={StartDate}
                                onChangeText={setStartDate}
                            />
                            <Feather name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Attachments */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Home Work<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={attachments}
                            onChangeText={setAttachments}
                        />
                    </View>

                    {/* Submission Method */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Submission Method<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Text className="flex-1 text-gray-600">{submissionMethod}</Text>
                            <Feather name="chevron-down" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Marks */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Start Date<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="MM/DD/YYYY"
                                value={StartDate}
                                onChangeText={setStartDate}
                            />
                            <Feather name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Additional Instruction */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            End Date<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="MM/DD/YYYY"
                                value={EndDate}
                                onChangeText={setEndDate}
                            />
                            <Feather name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Class */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Assign to<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Text className="flex-1 text-gray-600">{selectedClass}</Text>
                            <Feather name="chevron-down" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Assign To */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Attachments<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Text className="flex-1 text-gray-600">{assignTo}</Text>
                            <Feather name="chevron-down" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Course Description */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Description<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type"
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                            value={courseDescription}
                            onChangeText={setCourseDescription}
                        />
                    </View>

                    {/* Upload Assignment */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Upload Homework<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Pressable className="bg-blue-500 rounded px-4 py-2 mr-3">
                                <Text className="text-white font-medium">Choose File</Text>
                            </Pressable>
                            <Text className="flex-1 text-gray-600">{fileName}</Text>
                        </View>
                    </View>
                </View>

                {/* Add Assignment Button */}
                <Pressable 
                    className="bg-blue-500 rounded-md py-4 mt-8 mb-6"
                    onPress={() => setShowSuccessModal(true)}
                >
                    <Text className="text-white text-center font-medium text-lg">Add Homework</Text>
                </Pressable>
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
                        <View className='flex-col items-center justify-center m-6 p-6' style={{ width: 280 }}>
                            {/* Success Icon */}
                            <View className="w-14 h-14 bg-blue-500 rounded-full items-center justify-center mb-4">
                                <FontAwesome5 name="check" size={24} color="#ffffff" />
                            </View>
                            {/* Success Message */}
                            <Text className="text-gray-800 text-center text-lg">
                                Great! successfully you have
                            </Text>
                            <Text className="text-gray-800 text-center text-lg">
                                added the Homework
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default Teacher_add_homework;