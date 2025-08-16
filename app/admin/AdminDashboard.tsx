import React, { useState, useEffect } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Dimensions} from 'react-native';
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

// Class Statistics Data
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

// Struggling & Excelling Students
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

const AdminDashboard: React.FC = () =>{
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
                

                {/* Top Students Section */}
                <View className="ml-5 mt-1 mb-3 mr-3">
                <View className="flex-row items-center justify-between mb-4">
                    <Text className="text-lg font-semibold text-gray-800">Top Students</Text>
                    <Pressable className="flex-row items-center bg-white px-3 py-2 rounded-lg border border-gray-200">
                    <Text className="text-sm text-gray-600 mr-2">Top Students</Text>
                    <FontAwesome name="chevron-down" size={12} color="#666" />
                    </Pressable>
                </View>
                
                <View className="flex-row items-center">
                    <Pressable className="mr-2">
                    <FontAwesome name="chevron-left" size={16} color="#666" />
                    </Pressable>
                    
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-1">
                    <View className="flex-row gap-3">
                        {[1, 2, 3].map((item) => (
                        <View key={item} className="bg-white rounded-lg p-3 border border-gray-200 w-40">
                            <View className='bg-blue-300 px-2 py-2 rounded mb-2'>
                            <View className="flex-row items-center justify-between mb-2">
                            <View className="flex-row items-center">
                                <Image 
                                source={{ uri: 'https://randomuser.me/api/portraits/women/2.jpg' }}
                                className="w-8 h-8 rounded-full mr-2"
                                />
                                <Text className="text-sm font-medium text-gray-800">Preethi</Text>
                            </View>
                            <FontAwesome name="star" size={16} color="#3B82F6" />
                            </View>
                            <Text className="text-xs text-gray-500">8th Std | 25-02-2025</Text>
                            </View>
                        </View>
                        ))}
                    </View>
                    </ScrollView>
                    
                    <Pressable className="ml-3">
                    <FontAwesome name="chevron-right" size={16} color="#666" />
                    </Pressable>
                </View>
                </View>

        {/* Teachers Details Section */}
        <View className="ml-5 mt-1 mb-3 mr-3">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-semibold text-gray-800">Teachers Details</Text>
            <Pressable>
              <Text className="text-sm text-blue-600">View more</Text>
            </Pressable>
          </View>
          
          <View className="bg-white rounded-lg border border-gray-200">
            {[1, 2].map((item, index) => (
              <View key={item}>
                <View className="p-4">
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-sm font-medium text-gray-800">Jay Kumar Rajak</Text>
                    <Text className="text-sm text-gray-600">Account</Text>
                  </View>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-gray-500">US001 | PG</Text>
                    <Text className="text-sm font-medium text-gray-800">₹50,000</Text>
                  </View>
                </View>
                {index === 0 && <View className="h-px bg-gray-200 mx-4" />}
              </View>
            ))}
          </View>
        </View>

        {/* Fee Unpaid Student List Section */}
        <View className="ml-5 mt-1 mb-3 mr-3">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-semibold text-gray-800">Fee Unpaid Student List</Text>
            <Pressable>
              <Text className="text-sm text-blue-600">View more</Text>
            </Pressable>
          </View>
          
          <View className="bg-white rounded-lg border border-gray-200">
            {[1, 2, 3].map((item, index) => (
              <View key={item}>
                <View className="p-4 bg-blue-50">
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-sm font-medium text-gray-800">Jay Kumar Rajak</Text>
                    <Pressable className="bg-blue-600 px-3 py-1 rounded">
                      <Text className="text-xs text-white font-medium">PDF</Text>
                    </Pressable>
                  </View>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-gray-500">US001 | 1st class</Text>
                    <Text className="text-sm font-medium text-gray-800">₹5000</Text>
                  </View>
                </View>
                {index < 2 && <View className="h-px bg-gray-200" />}
              </View>
            ))}
          </View>
        </View>
            </ScrollView>
        </View>
    );
};

export default AdminDashboard;