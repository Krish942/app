// Expo/app/NotificationScreen.tsx
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from  'expo-router'; 
// import { useNavigation } from '@react-navigation/native';
import NotificationCard from '../components/NotificationCard';

const notifications = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: "Lorem Ipsum",
    time: "2 hours",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  }));

const NotificationScreen = () => {
    const router = useRouter();
    // const navigation = useNavigation();
    return (
        <View className="flex-1 bg-white">
            
            <View className='flex-row items-center mt-3 ml-4'>
                <Pressable onPress={()=> router.replace('/Home_Screen')}>
                {/* <Pressable onPress={() => navigation.goBack()}> */}
                    <Text className="text-gray-400">Home</Text>
                </Pressable>
                <Text className="text-gray-500"> &gt; </Text>
                <Text className="text-gray-800">Notification</Text>
    
            </View>
             
            <Text className="text-lg font-semibold mt-2 ml-4 mb-2">Recent Notifications</Text>
            <ScrollView className='ml-4 mr-4'>
            {notifications.map((item) => (
                <NotificationCard key={item.id} {...item} />
            ))}
            </ScrollView>
        </View>
    )
};

export default NotificationScreen;