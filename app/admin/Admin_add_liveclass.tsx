import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable,} from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Admin_add_liveclass = () => {
    const router = useRouter();
    
        const courseData = [
            { label: "Course Name", value: "59248" },
            { label: "Course Code", value: "789456" },
            { label: "Course Description", value: "Abhinav Kumar" },
            { label: "Instruction Name", value: "8" },
            { label: "Instruction Email", value: "Male" },
            { label: "Start Date", value: "Indian" },
            { label: "End Date", value: "Hindi" },
            { label: "Class Time", value: "29-05-2024" },
            { label: "Materials", value: "Hindu" },
            { label: "Course Objectives", value: "A+" },
            { label: "Online Resource", value: "898745641236478" },
        ]
    return (
        <View className='flex-1 bg-gray-100'>
        <Navbar/>
        <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/admin/Admin_liveclass')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>

                <Pressable className='bg-white border border-blue-500 rounded '
                style={{right: -210}}
                onPress={()=> router.push('/admin/Admin_add_liveclass_form')}>
                  <Text className='text-gray-800 px-2 py-1'>Add Live Class</Text>
                </Pressable>
            </View>
        </View>

        <View className="bg-blue-200 px-4 py-3 flex-row rounded ml-4 mr-4 mt-3 justify-between items-center">
            <Text className="text-gray-700 text-lg font-semibold">Course Details</Text>
            <View className="flex-row space-x-3">
                <Pressable className="bg-blue-500 p-2 mr-1 rounded"
                onPress={()=> router.replace('/admin/Admin_update_liveclass')}>
                    <FontAwesome name="pencil" size={12} color="#fff" />
                </Pressable>
                <Pressable className="bg-red-500 p-2 rounded">
                    <FontAwesome name="trash" size={12} color="#fff" />
                </Pressable>
            </View>
        </View>

      {/* Course Details */}
      <ScrollView className="flex-1 px-4 py-4">
        <View className="bg-white rounded-lg shadow-sm">
          {courseData.map((item, index) => (
            <View
              key={index}
              className={`px-4 py-4 flex-row justify-between items-center ${
                index !== courseData.length - 1 ? "border-b border-gray-200" : ""
              }`}
            >
              <Text className="text-gray-600 text-sm font-medium flex-1">{item.label}</Text>
              <Text className="text-gray-900 text-sm font-medium flex-1 text-right">{item.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>


        </View>
    );
}

export default Admin_add_liveclass;