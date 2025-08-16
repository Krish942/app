import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import { router, useRouter } from 'expo-router';



const chatList = [
  {
    id: 1,
    name: "Krish Jain",
    message: "Aditya Work hua ..................",
    time: "10:05 AM",
    unread: 12,
  },

];

const Chats = () => {
  const [search, setSearch] = useState('');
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

      <Text className='ml-6 mt-6 mb-1 text-gray-800 text-xm font-semibold'>Community</Text>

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

      {/* notificcation chats list */}
      <ScrollView>
        {[...Array(10)].fill(chatList[0]).map((chat,idx)=>(
            <Pressable
                key={idx}
                onPress={()=> router.push('/ChatDetail')}
            >
            <View>
              
            </View>  
            <View key={idx} className="flex-row items-center mb-4 px-4 py-3 mx-3 border-b border-gray-200">
            {/* Number Circle */}
            <View className="w-8 h-8 rounded-full bg-gray-200 justify-center items-center mr-3">
              <Text className="text-gray-600 font-semibold">{idx+1}</Text>
            </View>
            {/* Name & Message */}
            <View className="flex-1">
              <Text className="font-bold text-gray-800">{chat.name}</Text>
              <Text className="text-gray-500 text-xs">{chat.message}</Text>
            </View>
            {/* Time & Unread */}
            <View className="items-end ml-2">
              <Text className="text-xs text-gray-400">{chat.time}</Text>
              <View className="bg-blue-500 rounded-full w-6 h-6 justify-center items-center mt-1">
                <Text className="text-white text-xs font-bold">{chat.unread}</Text>
              </View>
            </View>
          </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default Chats; 