import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Dimensions, Modal, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import HorizontalScroll from '../components/HorizontalScroll';

import BottomBar from '../components/BottomBar';



const stats = [
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#22c55e"/>,
        title: 'Number of Students',
        value: 560,
        growthPer: '4%',
        growth: 'from June',
        growthPerColor: 'text-green-600',
        growthColor: 'text-gray-500',
    },
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#2563eb"/>,
        title: 'Today Present Students',
        value: 450,
        growthPer: '2.4%',
        growth: 'from June',
        growthPerColor: 'text-green-600',
        growthColor: 'text-gray-500',


    },
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#2563eb"/>,
        title: 'Today Passed Students',
        value: 25,
        growthPer: '1.6%',
        growth: 'from June',
        growthPerColor: 'text-green-600',
        growthColor: 'text-gray-500',
    },
];
const exams = [
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
    { subject: 'Subject-name', date: '22-05-2025 | 10:00 AM', description: 'Description'  },
];


// graph ke liye function baanya tha

const screenWidth = Dimensions.get('window').width;
const graphdata = {
    labels: ['Jan 01','Feb 01','Mar 01','Apr 01','May 01','Jun 01','Jul 01'],
    datasets: [
      {
        data: [18,0,7,4,20,17,19,16,17.5,20,24,39,37,38,26,25,22,45,44.5,46,44,58,56,64,61,72,57,61],
        color: (opacity = 1) => `rgba(21,128,61,${opacity})`, // green
        strokeWidth: 2,
      },
      {
        data: [22,21.5,30,26,37,27,39.5,40,55,55,57,57,40.5,46,40.5,49,48.5,60,60.5,77,78,80,88,96,100],
        color: (opacity = 1) => `rgba(29,78,216,${opacity})`, // blue
        strokeWidth: 2,
      },
    ],
    // legend: ['Total students', 'Active students'],
  };


const Home_Screen: React.FC = () =>{
    const [modalVisible, setModalVisible] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const router = useRouter();
    const navigation = useNavigation();
    let currentX = 0;

    
    // calender f(x) handle karne ke liye
    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios'); // iOS me picker open hi rehta hai
        if (selectedDate) setDate(selectedDate);
      };

    return (
        <View className='flex-1 bg-white'>
            {/* navbar */}
            <View className='flex-row items-center justify-between px-4 py-3 h-16 border-b border-b-gray-300 bg-white'>
                {/* dashboard +bar icon */}
                <View className='flex-row ml-1 items-center'>
                    <Pressable onPress={() => (navigation as any).openDrawer()}>
                        <FontAwesome name="bars" size={22} color="#6b7280" />
                    </Pressable>
                    <Text className='text-xl text-gray-700 ml-2'>Dashboard</Text>
                </View>

                {/* bell + profile + caret-icon  */}
                <View className='flex-row items-center'>
                    <Pressable onPress={()=> router.push('/NotificationScreen')}>
                        <FontAwesome name="bell-o" size={20} color="#6b7280"/>
                    </Pressable>
                   
                    <Image
                    source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg'}}
                    className='w-8 h-8 rounded-full m-2'
                    />
                    <FontAwesome name="caret-down" size={18} color="#6b7280"/>
                </View>
            </View>

            <ScrollView>
                    {/* gretting row */}
                    <View className='flex-row item-center ml-7 mt-5 mb-4'>
                        <FontAwesome name="sun-o" size={20} color="#ffd800"/>
                        <Text className='text-xm'> Good Morning, Jay Kumar !</Text>
                        <View className="bg-white rounded px-2 h-8 border border-gray-400 roudned items-center justify-center ml-10 bottom-1 flex-row">
                            <Pressable onPress={() => setShowPicker(true)}>
                            <FontAwesome name="calendar-o" size={16} color="#4B5563"/>
                            </Pressable>
                            {showPicker && (
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display="default"
                                    onChange={onChange}
                                />
                            )}
                            <Text className="ml-1 text-sm ">Fri, July 12</Text>
                        </View>
                    </View>

                    <View className='flex-row items-center'>

                    {/* 5. Stats Cards (Horizontal Scroll) */}
                    <HorizontalScroll>
                    {stats.map((stat, idx) => (
                        <View
                        key={idx}
                        className="bg-white rounded p-3 mr-3 min-w-[150px] items-start border border-gray-200 shadow"
                        >
                        {/* icon aur title */}
                        <View className="flex-row items-center ">
                            {stat.icon}
                            <Text className="text-xm text-gray-700 ml-2.5 mt-1">{stat.title}</Text>
                        </View>
                        {/* value + growth */}
                        <View className='flex-row items-center'>
                            <Text className="text-base font-bold mt-2 ml-9">{stat.value}</Text>
                            {stat.growth ? (
                            <View className='flex-row items-center mt-2 ml-10'>
                                <Text className={`text-xs ml-10 ${stat.growthPerColor}`}>{stat.growthPer}</Text>
                                <Text className={`text-xs ml-1 ${stat.growthColor}`}>{stat.growth}</Text>
                            </View>
                            ) : null}
                        </View>
                        </View>
                    ))}
                    </HorizontalScroll>
                    </View>

                    {/* upcoming exam section start */}
                    <View className='flex-row justify-between items-center ml-3 mt-4 mx-4 mb-3'>
                        <Text className='text-lg font-semibold text-gray-900 ml-2'>Upcoming Exams</Text>
                        <Pressable onPress={() => setModalVisible(true)}>
                            <Text className='text-gray-700 underline font-medium'>View all</Text>
                        </Pressable>
                    </View>
                    {/* upcoming exam cards */}
                    {exams.slice(0, 3).map((exam, idx) => (
                        <View
                        key={idx}
                        className='bg-green-100 rounded-lg mx-4 ml-5 mb-4 p-3 border border-gray-200'
                        >
                            <View className='flex-row items-center justify-between'>
                                <Text className='text-base text-gray-800'>{exam.subject}</Text>
                                <Text className='text-xs'>{exam.date}</Text>
                            </View>
                            <View className='bg-white rounded mt-2 p-3 border border-gray-300'>
                                <Text className='text-gray-600 text-xs'>{exam.description}</Text>
                            </View>
                        </View>
                    ))}

                    {/*View All Exams */}
                    <Modal
                        visible={modalVisible}
                        animationType="slide"
                        transparent={true}
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <View className="flex-1 justify-center items-center"
                        style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
                            <View className="bg-white w-11/12 max-h-[70%] rounded-2xl p-2 shadow-lg">
                                {/* Header */}
                                <View className="flex-row justify-between items-center border-b border-gray-200 pb-2 px-2">
                                    <Text className="text-lg font-semibold text-gray-900">Upcoming Exams</Text>
                                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                                        <Text className="text-2xl text-gray-500">×</Text>
                                    </TouchableOpacity>
                                </View>
                                {/* Exams List */}
                                <ScrollView className="mt-2" showsVerticalScrollIndicator={true}>
                                    {exams.map((exam, idx) => (
                                        <View
                                            key={idx}
                                            className="bg-green-100 rounded-lg mb-4 p-3 border border-gray-200"
                                        >
                                            <View className="flex-row items-center justify-between">
                                                <Text className="text-base text-gray-800">{exam.subject}</Text>
                                                <Text className="text-xm">{exam.date}</Text>
                                            </View>
                                            <View className="bg-white rounded mt-2 p-3 border border-gray-300">
                                                <Text className="text-gray-600">{exam.description}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </ScrollView>
                            </View>
                        </View>
                    </Modal>

                    {/* student performance */}
                    <Text className='text-lg text-gray-900 mt-3 font-semibold ml-4 px-1'>Student Performance</Text>

                    <View className='mt-3 border mx-3 ml-5 border-gray-300 rounded bottom-1'>
                        <View className='flex-row justify-end items-center mr-4 mt-2'>
                            <Pressable 
                            className='flex-row items-center border border-gray-300 rounded px-3 py-1 bg-white mr-1'>
                                <FontAwesome name="filter" size={18} color="#6b7280"/>
                                <Text className='ml-1 px-2 text-base text-gray-700'>Filter</Text>
                            </Pressable>
                            <Pressable className='flex-row items-center border border-gray-300
                             rounded px-3 py-1 bg-white'>
                                <Text className='px-2 mr-1 text-base'>Select</Text>
                                <FontAwesome name="caret-down" size={16} color="#6b7280"/>
                            </Pressable>
                        </View>
                        <View className='mr-6 '
                        >
                        <LineChart
                            data={graphdata}
                            width={screenWidth - 20}
                            height={220}
                            yAxisLabel=""
                            yAxisSuffix=""
                            fromZero={true}
                            yAxisInterval={1}
                            // withInnerPadding={false}
                            
                            chartConfig={{

                            backgroundColor: '#fff',
                            backgroundGradientFrom: '#fff',
                            backgroundGradientTo: '#fff',
                            decimalPlaces: 0,
                            color: (opacity = 0) => `rgba(34,197,94,${opacity})`,
                            labelColor: (opacity = 0) => `rgba(55,65,81,${opacity})`,
                            style: { borderRadius: 16},
                            propsForDots: { r: "0" },
                            propsForBackgroundLines: {
                                stroke: "transparent", // grid lines gayab
                            },
                            propsForHorizontalLabels: {
                                fontSize: 12,
                                fill: "#374151",
                            },
                            propsForVerticalLabels: {
                                fontSize: 10,
                                fill: "#374151",
                            }
                            }}
                            bezier
                            style={{ borderRadius: 16, alignSelf: 'center', marginLeft: -9 }}
                        />
                        </View>
                    </View>

                    
            </ScrollView>

            {/* bottom bar */}
            <BottomBar/>
            
        </View>
    );
};


export default Home_Screen;