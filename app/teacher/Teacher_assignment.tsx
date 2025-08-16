import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Assignment =[
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
  {assignment_name: 'Assignment 1', assignment_mode: 'Subject', assignment_code: 'Code', assignment_description: 'Description', a_due_date: 'Create Date', a_date_time: 'Submission Date', a_created_By: 'Teacher Name'},
]


const Assignments = () => {
  const [search, setSearch] = useState('');
  const router =useRouter()
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      <ScrollView>
       {/* backtrack line */}
       <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/Home_Screen')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>

                <Pressable className='bg-white border border-blue-500 rounded '
                style={{right: -240}}
                onPress={()=> router.push('/teacher/Teacher_add_assignment')}>
                  <Text className='text-gray-800 px-2 py-1'>Add New</Text>
                </Pressable>
            </View>
        </View>

        <View className=' ml-5 mr-5 mt-5'>
            <Text className='mb-3 text-xm font-semibold '> Student Assignment </Text>
            <Text> Total Students: 1</Text>
        </View>

        <View className="flex-row items-center bg-white border border-gray-300 rounded-lg  ml-6 mr-6 px-3 mt-4 mb-2">
        <Feather name="search" size={18} color="#888" />
        <TextInput
          className="flex-1 ml-2 text-base"
          placeholder="Search class, subject, teacher..."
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
     
        { Assignment.map((item, idx) => (
        <View
          key={idx}
          className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
        >
          <View className="flex-row items-center justify-between">
            {/* Left: PDF Icon + Title */}
            <View className="flex-row items-center">
              <MaterialIcons name="picture-as-pdf" size={28} color="red" />
              <Pressable onPress={()=> router.push('/teacher/Student_assignment_submission')} >
              <Text className="text-blue-500 font-semibold ml-2 underline">{item.assignment_name}</Text>
              </Pressable>
              <Text className="text-gray-500 ml-1">| {item.assignment_mode}</Text>
              <Text className="text-gray-700 text-sm ml-24 px-2">{item.assignment_code}</Text>
            </View>
          </View>
          <View className='flex-row items-center '>
          <Text className="text-gray-800 mt-2 ml-10 mb-1">{item.assignment_description}</Text>
          <View className="flex-row items-center ml-36">
              
              <Pressable className="bg-blue-500 p-2 mr-1 rounded">
                <FontAwesome name="pencil" size={14} color="#fff" />
              </Pressable>
              <Pressable className="bg-red-500 p-2 rounded">
                <FontAwesome name="trash" size={14} color="#fff" />
              </Pressable>
            </View>
          </View>
          <View className="flex-row justify-between items-center border border-gray-400 rounded px-1 py-2 pt-2 mt-2">
            <Text className="text-gray-800 text-sm"> {item.a_due_date}</Text>
            <Text className="text-gray-800 text-sm">|  {item.a_date_time}</Text>
            <Text className="text-gray-800 text-sm">|  {item.a_created_By} </Text>
          </View>
        </View>
        
      ))}

      </ScrollView>
    </View>
  );
};

export default Assignments; 