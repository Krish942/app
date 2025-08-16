import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Image } from 'react-native';
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../components/Navbar';
// import AdmitCard from '../AdmitCard';
import { useRouter } from 'expo-router';
import { Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const subjects = [
    { srNo: 1, subject: 'Hindi', date: '2025-03-10' },
    { srNo: 2, subject: 'English', date: '2025-03-11' },
    { srNo: 3, subject: 'Math', date: '2025-03-12' },
    { srNo: 4, subject: 'Science', date: '2025-03-13' },
    { srNo: 5, subject: 'Social Science', date: '2025-03-14' },
  ];

  const subjects_report = [
    { srNo: 1, subject: 'Hindi', marks: 100 },
    { srNo: 2, subject: 'English', marks: 30 },
    { srNo: 3, subject: 'Math', marks: 40 },
    { srNo: 4, subject: 'Science', marks: 20 },
    { srNo: 5, subject: 'Social Science', marks: 40 },
  ];


const Teacher_ra_details = () => {
    const router = useRouter();
    const [modalVisible, setModalVisible] = useState(false);
    const [modalShow, setModalShow] = useState(false);
    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify-between'>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_admit_report_card')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            {/* Title Section */}
            <View className='bg-gray-100 py-4'>
                <Text className='text-xl font-semibold text-center text-black'>
                    Admit/Report Card Details
                </Text>
            </View>

            {/* Content Section */}
            <View className='px-4 py-6'>
                {/* Admit Card Row */}
                <View className='bg-white border border-gray-200 rounded-lg p-4 mb-4'>
                    <View className='flex-row items-center justify-between'>
                        <View className='flex-row items-center flex-1'>
                            <View className='bg-blue-100 rounded p-2 mr-3'>
                                <FontAwesome name="id-card" size={16} color="#3B82F6" />
                            </View>
                            <Text className='text-gray-800 font-medium flex-1'>Admit Card</Text>
                        </View>
                        
                        <View className='flex-row items-center'>
                            
                            <View className='flex-row ml-4'>
                                <Pressable className='w-8 h-8 bg-green-500 rounded flex items-center justify-center mr-1'
                                onPress={()=> setModalVisible(true)}
                                >
                                    <MaterialIcons name="visibility" size={16} color="white" />
                                </Pressable>
                                <Pressable className='w-8 h-8 bg-blue-500 rounded flex items-center justify-center mr-1'>
                                    <FontAwesome name="edit" size={16} color="#fff" />
                                </Pressable>
                                <Pressable className='w-8 h-8 bg-red-500 rounded flex items-center justify-center'>
                                    <FontAwesome name="trash" size={16} color="#fff" />
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Report Card Row */}
                <View className='bg-white border border-gray-200 rounded-lg p-4'>
                    <View className='flex-row items-center justify-between'>
                        <View className='flex-row items-center flex-1'>
                            <View className='bg-green-100 rounded p-2 mr-3'>
                                <FontAwesome name="file-text" size={16} color="#10B981" />
                            </View>
                            <Text className='text-gray-800 font-medium flex-1'>Report Card</Text>
                        </View>
                        
                        <View className='flex-row items-center'>
                            
                            <View className='flex-row ml-4'>
                                <Pressable className='w-8 h-8 bg-green-500 rounded flex items-center justify-center mr-1'
                                onPress={()=> setModalShow(true)}
                                >
                                    <MaterialIcons name="visibility" size={16} color="white" />
                                </Pressable>
                                <Pressable className='w-8 h-8 bg-blue-500 rounded flex items-center justify-center mr-1'>
                                    <FontAwesome name="edit" size={16} color="#fff" />
                                </Pressable>
                                <Pressable className='w-8 h-8 bg-red-500 rounded flex items-center justify-center'>
                                    <FontAwesome name="trash" size={16} color="#fff" />
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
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
                source={require('../../assets/images/Admit_card_bottom.png')}
                className="w-full "
                style={{right:-20, bottom:-13.5}}
                resizeMode="contain"
                fadeDuration={0}
              />
            </View>
          </View>
        </Pressable>
      </Modal>

      {/* Modal Report card screen */}
      <Modal
        visible={modalShow}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalShow(false)}
      >
        <Pressable
          onPress={()=> setModalShow(false)}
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
                onPress={() => setModalShow(false)}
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
                
                {subjects_report.map((subject, index) => (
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

export default Teacher_ra_details;