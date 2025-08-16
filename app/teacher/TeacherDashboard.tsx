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
import HorizontalScroll from '../../components/HorizontalScroll';
import Navbar from '../../components/Navbar';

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


const classStats = [
    {
        image: 'https://randomuser.me/api/portraits/women/1.jpg',
        title: 'Total Students',
        value: '10000',
        bgColor: '#3B82F6'
    },
    {
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        title: 'Excellent Students',
        value: '100',
        bgColor: '#3B82F6'
    },
    {
        image: 'https://randomuser.me/api/portraits/women/2.jpg',
        title: 'Struggling Students',
        value: '1000',
        bgColor: '#f59e0b'
    }
];

const studentList = [
    {
        image: 'https://randomuser.me/api/portraits/women/3.jpg',
        name: 'Student Name',
        subjects: 'MS, EXCEL, POWER POINT'
    },
    {
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
        name: 'Student Name',
        subjects: 'MS, EXCEL, POWER POINT'
    }
];

const screenWidth = Dimensions.get('window').width;
const graphdata = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
        {
            data: [0, 0, 0, 0, 0, 0],
            color: (opacity = 1) => `rgba(34,197,94,${opacity})`,
            strokeWidth: 2,
        },
    ],
};

const Dashboard: React.FC = () =>{
    const [modalVisible, setModalVisible] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const router = useRouter();
    const navigation = useNavigation();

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
    
    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>
            <ScrollView>
                {/* Greeting row */}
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
                    <HorizontalScroll>
                        {stats.map((stat, idx) => (
                            <View
                                key={idx}
                                className="bg-white rounded p-3 mr-3 min-w-[150px] items-start border border-blue-400 shadow"
                            >
                                <View className="flex-row items-center ">
                                    {stat.icon}
                                    <Text className="text-xm text-gray-700 ml-2.5 mt-1">{stat.title}</Text>
                                </View>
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

                {/* Upcoming School Events */}
                <View className='flex-row justify-between items-center mt-4 mx-4 mb-3'>
                    <Text className='text-lg font-semibold text-gray-900 ml-3'>Upcoming School Events</Text>
                </View>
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
                                <Pressable className='bg-blue-500 rounded px-5 py-2 mt-3'>
                                    <Text className='text-white text-sm font-medium text-center'>{event.button}</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))}
                </HorizontalScroll>
{/* Top Student */}
                <View className='ml-5 mt-1 mb-3'>
                  <Text className='text-gray-800 text-lg font-semibold mb-1 ml-2' >Top Student</Text>
                  <View className='flex-row items-center bg-white mr-3 rounded-lg shadow-sm border border-gray-200 p-4'
                   style={{width: screenWidth - 30}}>
                    {/* left portion - Circular Badge */}
                    <View className='justify-center items-center' style={{ marginLeft: -15, marginTop: -10, marginBottom: 10 , marginRight: 10}}>
                      <Image
                        source={require('../../assets/images/TOP_student_class_of_2025.png')}
                        resizeMode='contain'
                        // style={{ width: 74.94, height: 76.57 }}
                        fadeDuration={1000}
                      />
                    </View>
                    
                    {/* middle section - Text Content */}
                     <View className='flex-1 flex-col ml-1'>
                       <Text className='text-sm text-gray-700 leading-4'>
                         Congratulations, <Text className='text-blue-500 underline'>[Student Name]</Text> from Class
                         <Text className='text-blue-500 underline'> [ClassName]!</Text> Your hard work
                       </Text>
                       <Text className='text-sm text-gray-700 leading-4 mt-0'>
                          and dedication have paid off. Keep
                       </Text>
                       <Text className='text-sm text-gray-700 leading-4 mt-0'>
                          striving for excellence!
                       </Text>
                     </View>
                    
                    {/* right side - Navigation Icon */}
                    <View className=''>
                      <FontAwesome name="chevron-right" size={16} color="#6B7280" />
                    </View>
                  </View>
                </View>
                

                {/* My Performance */}
                <View className='mt-3 border mx-3 ml-5 border-blue-500 rounded bottom-1'>
                    <View className='border-b flex-row items-center border-b-gray-300 m-3'>
                        <Text className='text-lg text-gray-900 font-semibold mb-2'>School Performance</Text>
                    </View>
                    <View className='flex-col justify-start ml-4 mt-2'>
                        <View className='flex-row items-center mb-2'>
                            <View className='border border-green-500 rounded-full bg-green-500 w-5 h-5'/>
                            <Text className='text-gray-500 ml-2'>Teacher Training and Development</Text>
                        </View>
                        <View className='flex-row items-center mb-2'>
                            <View className='border border-pink-500 rounded-full bg-pink-500 w-5 h-5'/>
                            <Text className='text-gray-500 ml-2'>Conductive Learning Environment</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center',marginLeft: 0 }}>
                        <View style={{ width: 1, height: 220, backgroundColor: '#bdbdbd', marginRight: 3, borderRadius: 2 }} />
                        <LineChart
                            data={graphdata}
                            width={screenWidth - 30}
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
                                    stroke: "transparent",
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
                
                {/* Student Attendance */}
                <View className="ml-5 mr-4 mt-4 rounded-lg overflow-hidden relative">
                    <View className="bg-blue-500 w-full h-28 absolute top-0 left-0" />
                    <Image
                        source={require('../../assets/images/student-attendance_bg.png')}
                        className="w-full h-4 absolute bottom-0 left-0 z-10"
                        resizeMode="cover"
                        fadeDuration={0}
                    />
                    <View className="flex-row items-center bg-white my-4 px-3 py-2 z-20">
                        <View className="w-13 h-13 justify-center items-center mr-4 relative">
                            <Image
                                source={require('../../assets/images/Student_attendance_gradient_bg.png')}
                                className="w-12 h-12 absolute"
                                resizeMode="contain"
                            />
                            <Image
                                source={require('../../assets/icons/student_attendance_icon.png')}
                                className="w-8 h-8"
                                resizeMode="contain"
                            />
                        </View>
                        <View className="flex-1 flex-col">
                            <Text className="text-gray-900 text-xs mb-1">
                                Here, you can view all the details about student attendance, including the number of days present.
                            </Text>
                            <Pressable
                                className="border border-blue-500 rounded py-2 items-center mt-1"
                                onPress={() => router.push('/teacher/S_A_details')}
                            >
                                <Text className="text-base font-medium text-blue-500">
                                    Student Attendance
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                {/* Class Statistics Section */}
                <View className="mt-6 ml-5 mx-4">
                    <Text className="text-lg font-semibold text-gray-800 ml-1 mb-4">Class Statistics</Text>
                    {classStats.map((stat, index) => (
                        <View key={index} className="bg-white border border-blue-500 rounded overflow-hidden mb-3 flex-row items-center">
                            <Image
                                source={{ uri: stat.image }}
                                className="w-12 h-12 rounded-full mr-4 ml-4"
                            />
                            <View className="flex-1 py-4">
                                <Text className="text-gray-800 font-medium text-base">{stat.title}</Text>
                            </View>
                            <View 
                                className="px-4 py-4 bg-blue-500"
                                style={{ 
                                    borderTopRightRadius: 0, 
                                    borderBottomRightRadius: 0,
                                    width: 80,
                                    alignItems: 'center'
                                }}
                            >
                                <Text className="text-white font-bold text-xl">{stat.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Class Progress Section */}
                <View className="mt-6 mx-4">
                    <View className="bg-white rounded border border-gray-400 p-4">
                        <View className="flex-row items-center mb-4">
                            <Image
                                source={{ uri: 'https://randomuser.me/api/portraits/women/4.jpg' }}
                                className="w-12 h-12 rounded-full mr-4"
                            />
                            <View className="flex-1">
                                <Text className="text-gray-800 text-lg">Class Progress</Text>
                            </View>
                        </View>
                        <View className="bg-gray-200 rounded-full h-2 mb-2">
                            <View className="bg-blue-500 rounded-full h-2" style={{ width: '2%' }} />
                        </View>
                        <Text className="text-gray-600 text-sm">0.27% of the Progress</Text>
                    </View>
                </View>

                {/* Struggling & Excelling Section */}
                <View className="mt-6 mx-4 mb-6">
                    <Text className="text-xl ml-2 font-semibold text-gray-800 mb-4">Struggling & Excelling</Text>
                    <View className="bg-white rounded border-gray-400 p-4">
                        <Text className="text-lg font-semibold text-gray-800 mb-4">Top 2 Excellent Struggling</Text>
                        {studentList.map((student, index) => (
                            <View key={index} className="flex-row border bg-gray-200 border-blue-500 p-2 rounded items-center mb-4">
                                <Image
                                    source={{ uri: student.image }}
                                    className="w-12 h-12 rounded-full mr-4"
                                />
                                <View className="flex-1">
                                    <Text className="text-gray-800 font-semibold">{student.name}</Text>
                                    <Text className="text-gray-600 text-sm">{student.subjects}</Text>
                                </View>
                                <Pressable className="bg-blue-500 px-4 py-2 rounded">
                                    <Text className="text-white font-medium">View</Text>
                                </Pressable>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default Dashboard;