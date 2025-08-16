import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Teacher_admit_report_card = () =>{
    const router = useRouter();
    const [searchText, setSearchText] = useState('');
    const [dropdownVisible, setDropdownVisible] = useState(false);
    
    // Sample student data
    const students = [
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
    ];

    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify-between'>
                    <Pressable onPress={()=>router.replace('/teacher/TeacherDashboard')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>

                    <View className='mr-6'>
                        <Pressable 
                            className='bg-white border border-blue-500 rounded px-2 py-1 flex-row items-center'
                            onPress={() => setDropdownVisible(!dropdownVisible)}
                        >
                            <Text className='text-blue-500'> + Add New</Text>
                            <FontAwesome name="caret-down" size={12} color="#666" style={{marginLeft: 5}} />
                        </Pressable>

                        {/* Dropdown Modal */}
                        <Modal
                            visible={dropdownVisible}
                            transparent
                            animationType="fade"
                            onRequestClose={() => setDropdownVisible(false)}
                        >
                            <Pressable
                                style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.1)' }}
                                onPress={() => setDropdownVisible(false)}
                            >
                                <View style={{ 
                                    position: 'absolute', 
                                    top: 120, 
                                    right: 20, 
                                    backgroundColor: '#fff', 
                                    borderRadius: 8, 
                                    elevation: 5, 
                                    minWidth: 150,
                                    borderWidth: 1,
                                    borderColor: '#e5e7eb'
                                }}>
                                    <Pressable 
                                        className='px-3 py-2 border-b border-gray-200'
                                        onPress={() => {
                                            setDropdownVisible(false);
                                            router.push('/teacher/Teacher_add_admitcard');
                                        }}
                                        android_ripple={{color: '#93C5FD'}}
                                    >
                                        <Text className='text-gray-800'>Admit Card</Text>
                                    </Pressable>
                                    <Pressable 
                                        className='px-3 py-2'
                                        onPress={() => {
                                            setDropdownVisible(false);
                                            router.push('/teacher/Teacher_add_reportcard');
                                        }}
                                        android_ripple={{color: '#93C5FD'}}
                                    >
                                        <Text className='text-gray-800'>Report Card</Text>
                                    </Pressable>
                                </View>
                            </Pressable>
                        </Modal>
                    </View>
                </View>
            </View>

            {/* Title Section */}
            <View className='bg-gray-100 py-4'>
                <Text className='text-xl font-semibold text-center text-black'>Report / Admit Card</Text>
            </View>

            {/* Search Bar */}
            <View className='px-4 py-3'>
                <View className='flex-row items-center bg-white border border-gray-400 rounded-lg px-3'>
                    <FontAwesome name="search" size={16} color="#666" />
                    <TextInput
                        placeholder="Search..."
                        value={searchText}
                        onChangeText={setSearchText}
                        className='flex-1 ml-2 text-base'
                    />
                </View>
            </View>

            {/* Student Count */}
            <View className='px-4 pb-3'>
                <Text className='text-gray-700'>Total Student : {students.length}</Text>
            </View>

            {/* Student Cards List */}
            <ScrollView className='flex-1 px-4'>
                {students.map((student, index) => (
                    <View key={index} className='bg-white border border-gray-200 rounded-lg p-4 mb-3'>
                        <View className='flex-row justify-between items-start mb-2'>
                            <Pressable onPress={()=>router.push('/teacher/Teacher_ra_details')}>
                            <Text className='text-blue-600 font-medium'>Student Name</Text>
                            </Pressable>
                            <Text className='text-gray-700' style={{marginLeft: -65}}>| Class 1</Text>
                            <Text className='text-gray-700'>Course Code</Text>
                        </View>
                        
                        <Text className='text-gray-700'>Admission Number</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

export default Teacher_admit_report_card;