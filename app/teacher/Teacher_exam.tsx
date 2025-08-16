import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';


const Homework =[
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
    {assignment_name: 'Exam Title', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: '10.00 AM - 11.00 AM', a_due_date: 'Exam Date', a_date_time: '89/100', a_created_By: 'Created By'},
  ];

const Teacher_exam = () => {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    return (    
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            {/* backtrack line */}
            <View className='bg-blue-500'>
                    <View className='flex-row items-center ml-6 py-3 justify start'>
                        <Pressable onPress={()=>router.replace('/teacher/TeacherDashboard')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                        </Pressable>

                        <Pressable className='bg-white border border-blue-500 rounded '
                        style={{right: -147}}
                        onPress={()=> router.push('/teacher/Teacher_upload_pyq')}>
                        <Text className='text-gray-800 px-2 py-1'>Upload Question Paper</Text>
                        </Pressable>
                    </View>
                </View>
            <ScrollView>
                <View className=' ml-5 mr-5 mt-5'>
                    <Text className='mb-3 text-xm font-semibold '> Exam </Text>
                    <Text> Total Exams: 1</Text>
                </View>

                <View className='flex-row items-end'>
                <View className="flex-row items-center bg-white border border-gray-300 rounded-lg  ml-6 mr-6 px-3 mt-4 mb-2"
                style={{ width: 220 ,height: 40}}>
                <Feather name="search" size={18} color="#888" />
                <TextInput
                    className="flex-1 ml-2 text-base"
                    placeholder="Search..."
                    placeholderTextColor="#aaa"
                    value={search}
                    onChangeText={setSearch}
                />
                {search.length > 0 && (
                    <Pressable onPress={() => setSearch('')}>
                    <Feather name="x-circle" size={18} color="#aaa" />
                    </Pressable>
                )}

                </View>
                <Pressable className='flex-row items-center bg-white border border-gray-300 rounded px-4 py-2'
                style={{top:-8, left:-5, height:38}}>
                        <MaterialIcons name="filter-list" size={18} color="#333" />
                        <Text className='ml-2 text-sm font-medium'>Filter</Text>
                </Pressable>
                </View>
            
                { Homework.map((item, idx) => (
                <View
                key={idx}
                className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
                >
                <View className="flex-row items-center justify-between">
                    {/* Left: PDF Icon + Title */}
                    <View className="flex-row items-center">
            
                    <Text className="text-blue-500 font-semibold ml-2">{item.assignment_name}</Text>
                    <Text className="text-gray-500 ml-1">| {item.assignment_mode}</Text>
                    </View>
                </View>
                <View className='flex-row items-center '>
                <Text className="text-gray-800 mt-2 ml-2 mb-1">{item.assignment_description}</Text>
                <View className="flex-row items-center" style={{marginLeft: 100}}>
                    <Pressable className="bg-blue-500 p-2 mr-1 rounded"
                    onPress={()=> router.replace('/teacher/Teacher_updateexamD')}>
                        <FontAwesome name="pencil" size={12} color="#fff" />
                    </Pressable>
                    <Pressable className="bg-red-500 p-2 rounded"
                    onPress={()=> setShowSuccessModal(true)}>
                        <FontAwesome name="trash" size={12} color="#fff" />
                    </Pressable>
                    </View>
                </View>
                <View className="flex-row justify-between items-center border border-gray-400 rounded px-1 py-1 pt-1 mt-2">
                    <Text className="text-gray-800 text-sm"> {item.a_due_date}</Text>
                    <Text className="text-gray-800 text-xm">|</Text>
                    <Text className="text-gray-800 text-sm">{item.a_date_time}</Text>
                    <Text className="text-gray-800 text-xm">|</Text>
                    <Text className="text-gray-800 text-sm">{item.a_created_By} </Text>
                </View>
                </View>
                
            ))}

            </ScrollView>

            {/* Confirmation Modal */}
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
        className="bg-white rounded-lg"
        style={{ width: 320, paddingVertical: 32, paddingHorizontal: 20, alignItems: 'center' }}
        onStartShouldSetResponder={() => true}
        >
        {/* Trash Icon */}
        <View className="mb-5" style={{ alignItems: 'center' }}>
            <View
            className="items-center justify-center"
            style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: '#ef4444', // red-500
                alignItems: 'center',
                justifyContent: 'center',
            }}
            >
            <FontAwesome5 name="trash-alt" size={24} color="#fff" />
            </View>
        </View>
        {/* Confirmation Message */}
        <Text
            className="text-center mb-8"
            style={{ color: '#1F2937', fontSize: 17, fontWeight: '500' }}
        >
            Are you sure you want to delete the student details?
        </Text>
        {/* Buttons */}
        <View
            style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 12,
            }}
        >
            <Pressable
            onPress={() => setShowSuccessModal(false)}
            style={{
                flex: 1,
                borderWidth: 1,
                borderColor: '#ef4444',
                borderRadius: 6,
                paddingVertical: 12,
                marginRight: 8,
                alignItems: 'center',
            }}
            >
            <Text style={{ color: '#ef4444', fontSize: 16, fontWeight: '500' }}>Cancel</Text>
            </Pressable>
            <Pressable
            //   onPress={handleConfirm} // <-- replace with confirm delete logic
            style={{
                flex: 1,
                backgroundColor: '#ef4444',
                borderRadius: 6,
                paddingVertical: 12,
                alignItems: 'center',
            }}
            >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '500' }}>Confirm</Text>
            </Pressable>
                </View>
                {/* Close Button (optional, top right) */}
                <Pressable
                    onPress={() => setShowSuccessModal(false)}
                    style={{ position: 'absolute', top: 16, right: 16 }}
                >
                    <FontAwesome5 name="times" size={20} color="#6B7280" />
                </Pressable>
                </View>
            </Pressable>
            </Modal>

        </View>
    )
}

export default Teacher_exam;