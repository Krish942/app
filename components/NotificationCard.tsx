// Expo/components/NotificationCard.tsx
import React from 'react';
import { View, Text, Image } from 'react-native';

type NotificationCardProps = {
    title: string;
    time: string;
    description: string;
    avatar: string;
  };
  
  const NotificationCard = ({ title, time, description, avatar }: NotificationCardProps) => (
    <View className="flex-row items-start border-b border-gray-200 py-3 px-2">
      <Image source={{ uri: avatar }} className="w-8 h-8 rounded-full mr-3 mt-1" />
      <View className="flex-1">
        <View className="flex-row justify-between items-center">
          <Text className="font-semibold text-gray-900">{title}</Text>
          <Text className="text-xs text-gray-500">{time}</Text>
        </View>
        <Text className="text-xs text-gray-700 mt-1">{description}</Text>
      </View>
    </View>
  );
  
  export default NotificationCard;
