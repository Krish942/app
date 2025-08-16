// import React from 'react';
// import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Library =[  
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
  {Library_name: 'Title', Library_mode: 'Type', Library_class: 'class', Library_code: 'Code', Library_description: 'Description', a_due_date: 'Course Name', a_date_time: 'Date Added', a_created_By: 'Uploaded By'},
];


const Libraryp = () => {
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
            </View>
        </View>

        <View className=' ml-5 mr-5 mt-5'>
            <Text className='mb-3 text-xm font-semibold '> Library </Text>
            <Text> Total Book: 1</Text>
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
      { Library.map((item, idx) => (
        <View
          key={idx}
          className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
        >
          <View className="flex-row items-center justify-between">
            {/* Left: PDF Icon + Title */}
            <View className="flex-row items-center">
              <MaterialIcons name="picture-as-pdf" size={28} color="red" />
              <Text className="text-blue-500 font-semibold ml-2 underline">{item.Library_name}</Text>
              <Text className="text-gray-500 ml-1">| {item.Library_mode}</Text>
              <Text className="text-gray-500 ml-1">| {item.Library_class}</Text>
              <Text className="text-gray-700 text-sm px-2" style={{marginLeft:100}}>{item.Library_code}</Text>
            </View>
          </View>
          <Text className="text-gray-800 mt-2 ml-10 mb-1">{item.Library_description}</Text>
            
      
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
    </View>
  );
};

export default Libraryp; 