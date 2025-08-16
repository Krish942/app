import React, { useState } from 'react';
import { View, Text, Pressable, TextInput, Modal } from 'react-native';
import Navbar from '../components/Navbar';
import { useRouter } from 'expo-router';
import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';

const HomeWork = () => {
  const router = useRouter();
  const [title, setTitle] = useState('English');
  const [dueDate, setDueDate] = useState('24/02/2025');
  const [modalVisible, setModalVisible] = useState(false);
  // You can add state for file/document if you want to handle uploads

  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar />
      {/* backtrack line */}
      <View className='bg-blue-500'>
        <View className='flex-row items-center ml-6 py-3'>
          <Pressable onPress={() => router.replace('/Home_Screen')}>
            <FontAwesome5 name="chevron-left" size={18} color="#fff" />
          </Pressable>
        </View>
      </View>

      <View className="flex-1 px-5 mt-8">
        <Text className="text-lg font-medium mb-4">Add Assignment</Text>

        <View className="space-y-4">
          <View>
            <Text className="text-base mb-1">Assignment Title*</Text>
            <TextInput
              className="bg-white border border-gray-300 rounded-md px-3 py-3 text-base"
              value={title}
              onChangeText={setTitle}
              placeholder="Enter assignment title"
              placeholderTextColor="#888"
            />
          </View>

          <View>
            <Text className="text-base mb-1">Due Date*</Text>
            <TextInput
              className="bg-white border border-gray-300 rounded-md px-3 py-3 text-base"
              value={dueDate}
              onChangeText={setDueDate}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#888"
            />
          </View>

          <View>
            <Text className="text-base mb-1 mt-2">Upload Document*</Text>
            <Pressable
              className="border border-blue-300 bg-blue-100 rounded-md px-3 py-5 items-center justify-center"
              style={{ height: 80 }}
              android_ripple={{ color: '#90cdf4' }}
              // onPress={}
            >
              <Text className="text-blue-700 font-medium underline mb-1">
                Upload Document / Picture
              </Text>
              <Text className="text-xs text-gray-700">PDF , PNG , JPG, JPEG</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          className="bg-blue-600 rounded-md py-4 items-center mt-8 w-full"
          android_ripple={{ color: '#2563eb' }}
          onPress={()=>setModalVisible(true)}
        >
          <Text className="text-white font-semibold text-base">Submit Assignment</Text>
        </Pressable>
      </View>

      <Modal
                    visible={modalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setModalVisible(false)}
                    >
                        {/* outer screen pe tap karne pe close */}
                    <Pressable 
                        className="flex-1 items-center justify-center"
                        style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                        onPress={()=> setModalVisible(false)}
                    >
                        {/* modal pe press karne pe */}
                        <Pressable 
                        className="bg-white rounded-lg p-6 w-80 items-center shadow-lg"
                        onPress={(e)=>e.stopPropagation()}
                        >
                        <View className="bg-blue-500 rounded-full p-3 mb-3">
                            <FontAwesome name="check" size={32} color="#FFFFFF" />
                        </View>
                        <Text className="text-lg text-center mb-2">
                            Great! your assignment has got successfully uploaded.
                        </Text>
                        <Pressable
                            className="absolute top-2 right-2"
                            onPress={() => setModalVisible(false)}
                        >
                            <FontAwesome name="close" size={20} color="#888" />
                        </Pressable>
                        </Pressable>
                    </Pressable>
                    </Modal>
    </View>

    
  );
};

export default HomeWork;