import React, { useState, useEffect } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Dimensions, Modal, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import HorizontalScroll from '../components/HorizontalScroll';
import Navbar from '../components/Navbar';
import ConfettiCannon from 'react-native-confetti-cannon';
import BottomBar from '../components/BottomBar';
import Birthday_greeting from '../Birthday_screens/Birthday_greeting';



const stats = [
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#3B82F6"/>,
        title: 'Total Students',
        value: 1000,
        growthIcon: <MaterialIcons name="north-east" size={16} color="#3B82F6" />
    },
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#22c55e"/>,
        title: 'Today Learning Hours',
        value: 100,
        growthIcon: <MaterialIcons name="north-east" size={16} color="#22c55e" />
    },
    {
        icon: <FontAwesome5 name="graduation-cap" size={18} color="#2563eb"/>,
        title: 'Today Passed Students',
        value: 25,
        growthIcon: <MaterialIcons name="north-east" size={16} color="#3B82F6" />
    },
];
const events = [
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
    { event: 'Event-Name', date: '22-05-2025 | 10:00 AM', description: 'Description', button: 'Read More'  },
];

const courselist = [

    { course: 'Design', description: 'This course is about App Development using React Native '},
    { course: 'Design', description: 'This course is about App Development using React Native '},
    { course: 'Design', description: 'This course is about App Development using React Native '},
    { course: 'Design', description: 'This course is about App Development using React Native '},
    { course: 'Design', description: 'This course is about App Development using React Native '}

];

const classSchedule = [

    { date: '10.00 AM - 11.00 AM', day: 'Monday', description: 'Basic '},
    { date: '10.00 AM - 11.00 AM', day: 'Monday', description: 'Basic '},
    { date: '10.00 AM - 11.00 AM', day: 'Monday', description: 'Basic '},
    { date: '10.00 AM - 11.00 AM', day: 'Monday', description: 'Basic '},
    { date: '10.00 AM - 11.00 AM', day: 'Monday', description: 'Basic '},

];


// graph ke liye function baanya tha

const screenWidth = Dimensions.get('window').width;
const graphdata = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          data: [0, 0, 0, 0, 0, 0],
          color: (opacity = 1) => `rgba(34,197,94,${opacity})`, // line invisible
          strokeWidth: 2,
        },
      ],
    
  };


const Home_Screen: React.FC = () =>{
    const [modalVisible, setModalVisible] = useState(false);
    
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const router = useRouter();
    const navigation = useNavigation();

    // Assignment cards data
    const assignmentCards = [
        {
            assignmentName: 'English',
            submissionDate: '2025-02-2025',
            status: 'Pending',
        },
        {
            assignmentName: 'English',
            submissionDate: '2025-02-2025',
            status: 'Pending',
        },
        {
            assignmentName: 'English',
            submissionDate: '2025-02-2025',
            status: 'Pending',
        },
    ];
    
    // calender f(x) handle karne ke liye
    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios'); // iOS me picker open hi rehta hai
        if (selectedDate) setDate(selectedDate);
      };

    return (
        <View className='flex-1 bg-white'>
            {/* navbar */}
            <Navbar/>
            <ScrollView>
                    {/* gretting row */}
                    <View className='bg-blue-500'>
                    <View className='flex-row item-center ml-7 mt-3 mb-3'>
                        <FontAwesome name="sun-o" size={20} color="#ffd800"/>
                        <Text className='text-xm text-white'> Good Morning, Aditya !</Text>
                        <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center ml-20 mr-2 bottom-1 flex-row">
                            <Pressable onPress={() => setShowPicker(true)}>
                            <FontAwesome name="calendar-o" size={16} color="#ffffff"/>
                            </Pressable>
                            {showPicker && (
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display="default"
                                    onChange={onChange}
                                />
                            )}
                            <Text className="ml-1 text-sm text-white ">Fri, July 12</Text>
                        </View>
                    </View>
                    </View>

                    <View className='flex-row items-center mt-2'>

                    {/* 5. Stats Cards (Horizontal Scroll) */}
                    <HorizontalScroll>
                    {stats.map((stat, idx) => (
                        <View
                        key={idx}
                        className="bg-white rounded p-3 mr-3 min-w-[150px] items-start border border-blue-400 shadow"
                        >
                        {/* icon aur title */}
                        <View className="flex-row items-center ">
                            {stat.icon}
                            <Text className="text-xm text-gray-700 ml-2.5 mt-1">{stat.title}</Text>
                        </View>
                        {/* value + growth */}
                        <View className='flex-row items-center'>
                            <Text className="text-base font-bold mt-2 ml-9">{stat.value}</Text>
                            <View className='flex-row items-center mt-2 ml-10'>
                                {stat.growthIcon}
                            </View>
                        </View>
                        </View>
                    ))}
                    </HorizontalScroll>
                    </View>

                    {/* upcoming exam section start */}
                    <View className='flex-row justify-between items-center mt-4 mx-4 mb-3'>
                        <Text className='text-lg font-semibold text-gray-900 ml-3'>Upcoming School Events</Text>
                    </View>
                    {/* upcoming exam cards */}
                    <HorizontalScroll>
                    {events.slice(0, 3).map((event, idx) => (
                        <View
                        key={idx}
                        className='bg-white rounded-lg items-start mb-4 mr-5 p-4 border border-blue-500'
                        >
                            <View className='flex-col flex-1 items-center justify-between'>
                                <Text className='text-xm font-semibold text-gray-800'>{event.event}</Text>
                                <Text className='text-xs mt-2'>{event.date}</Text>
                
                                <Text className='text-gray-900 text-xm mt-3'>{event.description}</Text>

                                <Pressable
                                className='bg-blue-500 rounded px-5 py-2 mt-3'
                                >
                                    <Text className='text-white text-sm font-medium text-center'>{event.button}</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))}
                    </HorizontalScroll>
                

                    {/* Course List */}
                    <View className='flex-row justify-between items-center ml-3 mt-4 mx-4 mb-3'>
                        <Text className='text-lg font-semibold text-gray-900 ml-4'>Course List</Text>
                        <Pressable onPress={() => setModalVisible(true)}>
                            <Text className='text-gray-700 mr-2 underline font-medium'>View more</Text>
                        </Pressable>
                    </View>

                    <View className='flex-col justify-between ml-5 px-2 mr-4'>
                        {courselist.slice(0,3).map((course, idx) =>(
                            <View key={idx} className='bg-blue-50 border-l-4 p-3 border-l-blue-500 mb-3'>
                                <Text className='text-gray-700 text-base font-semibold'>{course.course}</Text>
                                <Text className='text-sm text-gray-600'>{course.description}</Text>
                            </View>
                        ))}
                    </View>

        {/* class schedule */}
                    
                    <View className='flex-row justify-between items-center ml-3 mt-4 mx-4 mb-3'>
                        <Text className='text-lg font-semibold text-gray-900 ml-4'>Class Schedule</Text>
                        <Pressable onPress={() => setModalVisible(true)}>
                            <Text className='text-gray-700 mr-2 underline font-medium'>View more</Text>
                        </Pressable>
                    </View>

                    <View className='flex-col justify-between ml-5 px-2 mr-4'>
                        {classSchedule.slice(0,3).map((schedule, idx) =>(
                            <View key={idx} className='bg-green-50 border-l-4 p-3 border-l-green-500 mb-3'>
                                <View className='flex-row items-center'>
                                <Text className='text-gray-700 text-base font-semibold'>{schedule.date}</Text>
                                <Text className='text-sm ml-32 text-gray-600'>{schedule.day}</Text>
                                </View>
                                <Text className='text-sm text-gray-500'>{schedule.description}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Birthday condition */}
                    <Birthday_greeting/>

                    {/* My performance */}

                    <View className='mt-3 border mx-3 ml-5 border-blue-500 rounded bottom-1'>
                        <View className='border-b flex-row items-center border-b-gray-300 m-3'>
                        <Text className='text-lg text-gray-900 font-semibold mb-2'>My Performance</Text>
                        <Pressable 
                        className='flex-row items-center justify-center ml-20 mb-3 border border-gray-300
                        rounded px-3 py-1 bg-white'>
                                <Text className='px-2 mr-1 text-base'>Attendance</Text>
                                <FontAwesome name="caret-down" size={16} color="#6b7280"/>
                        </Pressable>
                        </View>
                        <View className='flex-col justify-start ml-4 mt-2'>
                            <View className='flex-row items-center mb-2'>
                                <View className='border border-green-300 rounded-full bg-green-300 w-5 h-5'/>
                                <Text className='text-gray-500 ml-2'>My Attendance Percentage (%)</Text>
                            </View>
                            <View className='flex-row items-center mb-2'>
                                <View className='border border-orange-300 rounded-full bg-orange-300 w-5 h-5'/>
                                <Text className='text-gray-500 ml-2'>Top Student Attendance Percentage(%)</Text>
                            </View>
                            
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center',marginLeft: 0 }}>
                        <View style={{ width: 1, height: 220, backgroundColor: '#bdbdbd', marginRight: 3, borderRadius: 2 }} />
                        <LineChart
                            data={graphdata}
                            width={screenWidth - 40}
                            height={220}
                            yAxisLabel=""
                            yAxisSuffix=""
                            fromZero={true}
                            yAxisInterval={1}
                            withShadow={false}
                            withInnerLines={false}
                            withOuterLines={false}
                            withVerticalLines={false}
                            withHorizontalLines={false}
                            // withInnerPadding={false}
                            
                            chartConfig={{

                            backgroundColor: '#fff',
                            backgroundGradientFrom: '#fff',
                            backgroundGradientTo: '#fff',
                            decimalPlaces: 1,
                            
                            color: (opacity = 0) => `rgba(34,197,94,${opacity})`,
                            labelColor: (opacity = 0) => `rgba(55,65,81,${opacity})`,
                            style: { borderRadius: 16},
                            propsForDots: { r: "5", strokeWidth: "2", stroke: "#22c55e", fill: "#22c55e" },
                            propsForBackgroundLines: {
                                stroke: "transparent", // grid lines gayab
                            },
                            propsForHorizontalLabels: {
                                fontSize: 11,
                                fill: "#374151",
                            },
                            propsForVerticalLabels: {
                                fontSize: 10,
                                fill: "#374151",
                            }
                            }}
                            bezier={false}
                            style={{ borderRadius: 16, alignSelf: 'center', marginLeft: -3, marginRight: 10 }}
                        />
                        </View>
                    </View>
                    
          {/* student attendance */}
                    <View className="ml-5 mr-4 mt-4 rounded-lg overflow-hidden relative">
                        {/* Blue background with dots */}
                        <View className="bg-blue-500 w-full h-28 absolute top-0 left-0" />
                        <Image
                            source={require('../assets/images/student-attendance_bg.png')}
                            className="w-full h-4 absolute bottom-0 left-0 z-10"
                            resizeMode="cover"
                            fadeDuration={0}
                        />
                        {/* White box content (smaller) */}
                        <View className="flex-row items-center bg-white my-4 px-3 py-2 z-20">
                            {/* Left: Icon with gradient */}
                            <View className="w-13 h-13 justify-center items-center mr-4 relative">
                                <Image
                                    source={require('../assets/images/Student_attendance_gradient_bg.png')}
                                    className="w-12 h-12 absolute"
                                    resizeMode="contain"
                                />
                                <Image
                                    source={require('../assets/icons/student_attendance_icon.png')}
                                    className="w-8 h-8"
                                    resizeMode="contain"
                                />
                            </View>
                            {/* right side */}
                            <View className="flex-1 flex-col">
                                <Text className="text-gray-900 text-xs mb-1">
                                    Here, you can view all the details about student attendance, including the number of days present.
                                </Text>
                                <Pressable
                                    className="border border-blue-500 rounded py-2 items-center mt-1"
                                    onPress={() => {}}
                                >
                                    <Text className="text-base font-medium text-blue-500">
                                        Student Attendance
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>

        {/* About Status Section */}
                    <View className="rounded-lg border border-gray-300 bg-white px-3 py-3 ml-5 mr-4 mt-6">
                        {/* Top Row */}
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-lg font-semibold text-gray-800">About Status</Text>
                            <View className="border border-gray-400 rounded px-4 py-1 flex-row items-center bg-white">
                                <Text className="text-gray-700 mr-2">Assignment Status</Text>
                                <FontAwesome5 name="chevron-down" size={14} color="#6b7280" />
                            </View>
                        </View>
                        {/* Assignment Cards */}
                        {assignmentCards.map((item: { assignmentName: string; submissionDate: string; status: string }, idx: number) => (
                            <View key={idx} className="flex-row justify-between items-center bg-gray-100 border border-blue-300 rounded px-3 py-2 mb-3">
                                {/* Left: Assignment Info */}
                                <View>
                                    <Text className="text-gray-400 text-base mb-1">
                                        Assignment Name : <Text className="text-gray-800">{item.assignmentName}</Text>
                                    </Text>
                                    <Text className="text-gray-400 text-base">
                                        Submission Date : <Text className='text-gray-800'>{item.submissionDate}</Text>
                                    </Text>
                                </View>
                                {/* Right: Pending Badge */}
                                <View className="bg-orange-100 rounded px-3 py-1"
                                style={{top:-12, right:-6}}>
                                    <Text className="text-orange-500 font-semibold text-sm"
                                    > {item.status}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                                        
            </ScrollView>
            {/* bottom bar */}
            {/* <BottomBar/>q */}
            
        </View>
    );
};


export default Home_Screen;