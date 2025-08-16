import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { FontAwesome5, Feather, FontAwesome } from "@expo/vector-icons";
import Navbar from '../../app/components/NavBar';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

const S_A_details = () => {
    const router = useRouter();
    const [searchText, setSearchText] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const [selectedStudentID, setSelectedStudentID] = useState<string[]>([]);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const students = [
        { id: '316606', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316607', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316608', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316609', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316610', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316611', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
        { id: '316612', name: 'Student Name', gender: 'Male', dob: '14-08-2002', phone: '9999999999', rollNo: '123456789012' },
    ];

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios'); 
        if (selectedDate) setDate(selectedDate);
      };

    interface ToggleCheckBoxProps {
        id: string;
    }

    const toggleCheckBOx = (id: ToggleCheckBoxProps['id']): void => {
        setSelectedStudentID((prevSelected) => {
            if (prevSelected.includes(id)) {
                return prevSelected.filter((StudentId) => StudentId !== id);
            } else {
                return [...prevSelected, id];
            }
        });
    };

    return(
        <View className="flex-1 bg-gray-100">
            <Navbar/>
            {/* backtrack line */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.push('/teacher/TeacherDashboard')}>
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

            <ScrollView className="flex-1 px-4">
                {/* Title */}
                <View className="mt-4">
                    <Text className="text-gray-800 text-lg font-semibold">Student Attendance Details</Text>
                </View>

                {/* Attendance Count */}
                <View className="mt-2">
                    <Text className="text-gray-800 text-xm">Attendance: 123</Text>
                </View>

                {/* Search and Action Bar */}
                <View className="flex-row items-center mt-4 mb-4">
                    <View className="flex-1 bg-white border border-gray-300 rounded-lg flex-row items-center px-3 mr-4"
                    style={{height: 40}}>
                        <Feather name="search" size={16} color="#6B7280" />
                        <TextInput
                            value={searchText}
                            onChangeText={setSearchText}
                            placeholder="Search..."
                            className="flex-1 ml-2 text-gray-700"
                            style={{ fontSize: 16, marginBottom:-2.5 }}
                        />
                    </View>
                    <Pressable onPress={() => setShowConfirmationModal(true)}>
                        <Text className="text-blue-500 underline font-medium">Access Provider</Text>
                    </Pressable>
                </View>

                {/* Student List */}
                <View className="mb-6">
                    {students.map((student, index) => (
                        <View key={index} className="bg-white rounded-lg p-4 mb-3 flex-row items-center">
                            {/* checkbox */}
                            <Pressable onPress={()=> toggleCheckBOx(student.id)}
                            className='w-5 h-5 border border-gray-400 rounded mr-3 items-center justify-center '
                            >
                                {selectedStudentID.includes(student.id) &&
                                    <View className='w-4 h-4 bg-blue-500 rounded items-center justify-center'>
                                        <FontAwesome5 name="check" size={12} color="#ffffff" />
                                    </View>
                                }
                            </Pressable>
                            
                            {/* Student Details */}
                            <View className="flex-1">
                                <View className="flex-row items-center">
                                    <Pressable onPress={() => router.push('/teacher/StudentDetails')}>
                                        <Text className="text-blue-500 underline font-medium">
                                            {student.name}
                                        </Text>
                                    </Pressable>
                                    <Text className="text-gray-800 ml-2">| {student.gender}</Text>
                                </View>
                                <Text className="text-gray-600 text-sm mt-1">
                                    {student.dob} | {student.phone} | {student.rollNo}
                                </Text>
                            </View>
                            
                            {/* Student ID */}
                            <Text className="text-gray-800 font-medium">{student.id}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

            {/* Confirmation Modal */}
            <Modal
                animationType="none"
                transparent
                visible={showConfirmationModal}
                onRequestClose={() => setShowConfirmationModal(false)}
            >
                {/* outer screen pe press karne pe close */}
                <Pressable 
                className="flex-1 items-center justify-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                onPress={()=> setShowConfirmationModal(false)}
                >
                    <View
                    className='bg-white rounded-lg'
                    onStartShouldSetResponder={()=>true}
                    >
                        {/* Close Button */}
                        <Pressable 
                            onPress={() => setShowConfirmationModal(false)}
                            className="absolute top-3 right-3 z-10"
                        >
                            <FontAwesome5 name="times" size={16} color="#6B7280" />
                        </Pressable>
                        <View className='flex-col items-center justify-center m-8'
                        style={{width: 260}}>
                            <Text className='text-gray-600 text-xl font-semibold mb-1'>Confirmation</Text>
                            <Text className='text-gray-800 mb-4'>Do you want to give access to this?</Text>

                            <View className='flex-row items-center ml-2 justify-center'>
                            <Pressable
                                 className='px-4 rounded bg-blue-500'
                                 onPress={()=> {
                                     setShowConfirmationModal(false);
                                     setShowSuccessModal(true);
                                 }}
                            >
                                <Text className='text-white p-2'>Yes</Text>
                            </Pressable>

                                <Pressable
                                className='px-4 border border-blue-500 bg-white rounded mx-3'
                                onPress={()=>setShowConfirmationModal(false)}
                                >
                                    <Text className='text-blue-500 p-2'>No</Text>
                                </Pressable>
                            </View>
                        </View>

                    </View>

                </Pressable>
            </Modal>
            {/* Success Modal */}
            <Modal
                animationType="fade"
                transparent
                visible={showSuccessModal}
                onRequestClose={() => setShowSuccessModal(false)}
            >
                <Pressable 
                className="flex-1 items-center justify-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                onPress={()=> setShowConfirmationModal(false)}
                >
                    <View
                    className='bg-white rounded-lg'
                    onStartShouldSetResponder={()=>true}
                    >
                        {/* Close Button */}
                        <Pressable 
                            onPress={() => setShowSuccessModal(false)}
                            className="absolute top-3 right-3 z-10"
                        >
                            <FontAwesome5 name="times" size={16} color="#6B7280" />
                        </Pressable>
                        <View className='flex-col items-center justify-center m-4'>
                        <View className="w-14 h-14 bg-blue-500 rounded-full items-center justify-center mb-3">
                            <FontAwesome5 name="check" size={24} color="#ffffff" />
                        </View>                        
                        <Text className="text-gray-800 text-center text-lg mt-3">
                            Access Provider Successfully for the
                        </Text>
                        <Text className='text-gray-800 text-center text-lg'> Teachers</Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default S_A_details;