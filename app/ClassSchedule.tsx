import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import Navbar from '../components/Navbar';
import { useRouter } from 'expo-router';

// Dummy data for demonstration
const days = [
  { label: 'Su', date: 11 },
  { label: 'Mo', date: 12 },
  { label: 'TU', date: 13 },
  { label: 'WE', date: 14 },
  { label: 'TH', date: 15 },
  { label: 'FR', date: 16 },
  { label: 'SA', date: 17 },
];
const periods = [
  { subject: 'Basic', time: 'Start Time - End Time' },
  { subject: 'Basic', time: 'Start Time - End Time' },
  { subject: 'Basic', time: 'Start Time - End Time' },
  {}, {}, {}, {},
];

const ClassSchedule = () => {
  const router = useRouter();
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      {/* backtrack line */}
      <View className='bg-blue-500'>
        <View className='flex-row items-center ml-6 py-3'>
          <Pressable onPress={()=>router.replace('/Home_Screen')}>
            <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
          </Pressable>
        </View>
      </View>

      <View className='border-b border-gray-300 mx-5 ml-4 mr-4 mt-5'>
        <Text className='mb-2 text-xm font-medium ml-2'>Class Time Table</Text>
      </View>

      {/* Month and navigation */}
      <View className="flex-row items-center justify-between mx-5 ml-5 mr-3 mt-4">
        <Text className="text-lg font-medium">June , 2025</Text>
        <View className="flex-row space-x-2">
          <Pressable className="p-1">
            <Feather name="chevron-left" size={20} color="#444" />
          </Pressable>
          <Pressable className="p-1">
            <Feather name="chevron-right" size={20} color="#444" />
          </Pressable>
        </View>
      </View>

      {/* Day selector */}
      <View className="flex-row items-center ml-5 mt-4">
        {/* Day labels row */}
        <View className="w-12 h-8" />
        {days.map((d, i) => (
          <View
            key={i}
            className={`w-10 h-8 justify-center items-center ${i === 0 ? 'bg-blue-500 rounded-t-md' : 'bg-white'}`}
            style={{ borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#D1D5DB', borderRightWidth: i === 6 ? 1 : 0, borderTopLeftRadius: i === 0 ? 6 : 0, borderTopRightRadius: i === 6 ? 6 : 0 }}
          >
            <Text className={`text-xs font-medium ${i === 0 ? 'text-white' : 'text-gray-700'}`}>{d.label}</Text>
          </View>
        ))}
      </View>
      <View className="flex-row items-center ml-5">
        {/* TIME cell */}
        <View className="w-12 h-8 bg-white rounded-bl-md justify-center items-center border-b border-l border-gray-300">
          <Text className="text-gray-700 font-medium text-xs">TIME</Text>
        </View>
        {days.map((d, i) => (
          <View
            key={i}
            className={`w-10 h-8 justify-center items-center border-b border-gray-300 ${i === 0 ? 'bg-blue-500' : 'bg-white'} ${i === 6 ? 'rounded-br-md' : ''}`}
            style={{ borderRightWidth: i === 6 ? 1 : 0, borderBottomLeftRadius: i === 0 ? 6 : 0, borderBottomRightRadius: i === 6 ? 6 : 0 }}
          >
            <Text className={`text-xs ${i === 0 ? 'text-white font-medium' : 'text-gray-700'}`}>{d.date}</Text>
          </View>
        ))}
      </View>

      {/* Periods */}
      <ScrollView className="flex-1 mt-4 ml-5 mr-3" contentContainerStyle={{ paddingBottom: 20 }}>
        {periods.map((p, i) => (
          <View key={i} className="flex-row items-center mx-5 mb-3">
            <Text className="w-6 text-base font-medium text-gray-700">{i + 1}</Text>
            {p.subject ? (
              <View className="flex-row flex-1 bg-white border border-gray-300 rounded-md px-4 py-2 ml-2 items-center justify-between">
                <Text className="font-medium text-gray-800">{p.subject}</Text>
                <Text className="text-gray-600">{p.time}</Text>
              </View>
            ) : (
              <View className="flex-1 ml-2" />
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default ClassSchedule; 