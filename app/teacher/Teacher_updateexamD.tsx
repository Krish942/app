import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Teacher_upload_pyq = () => {
    const router = useRouter();
    const [assignmentCode, setAssignmentCode] = useState('');
    const [assignmentTitle, setAssignmentTitle] = useState('');
    const [dueDate, setDueDate] = useState('8-08-2025');
    const [startTime, setStartTime] = useState('10.00 AM');
    const [endTime, setEndTime] = useState('12.00 PM');
    const [attachments, setAttachments] = useState('');
    const [submissionMethod, setSubmissionMethod] = useState('1');
    const [marks, setMarks] = useState('100');
    const [additionalInstruction, setAdditionalInstruction] = useState('');
    const [selectedClass, setSelectedClass] = useState('Select');
    const [assignTo, setAssignTo] = useState('Select');
    const [courseDescription, setCourseDescription] = useState('');
    const [fileName, setFileName] = useState('No file chosen');
    const [showSuccessModal, setShowSuccessModal] = useState(false);


    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_exam')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            <ScrollView className="flex-1 px-4 pt-6 mt-2">
                {/* Title */}
                <Text className='text-xl font-semibold text-gray-800 mb-6'>Edit Exam Details</Text>

                {/* Form Fields */}
                <View className="space-y-4">
                    {/* Submission Method */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Class<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Text className="flex-1 text-gray-600">{submissionMethod}</Text>
                            <Feather name="chevron-down" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Assignment Code */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mb-2">
                            Type<Text className="text-red-500">*</Text>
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
                            Exam Title<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={assignmentTitle}
                            onChangeText={setAssignmentTitle}
                        />
                    </View>

                    {/* Date */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Date<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 ">
                            <TextInput
                                className="flex-1 text-gray-800"
                                placeholder="MM/DD/YYYY"
                                value={dueDate}
                                onChangeText={setDueDate}
                            />
                            <Feather name="calendar" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Exam Starting Time */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                        Exam Starting Time<Text className="text-red-500">*</Text>
                        </Text>
                        <View className='flex-row items-center border bg-white border-gray-300 rounded-lg px-3'>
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
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                        Exam Ending Time<Text className="text-red-500">*</Text>
                        </Text>
                        <View className='flex-row items-center border bg-white border-gray-300 rounded-lg px-3'>
                            <TextInput
                                placeholder="--:--"
                                value={endTime}
                                onChangeText={setEndTime}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="clock-o" size={16} color="#666" />
                        </View>
                    </View>

                    {/* Attachments */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Duration<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="2 Hours"
                            value={attachments}
                            onChangeText={setAttachments}
                        />
                    </View>

                    {/* Marks */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                         Total Marks<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={marks}
                            onChangeText={setMarks}
                        />
                    </View>

                    {/* Additional Instruction */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                        Passing Marks<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="40"
                            value={additionalInstruction}
                            onChangeText={setAdditionalInstruction}
                        />
                    </View>

                    {/* Class */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Instruction<Text className="text-red-500">*</Text>
                        </Text>
                        <TextInput
                            className="bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-800"
                            placeholder="Type here"
                            value={additionalInstruction}
                            onChangeText={setAdditionalInstruction}
                        />
                    </View>

                    {/* Upload Assignment */}
                    <View>
                        <Text className="text-sm font-medium text-gray-700 mt-2 mb-2">
                            Upload Question Paper<Text className="text-red-500">*</Text>
                        </Text>
                        <View className="flex-row items-center bg-white border border-gray-300 rounded-md px-4 py-3">
                            <Pressable className="bg-blue-500 rounded px-4 py-2 mr-3">
                                <Text className="text-white font-medium">PDF</Text>
                            </Pressable>
                            <Text className="flex-1 text-gray-600">{fileName}</Text>
                        </View>
                    </View>
                </View>

                {/* Add Assignment Button */}
                <Pressable 
                    className="bg-blue-500 rounded-md py-3 mt-8 mb-6"
                    onPress={() => setShowSuccessModal(true)}
                >
                    <Text className="text-white text-center font-medium text-lg">Update</Text>
                </Pressable>

                {/* cancel Button */}
                <Pressable 
                className="bg-white border border-red-500 rounded-md py-3 mb-6"
                onPress={() => {
                    router.replace('/teacher/Teacher_exam');
                }}
                >
                    <Text className="text-red-500 text-center font-medium text-lg">Cancel</Text>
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
                                Updated the Exam Details
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}
export default Teacher_upload_pyq;