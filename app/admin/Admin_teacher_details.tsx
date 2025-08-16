import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import Navbar from '../../components/Navbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

const Admin_teacher_details = () => {
    const router = useRouter();
    const [isStudentExpanded, setIsStudentExpanded] = useState(true);
    const [isParentsExpanded, setIsParentsExpanded] = useState(false);
    const [isGuardianExpanded, setIsGuardianExpanded] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    const TeacherData = {
        formNumber: '59248',
        admissionNumber: '789456',
        name: 'Kumar',
        class: '8',
        dateOfBirth: '2001-04-10',
        gender: 'Male',
        nationality: 'Indian',
        motherTongue: 'Hindi',
        religion: 'Hindu',
        caste: 'OBC',
        bloodGroup: 'A+',
        aadharNumber: '310051051184',
        phoneNumber: '8002053441',
        address: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    };

    const DetailRow = ({ label, value }: { label: string; value: string }) => (
        <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
            <Text className="text-gray-600 text-sm">{label}</Text>
            <Text className="text-gray-800 font-semibold text-sm">{value}</Text>
        </View>
    );

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <Navbar/>

            {/* backtrack line */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/Admin_teacher_attend')}>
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
                {/* Student Attendance Calendar Button */}
                <View className="mt-4 mb-4">
                    <Pressable className="bg-blue-100 border border-blue-300 rounded-lg py-3 items-center"
                    onPress={()=> router.push('/admin/Admin_teacher_attend_calendar')}>
                        <Text className="text-blue-600 font-semibold">Teacher Attendance Calendar</Text>
                    </Pressable>
                </View>

                {/* Student Details Section */}
                <View className="bg-white rounded-lg mb-4 overflow-hidden">
                    <Pressable 
                        className="bg-blue-100 px-4 py-3 flex-row justify-between items-center"
                        onPress={() => setIsStudentExpanded(!isStudentExpanded)}
                    >
                        <Text className="text-blue-800 font-semibold">Teacher Details</Text>
                        <Feather 
                            name={isStudentExpanded ? "chevron-up" : "chevron-down"} 
                            size={20} 
                            color="#1e40af" 
                        />
                    </Pressable>
                    
                    {isStudentExpanded && (
                        <View className="px-4 py-3">
                            <DetailRow label="Form Number" value={TeacherData.formNumber} />
                            <DetailRow label="Admission Number" value={TeacherData.admissionNumber} />
                            <DetailRow label="Name" value={TeacherData.name} />
                            <DetailRow label="Class" value={TeacherData.class} />
                            <DetailRow label="Date of Birth" value={TeacherData.dateOfBirth} />
                            <DetailRow label="Gender" value={TeacherData.gender} />
                            <DetailRow label="Nationality" value={TeacherData.nationality} />
                            <DetailRow label="Mother Tongue" value={TeacherData.motherTongue} />
                            <DetailRow label="Religion" value={TeacherData.religion} />
                            <DetailRow label="Caste" value={TeacherData.caste} />
                            <DetailRow label="Blood Group" value={TeacherData.bloodGroup} />
                            <DetailRow label="Aadhar Number" value={TeacherData.aadharNumber} />
                            <DetailRow label="Phone Number" value={TeacherData.phoneNumber} />
                            
                            {/* Address Section */}
                            <View className="py-2 border-b border-gray-100">
                                <Text className="text-gray-600 text-sm mb-1">Address</Text>
                                <Text className="text-gray-800 font-semibold text-sm leading-5">
                                    {TeacherData.address}
                                </Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Parents Details Section */}
                <View className="bg-white rounded-lg mb-4 overflow-hidden">
                    <Pressable 
                        className="bg-blue-100 px-4 py-3 flex-row justify-between items-center"
                        onPress={() => setIsParentsExpanded(!isParentsExpanded)}
                    >
                        <Text className="text-blue-800 font-semibold">Parents Details</Text>
                        <Feather 
                            name={isParentsExpanded ? "chevron-up" : "chevron-down"} 
                            size={20} 
                            color="#1e40af" 
                        />
                    </Pressable>
                    
                    {isParentsExpanded && (
                        <View className="px-4 py-3">
                            <DetailRow label="Father's Name" value="John Doe" />
                            <DetailRow label="Mother's Name" value="Jane Doe" />
                            <DetailRow label="Father's Phone" value="9876543210" />
                            <DetailRow label="Mother's Phone" value="9876543211" />
                            <DetailRow label="Father's Occupation" value="Engineer" />
                            <DetailRow label="Mother's Occupation" value="Teacher" />
                        </View>
                    )}
                </View>

                {/* Local Guardian Details Section */}
                <View className="bg-white rounded-lg mb-4 overflow-hidden">
                    <Pressable 
                        className="bg-blue-100 px-4 py-3 flex-row justify-between items-center"
                        onPress={() => setIsGuardianExpanded(!isGuardianExpanded)}
                    >
                        <Text className="text-blue-800 font-semibold">Local Guardian Details</Text>
                        <Feather 
                            name={isGuardianExpanded ? "chevron-up" : "chevron-down"} 
                            size={20} 
                            color="#1e40af" 
                        />
                    </Pressable>
                    
                    {isGuardianExpanded && (
                        <View className="px-4 py-3">
                            <DetailRow label="Guardian Name" value="Guardian Name" />
                            <DetailRow label="Guardian Phone" value="9876543212" />
                            <DetailRow label="Guardian Address" value="Guardian Address" />
                            <DetailRow label="Relationship" value="Uncle" />
                        </View>
                    )}
                </View>
            </ScrollView>
        </View>
    );
};

export default Admin_teacher_details; 