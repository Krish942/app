// import React from 'react';
// import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../components/Navbar';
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

                {/* <Pressable className='bg-white border border-blue-500 rounded '
                style={{right: -240}}
                onPress={()=> router.push('/Add_assignment')}>
                  <Text className='text-gray-800 px-2 py-1'>Add New</Text>
                </Pressable> */}
            </View>
        </View>

        <View className=' ml-5 mr-5 mt-5'>
            <Text className='mb-3 text-xm font-semibold '> Course Details </Text>
            <Text> Total Courses: 10</Text>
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
              {/* <Text className="text-gray-500 ml-1">| {item.assignment_mode}</Text> */}
              <Text className="text-gray-800 text-sm px-2" style={{marginLeft: 130}}>{item.assignment_code}</Text>
            </View>
          </View>
          <View className='flex-row items-center '>
          <Text className="text-gray-800 mt-2 ml-10 mb-1">{item.assignment_description}</Text>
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
    </View>
  );
};

export default Course; 