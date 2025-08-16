import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity , Pressable , Image, } from 'react-native';
import { Ionicons, Feather, FontAwesome5 } from '@expo/vector-icons';
import Navbar from '@/components/Navbar';
import { useRouter } from 'expo-router';

const messages = [
  { id: 1, text: "Lorem Ipsum is simply dummy text of the printing", time: "11:03 am", sender: "other" },
  { id: 2, text: "Lorem Ipsum is simply dummy text of the printing", time: "11:03 am", sender: "me" },
  { id: 3, type: "image", time: "11:03 am", sender: "me" },
  { id: 4, text: "Lorem Ipsum is simple", time: "11:03 am", sender: "me" },
  { id: 5, text: "Lorem Ipsum is simply dummy text of the printing", time: "11:03 am", sender: "other" },
  { id: 6, text: "Lorem Ipsum is simply dummy text of the printing", time: "11:03 am", sender: "me" },
  { id: 7, text: "Typing.....", time: "11:03 am", sender: "other", typing: true },
];

const ChatDetail = () => {
  const [input, setInput] = useState('');
  const router= useRouter();

  return (
    <View className="flex-1 bg-white">
        <Navbar/>
        <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/Chats')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>
            </View>
        </View>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-200">
        <View className="w-8 h-8 rounded-full bg-gray-200 justify-center items-center mr-3">
          <Text className="text-gray-600 font-semibold">1</Text>
        </View>
        <Text className="font-bold text-gray-800 flex-1">Student Name</Text>
        <TouchableOpacity className="mx-2">
          <Ionicons name="call-outline" size={22} color="#3b82f6" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Feather name="more-vertical" size={22} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView className="flex-1 px-2 py-4">
        {messages.map((msg, idx) => (
          <View
            key={msg.id || idx}
            className={`mb-2 ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
          >
            {/* Image Message */}
            {msg.type === "image" ? (
              <View className="bg-blue-200 rounded-lg p-2 max-w-[70%]">
                <View className="w-40 h-40 bg-blue-300 justify-center items-center rounded-lg">
                  <Feather name="image" size={48} color="#888" />
                </View>
                <Text className="text-xs text-gray-600 mt-1">Lorem Ipsum is simple</Text>
                <Text className="text-[10px] text-gray-400 text-right">{msg.time}</Text>
              </View>
            ) : (
              <View className={`${msg.sender === 'me' ? 'bg-blue-200' : 'bg-gray-200'} rounded-lg p-2 max-w-[70%]`}>
                <Text className="text-gray-800">{msg.text}</Text>
                <Text className="text-[10px] text-gray-400 text-right">{msg.time}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* Input Box */}
      <View className="flex-row items-center px-3 py-2 border-t border-gray-200 bg-white">
        <TextInput
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2"
          placeholder="Enter your message"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity className="mx-2">
          <Feather name="paperclip" size={22} color="#3b82f6" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Feather name="mic" size={22} color="#3b82f6" />
        </TouchableOpacity>
        <TouchableOpacity className="ml-2 bg-blue-500 rounded-full p-2">
          <Feather name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatDetail;