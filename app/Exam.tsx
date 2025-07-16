import React from 'react';
import { View, Text, Pressable, Image, ScrollView } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
// import { TextInput } from 'react-native-paper';

const Exam: React.FC=()=>{
    const router = useRouter();
    return(
        <View className='flex-1 bg-white'>
            {/* navbar */}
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
{/* navigation line */}
            <View className='flex-row items-center ml-5 mt-3'>
                <Pressable onPress={()=> router.replace('/Home_Screen')}>
                    <Text className='text-xm text-gray-400'>Home</Text>
                </Pressable>
                <Text className='text-gray-500 text-xm m-1'> &gt;</Text>
                <Text className='text-gray-800 text-xm'>Exam</Text>
            </View>

            {/* bottom bar */}
            <View className='flex-row items-center justify-between px-4 py-3 h-16 border-t border-t-gray-300 bg-white'>
                        <View className='flex-col items-center'>
                            <FontAwesome name="home" size={20} color="#22c55e"/>
                            <Text className='text-xs+1 font-thin '>Home</Text>
                        </View>

                        <View className='flex-col items-center'>
                            <FontAwesome name="copyright" size={20} color="#22c55e"/>
                            <Text className='text-xs+1 font-thin '>Course</Text>
                        </View>

                        <View className='flex-col items-center'>
                            <FontAwesome name="television" size={20} color="#22c55e"/>
                            <Text className='text-xs+1 font-thin '>Live</Text>
                        </View>

                        <View className='flex-col items-center'>
                            <FontAwesome name="shopping-bag" size={20} color="#22c55e"/>
                            <Text className='text-xs+1 font-thin '>store</Text>
                        </View>

                        <View className='flex-col items-center'>
                            <FontAwesome name="question-circle" size={20} color="#22c55e"/>
                            <Text className='text-xs+1 font-thin '>doubts</Text>
                        </View>
            </View>
        </View>
    )

};

export default Exam;