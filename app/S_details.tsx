import React from 'react';
import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import BottomBar from '../components/BottomBar';


const details = [
  { label: 'Student Name', value: 'Abhinav Kumar' },
  { label: 'Form Number', value: '59248' },
  { label: 'Admission Number', value: '789456' },
  { label: 'Class', value: '8' },
  { label: 'DOB', value: '29-05-2024' },
  { label: 'Gender', value: 'Male' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Mother Tongue', value: 'Hindi' },
  { label: 'Religion', value: 'Hindu' },
  { label: 'Cast', value: 'General' },
  { label: 'Blood group', value: 'A+' },
  { label: 'Aadhar Number', value: '8987456412365478' },
  { label: 'Contact Number', value: '9999999999' },
  { label: 'Address', value: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec at est id elit pulvinar aliquam. Donec quis vehicula augue, vitae...' },
];

const StudentDetailsScreen = () => {
    const router = useRouter();
    return (
        <View className="flex-1 bg-white">
            {/* Navbar */}
            <View className='flex-row items-center justify-between border-b h-18 border-b-gray-300'>
                            {/* baricon+dashboard */}
                            <View className='flex-row items-center px-3 m-4 ml-3'>
                                <FontAwesome name="bars" size={20} color="#6b7280"/>
                                <Text className='ml-2 font-semibold text-xl text-gray-700 '>DashBoard</Text>
                            </View>
                            {/* bell+ profile + caret-down */}
                            <View className='flex-row items-center justify-between mr-4'>
                                <Pressable onPress={()=> router.push('/NotificationScreen')}>
                                    <FontAwesome name="bell-o" size={20} color="#6b7280"/>
                                </Pressable>
                                <Image
                                source={{uri: 'https://randomuser.me/api/portraits/men/1.jpg'}}
                                className='w-8 h-8 rounded-full m-2'
                                />
                                <FontAwesome name="caret-down" size={18} color="#6b7280"></FontAwesome>
                            </View>
                    </View>

            {/* Breadcrumb */}
            <View className='flex-row items-center ml-5 mt-3'>
                <Pressable onPress={()=> router.replace('/Home_Screen')}>
                    <Text className='text-xm underline text-gray-500'>Home</Text>
                </Pressable>
                <Text className='text-gray-600 text-xm m-1'> &gt;</Text>
                <Text className='text-gray-800 text-xm'>Student details</Text>
            </View>

            <ScrollView className="flex-1">
            {/* Card */}
            <View className="mx-4 mt-4 rounded border border-gray-400"
            style={{width:335}}>
                <LinearGradient
                colors={['#22c55e', '#3b82f6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="rounded-t px-4 py-2"
                >
                <Text className="text-white font-semibold text-lg">Student Details</Text>
                </LinearGradient>
                <View className="p-4 bg-white rounded-b">
                {details.map((item, idx) => (
                <View key={idx} className="flex-row items-start mb-2">
                    <Text className="text-base text-gray-700 w-36">{item.label}</Text>
                    <Text className="text-base text-gray-700 text-center w-4 ml-2 mr-4">:</Text>
                    <Text className="text-base text-gray-900 flex-1">{item.value}</Text>
                </View>
                ))}
                </View>
            </View>
            </ScrollView>

            {/* BottomBar */}
            <BottomBar />
        </View>
    )
};

export default StudentDetailsScreen;