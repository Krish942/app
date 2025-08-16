import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const course =[
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
  {assignment_name: 'Course Name',   assignment_code: 'Code', assignment_description: 'Instructor Name', a_due_date: 'Start Date', a_date_time: 'End Date', a_created_By: 'Class Time', C_class_day: 'Class Day'},
];


const Course = () => {
  const [search, setSearch] = useState('');
//   const [showSuccessModal, setShowDeleteModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const router =useRouter()
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      <ScrollView>
       {/* backtrack line */}
       <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/teacher/TeacherDashboard')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>

                <Pressable className='bg-white border border-blue-500 rounded '
                style={{right: -220}}
                onPress={()=> router.push('/teacher/Teacher_add_course')}>
                  <Text className='text-gray-800 px-2 py-1'>Add Course</Text>
                </Pressable>
            </View>
        </View>

        <View className=' ml-5 mr-5 mt-5'>
            <Text className='mb-3 text-xm font-semibold '> Course Details </Text>
            <View className='flex-row items-end'>
            <Text> Total Courses: 10</Text>
            <Text className='text-blue-500 underline ml-auto' style={{marginRight:8}}>Import</Text>
            </View>
        </View>

        <View className="flex-row items-center bg-white border border-gray-300 rounded-lg  ml-6 mr-6 px-3 mt-4 mb-2">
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
     
        { course.map((item, idx) => (
        <View
          key={idx}
          className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
        >
          <View className="flex-row items-center justify-between">
            {/* Left: PDF Icon + Title */}
            <View className="flex-row items-center ">
              <MaterialIcons name="smart-display" size={28} color="grey" />
              <Text className="text-gray-800 font-semibold ml-2 underline">{item.assignment_name}</Text>
              <Text className="text-gray-800 text-sm px-2" style={{marginLeft: 130}}>{item.assignment_code}</Text>
            </View>
          </View>
          <View className='flex-row items-center '>
            <Text className="text-gray-800 mt-2 ml-10 mb-1">{item.assignment_description}</Text>
            <View className="flex-row items-center ml-auto">
            <Pressable className="bg-blue-500 p-2 mr-1 rounded"
                onPress={()=> router.replace('/teacher/Teacher_updateexamD')}>
                <FontAwesome name="pencil" size={12} color="#fff" />
            </Pressable>
            <Pressable className="bg-red-500 p-2 rounded"
                onPress={()=> setShowDeleteModal(true)}>
                <FontAwesome name="trash" size={12} color="#fff" />
            </Pressable>
            </View>
          </View>
          <View className="flex-row justify-between items-center border border-gray-400 rounded px-1 py-2 pt-2 mt-2">
            <Text className="text-gray-800 text-sm"> {item.a_due_date}</Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className="text-gray-800 text-sm">{item.a_date_time}</Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className="text-gray-800 text-sm">{item.a_created_By} </Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className='text-gray-800 text-sm'>{item.C_class_day} </Text>
          </View>
        </View>
        
      ))}

      </ScrollView>

      <Modal
          visible={showDeleteModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowDeleteModal(false)}
          >
          <Pressable
              className="flex-1 items-center justify-center"
              style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
              onPress={() => setShowDeleteModal(false)}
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
                  onPress={() => setShowDeleteModal(false)}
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
                          onPress={() => setShowDeleteModal(false)}
                          style={{ position: 'absolute', top: 16, right: 16 }}
                      >
                          <FontAwesome5 name="times" size={20} color="#6B7280" />
                      </Pressable>
                      </View>
                  </Pressable>
                  </Modal>
      
    </View>
  );
};

export default Course; 