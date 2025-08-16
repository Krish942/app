import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import Navbar from '../components/Navbar';
import { router, useRouter } from 'expo-router';


const Admit_card =[
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
  {assignment_name: 'Admit Card', assignment_mode: 'Exam Type', assignment_description: 'Description', a_due_date: 'Start Date', a_date_time: 'Roll Number'},
]

const subjects = [
  { srNo: 1, subject: 'Hindi', date: '2025-03-10' },
  { srNo: 2, subject: 'English', date: '2025-03-11' },
  { srNo: 3, subject: 'Math', date: '2025-03-12' },
  { srNo: 4, subject: 'Science', date: '2025-03-13' },
  { srNo: 5, subject: 'Social Science', date: '2025-03-14' },
];

const AdmitCard = () => {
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

      <Text className='ml-6 mt-6 mb-1 text-gray-800 text-xm font-semibold'>Admit Card</Text>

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
      <Text className='ml-7 text-gray-800 mb-1'>Total Admit Card: 1 </Text>
        <ScrollView>
      {Admit_card.map((item, idx) => (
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
              <View className='border border-gray-200 rounded p-1 bg-green-500 'style={{marginLeft: 115}}>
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

      {/* Modal Admit Card screen */}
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
            {/* Header with Gradient */}
            <LinearGradient
              colors={['#10b981', '#3b82f6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className='flex-row items-center p-4 rounded-t-lg'
            >
              <View className='flex-row items-center flex-1'>
                <View className='w-12 h-12 bg-white rounded-full items-center justify-center mr-3 border-2 border-green-500'>
                  <FontAwesome5 name="graduation-cap" size={20} color="#10b981" />
                </View>
                <View>
                  <Text className='text-white text-lg font-bold'>Admit Card</Text>
                  <Text className='text-white text-sm opacity-90'>SWS COMPUTER INSTITUTE</Text>
                </View>
              </View>
              <Pressable 
                onPress={() => setModalVisible(false)}
                className='w-8 h-8 bg-blue-500 rounded-full items-center justify-center'
              >
                <FontAwesome name="times" size={16} color="#fff" />
              </Pressable>
            </LinearGradient>

            {/* Admit Card Content */}
            <ScrollView className='p-4'>
              {/* Student Information */}
              <View className='mb-4'>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Examination Roll Number:</Text>
                  <Text className='text-gray-800'>111297592505</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>School Name:</Text>
                  <Text className='text-gray-800'>SWS COMPUTER INSTITUTE</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Session:</Text>
                  <Text className='text-gray-800'>2025-26</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Examination:</Text>
                  <Text className='text-gray-800'>Half yearly</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Student Name:</Text>
                  <Text className='text-gray-800'>Karan Kumar</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Class:</Text>
                  <Text className='text-gray-800'>1</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Start Date:</Text>
                  <Text className='text-gray-800'>2025-03-10</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>End Date:</Text>
                  <Text className='text-gray-800'>2025-03-15</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Exam Starting Time:</Text>
                  <Text className='text-gray-800'>15:01</Text>
                </View>
                <View className='flex-row justify-between mb-2'>
                  <Text className='text-gray-800 font-bold'>Exam Ending Time:</Text>
                  <Text className='text-gray-800'>17:01</Text>
                </View>
              </View>

              {/* Subject and Date Table */}
              <View className='mb-4'>
                <LinearGradient
                  colors={['#10b981', '#3b82f6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className='flex-row rounded-t-lg'
                >
                  <Text className='flex-1 p-1 text-white font-semibold text-center'>Sr.No</Text>
                  <Text className='flex-1 p-1 text-white font-semibold text-center border-l border-white border-opacity-30'>Subject Name</Text>
                  <Text className='flex-1 p-1 text-white font-semibold text-center border-l border-white border-opacity-30'>Date</Text>
                </LinearGradient>
                
                {subjects.map((subject, index) => (
                  <View key={subject.srNo} 
                        className={`flex-row ${index % 2 === 0 ? 'bg-blue-50' : 'bg-white'}`}>
                    <Text className='flex-1 p-3 text-center border-r border-gray-200'>{subject.srNo}.</Text>
                    <Text className='flex-1 p-3 text-center border-r border-gray-200'>{subject.subject}</Text>
                    <Text className='flex-1 p-3 text-center'>{subject.date}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            {/* Bottom Background Graphic */}
            <View className='bg-white-100 rounded-b-lg overflow-hidden '>
              <Image
                source={require('../assets/images/Admit_card_bottom.png')}
                className="w-full "
                style={{right:-20, bottom:-13.5}}
                resizeMode="contain"
                fadeDuration={0}
              />
            </View>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default AdmitCard; 