import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Student =[
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
    {Student_name: 'Student Name', Student_class: 'ID', Submission_date: 'Submit Date', Submission_time: 'Time'},
];

const StudentAssignmentSubmission = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      
        {/* backtrack line */}
        <View className='bg-blue-500'>
          <View className='flex-row items-center ml-6 py-3 justify start'>
            <Pressable onPress={()=>router.replace('/teacher/Teacher_assignment')}>
              <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
            </Pressable>
          </View>
        </View>
    <ScrollView>
        <View className=' ml-5 mr-5 mt-5'>
          <Text className='mb-3 text-lg font-semibold '> Assignment Submissions </Text>
          <Text className='mt-2'> Assignment Title: English</Text>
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
        <View>
            { Student.map((item,idx) => (
            <View key={idx} className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6">
              <View className="flex-col justify-start">
                {/* Left: Student Name + Class */}
                <View className="flex-row items-center">
                  {/* <FontAwesome5 name="user-graduate" size={24} color="#4A90E2" /> */}
                  <Text className="text-blue-500 underline font-semibold ml-2">{item.Student_name}</Text>
                  <Text className="text-gray-500 ml-1">| {item.Student_class}</Text>
                </View>
                
                {/* Right: Submission Date and Time */}
                <View className="flex-row items-center mt-2">
                  <Text className="text-gray-700 text-sm ml-2">{item.Submission_date}</Text>
                  <Text className='text-gray-800 text-xm m-1'>|</Text>
                  <Text className="text-gray-500">{item.Submission_time}</Text>
                  <View className='flex-row items-center ml-auto'>
                    <Pressable className="bg-blue-500 p-2 mr-1 rounded">
                        <FontAwesome name="pencil" size={12} color="#fff" />
                    </Pressable>
                    <Pressable className="bg-red-500 p-2 rounded">
                        <FontAwesome name="trash" size={12} color="#fff" />
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
            ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default StudentAssignmentSubmission;