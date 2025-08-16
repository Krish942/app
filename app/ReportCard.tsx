import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import Navbar from '../components/Navbar';
import { router, useRouter } from 'expo-router';


const Report_card =[
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Report Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
]

const subjects = [
  { srNo: 1, subject: 'Hindi', marks: 100 },
  { srNo: 2, subject: 'English', marks: 30 },
  { srNo: 3, subject: 'Math', marks: 40 },
  { srNo: 4, subject: 'Science', marks: 20 },
  { srNo: 5, subject: 'Social Science', marks: 40 },
];

const ReportCard = () => {
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();
  
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      {/* backtrack line */}
      <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/Home_Screen')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>
            </View>
      </View>

      <Text className='ml-6 mt-6 mb-1 text-gray-800 text-xm font-semibold'>Report Card</Text>

      <View className="flex-row items-center bg-white border border-gray-300 rounded-lg  ml-6 mr-6 px-3 mt-4 mb-2">
        <Feather name="search" size={18} color="#888" />
        <TextInput
          className="flex-1 ml-2 text-base"
          placeholder="Search...."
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
      <Text className='ml-7 text-gray-800 mb-1'>Total Report Card: 1 </Text>
        <ScrollView>
      {Report_card.map((item, idx) => (
        <View
          key={idx}
          className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
        >
          <View className="flex-row items-center justify-between">
            {/* Left: PDF Icon + Title */}
            <View className="flex-row items-center">
              <Text className="text-blue-500 font-semibold ml-2 underline">{item.assignment_name}</Text>
              <Text className="text-gray-500 ml-1">| {item.assignment_mode}</Text>
              <Pressable onPress={()=>setModalVisible(true)}>
              <View className='border border-gray-200 rounded p-1 bg-green-500 'style={{marginLeft: 110}}>
                <MaterialIcons name="visibility" size={11} color="white" />
              </View>
              </Pressable>

            </View>
          </View>
          {/* <Text className="text-gray-800 mt-2 ml-10 mb-1">{item.assignment_description}</Text> */}
            
      
          <View className="flex-row justify-between items-center rounded px-1 py-2 pt-2 mr-40 mt-2">
            <Text className="text-gray-800 text-sm">  {item.a_due_date}</Text>
            <Text className="text-gray-800 text-sm">| {item.a_date_time}</Text>
      
          </View>
        </View>
        
      ))}

      </ScrollView>
      
      {/* Modal Report card screen */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          onPress={()=> setModalVisible(false)}
          className="flex-1 items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
        >
          <View
            className='bg-white rounded-lg'
            style={{width: '95%', maxWidth: 430, maxHeight: '98%'}}

            onStartShouldSetResponder={()=>true}
          >
            {/* Header with Glass Effect */}
            <View className='flex-row items-center p-4 rounded-t-lg' 
                  style={{backgroundColor: 'rgba(59, 130, 246, 0.9)', backdropFilter: 'blur(10px)'}}>
              <View className='flex-row items-center'>
                <View className='w-12 h-12 bg-white rounded-full items-center justify-center mr-3'>
                  <FontAwesome5 name="graduation-cap" size={20} color="#3b82f6" />
                </View>
                <View>
                  <Text className='text-white text-lg font-bold'>SWS COMPUTER INSTITUTE</Text>
                  <Text className='text-white text-sm opacity-90'>Lorem ipsum is a dummy or placeholder</Text>
                </View>
              </View>
              <Pressable 
                onPress={() => setModalVisible(false)}
                className='ml-auto'
              >
                <FontAwesome name="times" size={20} color="#fff" />
              </Pressable>
            </View>

            {/* Report Card Content */}
            <ScrollView className='p-4'>
              {/* Title */}
              <Text className='text-2xl font-bold text-center mb-2'>REPORT CARD</Text>
              <View className='h-px bg-gray-300 mb-4'></View>

              {/* Student Information */}
              <View className='flex-row mb-4 space-x-19'>
                <View className='flex-1 px-10'style={{marginLeft: -35}}>
                  <Text className='text-gray-600 text-sm mb-1'>Examination Roll Number:</Text>
                  <Text className='text-gray-600 text-sm mb-1'>Examination:</Text>                  
                  <Text className='text-gray-600 text-sm mb-1'>Session:</Text>                  
                  <Text className='text-gray-600 text-sm mb-1'>Class:</Text>
                </View>
                
                <View className='flex-1 ml-6'>
                  <Text className='text-gray-600 text-sm mb-1'>Student Name:</Text>                  
                  <Text className='text-gray-600 text-sm mb-1'>Date of Birth:</Text>                  
                  <Text className='text-gray-600 text-sm mb-1'>Status:</Text>                  
                  <Text className='text-gray-600 text-sm mb-1'>Percentage:</Text>
                </View>
              </View>

              {/* Subject and Marks Table */}
              <View className='mb-4'>
                <LinearGradient
                  colors={['#3b82f6', '#10b981']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className='flex-row rounded-t-lg'
                >
                  <Text className='flex-1 p-1 text-white font-semibold text-center'>Sr.No</Text>
                  <Text className='flex-1 p-1 text-white font-semibold text-center border-l border-white border-opacity-30'>Subject Name</Text>
                  <Text className='flex-1 p-1 text-white font-semibold text-center border-l border-white border-opacity-30'>Marks</Text>
                </LinearGradient>
                
                {subjects.map((subject, index) => (
                  <View key={subject.srNo} 
                        className={`flex-row ${index % 2 === 0 ? 'bg-blue-100' : 'bg-green-100'}`}
                        style={{borderBottomWidth: 1, borderBottomColor: '#e5e7eb'}}>
                    <Text className='flex-1 p-2 text-center border-r border-gray-200'>{subject.srNo}</Text>
                    <Text className='flex-1 p-2 text-center border-r border-gray-200'>{subject.subject}</Text>
                    <Text className='flex-1 p-2 text-center'>{subject.marks}</Text>
                  </View>
                ))}
              </View>

              {/* Feedback & Remarks */}
              <View className='mb-4'>
                {/* <Text className='text-lg font-semibold mb-2'></Text> */}
                <View className='bg-blue-50 p-2 border border-blue-400 rounded-lg min-h-15'>
                  <Text className='text-gray-700 font-semibold mb-2'>Feedback & Remarks</Text>
                </View>
              </View>

              {/* Grade Scale */}
              <View className='mb-4'>
                <View className='bg-blue-50 p-3 rounded-lg' style={{borderWidth: 1, borderColor: '#3b82f6'}}>
                  <Text className='text-gray-700 font-semibold mb-2'>Grade scale</Text>
                  <View className='space-y-1'>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>90-100 :</Text>
                      <Text className='text-gray-700 font-semibold'>Excellent</Text>
                    </View>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>70-90 :</Text>
                      <Text className='text-gray-700 font-semibold'>Good</Text>
                    </View>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>50-70 :</Text>
                      <Text className='text-gray-700 font-semibold'>Average</Text>
                    </View>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>35-50 :</Text>
                      <Text className='text-gray-700 font-semibold'>Below Average</Text>
                    </View>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>35 :</Text>
                      <Text className='text-gray-700 font-semibold'>Pass</Text>
                    </View>
                    <View className='flex-row justify-between'>
                      <Text className='text-gray-700'>0-35 :</Text>
                      <Text className='text-gray-700 font-semibold'>Fail</Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>

            
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default ReportCard; 