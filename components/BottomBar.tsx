// Expo/components/BottomBar.tsx
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { View, Text, Image } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import LiveTvIcon from '../assets/icons/live-tv.svg';

const BottomBar: React.FC = () => {
  return (
    <View className='flex-row items-center justify-between px-4 py-3 h-16 border-t border-t-gray-300 bg-white'>
      <View className='flex-col items-center'>
        <FontAwesome5 name="home" size={20} color="#22c55e"/>
        <Text className='text-xs+1 font-thin'>Home</Text>
      </View>

      <View className='flex-col items-center'>
        <FontAwesome5 name="copyright" size={20} color=""/>
        <Text className='text-xs+1 font-thin'>Course</Text>
      </View>

      <View className='flex-col items-center'>
        <Feather name="tv" size={20} color=""/>
        <Text className='text-xs+1 font-thin'>Live</Text>
      </View>

      <View className='flex-col items-center'>
        <FontAwesome name="shopping-bag" size={20} color=""/>
        <Text className='text-xs+1 font-thin'>store</Text>
      </View>

      <View className='flex-col items-center'>
        <FontAwesome name="question-circle" size={20} color=""/>
        <Text className='text-xs+1 font-thin'>doubts</Text>
      </View>
    </View>
  );
};

export default BottomBar;