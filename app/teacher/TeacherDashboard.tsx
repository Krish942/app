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
// import HorizontalScroll from '../../components/HorizontalScroll';
import Navbar from '../../app/components/NavBar';

// Mock HorizontalScroll component since it's commented out
const HorizontalScroll = ({ children }) => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 16 }}>
        {children}
    </ScrollView>
);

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

const Dashboard = () =>{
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
    
    const onChange = (event, selectedDate) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
            <Navbar/>
            <ScrollView>
                {/* Greeting row */}
                <View style={{ backgroundColor: '#3b82f6' }}>
                    <View style={{ 
                        flexDirection: 'row', 
                        alignItems: 'center', 
                        marginLeft: 28, 
                        marginTop: 12, 
                        marginBottom: 12 
                    }}>
                        <FontAwesome name="sun-o" size={20} color="#ffd800"/>
                        <Text style={{ fontSize: 14, color: 'white' }}> Good Morning, Aditya !</Text>
                        <View style={{
                            backgroundColor: '#3b82f6',
                            borderRadius: 4,
                            paddingHorizontal: 8,
                            height: 32,
                            borderWidth: 1,
                            borderColor: '#60a5fa',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginLeft: 80,
                            marginRight: 8,
                            bottom: 4,
                            flexDirection: 'row'
                        }}>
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
                            <Text style={{ marginLeft: 4, fontSize: 14, color: 'white' }}>Fri, July 12</Text>
                        </View>
                    </View>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                    <HorizontalScroll>
                        {stats.map((stat, idx) => (
                            <View
                                key={idx}
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: 8,
                                    padding: 12,
                                    marginRight: 12,
                                    minWidth: 150,
                                    alignItems: 'flex-start',
                                    borderWidth: 1,
                                    borderColor: '#60a5fa',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 1 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 2,
                                    elevation: 2
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    {stat.icon}
                                    <Text style={{ fontSize: 14, color: '#374151', marginLeft: 10, marginTop: 4 }}>{stat.title}</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginTop: 8, marginLeft: 36 }}>{stat.value}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8, marginLeft: 40 }}>
                                        {stat.growthIcon}
                                    </View>
                                </View>
                            </View>
                        ))}
                    </HorizontalScroll>
                </View>

                {/* Upcoming School Events */}
                <View style={{ 
                    flexDirection: 'row', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    marginTop: 16, 
                    marginHorizontal: 16, 
                    marginBottom: 12 
                }}>
                    <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827', marginLeft: 12 }}>Upcoming School Events</Text>
                </View>
                <HorizontalScroll>
                    {events.slice(0, 3).map((event, idx) => (
                        <View
                            key={idx}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: 8,
                                alignItems: 'flex-start',
                                marginBottom: 16,
                                marginRight: 20,
                                padding: 16,
                                borderWidth: 1,
                                borderColor: '#3b82f6'
                            }}
                        >
                            <View style={{ flexDirection: 'column', flex: 1, alignItems: 'center', justifyContent: 'space-between' }}>
                                <Text style={{ fontSize: 14, fontWeight: '600', color: '#1f2937' }}>{event.event}</Text>
                                <Text style={{ fontSize: 12, marginTop: 8 }}>{event.date}</Text>
                                <Text style={{ color: '#111827', fontSize: 14, marginTop: 12 }}>{event.description}</Text>
                                <Pressable style={{ backgroundColor: '#3b82f6', borderRadius: 4, paddingHorizontal: 20, paddingVertical: 8, marginTop: 12 }}>
                                    <Text style={{ color: 'white', fontSize: 14, fontWeight: '500', textAlign: 'center' }}>{event.button}</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))}
                </HorizontalScroll>

                {/* Top Student */}
                <View style={{ marginLeft: 20, marginTop: 4, marginBottom: 12 }}>
                  <Text style={{ color: '#1f2937', fontSize: 18, fontWeight: '600', marginBottom: 4, marginLeft: 8 }}>Top Student</Text>
                  <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      backgroundColor: 'white',
                      marginRight: 12,
                      borderRadius: 8,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.1,
                      shadowRadius: 2,
                      elevation: 1,
                      borderWidth: 1,
                      borderColor: '#e5e7eb',
                      padding: 16,
                      width: screenWidth - 30
                  }}>
                    {/* left portion - Circular Badge */}
                    <View style={{ 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        marginLeft: -15, 
                        marginTop: -10, 
                        marginBottom: 10, 
                        marginRight: 10 
                    }}>
                      {/* <Image
                        source={require('../../assets/images/TOP_student_class_of_2025.png')}
                        resizeMode='contain'
                        fadeDuration={1000}
                      /> */}
                    </View>
                    
                    {/* middle section - Text Content */}
                     <View style={{ flex: 1, flexDirection: 'column', marginLeft: 4 }}>
                       <Text style={{ fontSize: 14, color: '#374151', lineHeight: 16 }}>
                         Congratulations, <Text style={{ color: '#3b82f6', textDecorationLine: 'underline' }}>[Student Name]</Text> from Class
                         <Text style={{ color: '#3b82f6', textDecorationLine: 'underline' }}> [ClassName]!</Text> Your hard work
                       </Text>
                       <Text style={{ fontSize: 14, color: '#374151', lineHeight: 16, marginTop: 0 }}>
                          and dedication have paid off. Keep
                       </Text>
                       <Text style={{ fontSize: 14, color: '#374151', lineHeight: 16, marginTop: 0 }}>
                          striving for excellence!
                       </Text>
                     </View>
                    
                    {/* right side - Navigation Icon */}
                    <View>
                      <FontAwesome name="chevron-right" size={16} color="#6B7280" />
                    </View>
                  </View>
                </View>
                
                {/* My Performance */}
                <View style={{ 
                    marginTop: 12, 
                    borderWidth: 1, 
                    marginHorizontal: 12, 
                    marginLeft: 20, 
                    borderColor: '#3b82f6', 
                    borderRadius: 8, 
                    marginBottom: 4 
                }}>
                    <View style={{ 
                        borderBottomWidth: 1, 
                        flexDirection: 'row', 
                        alignItems: 'center', 
                        borderBottomColor: '#d1d5db', 
                        margin: 12 
                    }}>
                        <Text style={{ fontSize: 18, color: '#111827', fontWeight: '600', marginBottom: 8 }}>School Performance</Text>
                    </View>
                    <View style={{ flexDirection: 'column', justifyContent: 'flex-start', marginLeft: 16, marginTop: 8 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                            <View style={{ 
                                borderWidth: 1, 
                                borderColor: '#22c55e', 
                                borderRadius: 20, 
                                backgroundColor: '#22c55e', 
                                width: 20, 
                                height: 20 
                            }}/>
                            <Text style={{ color: '#6b7280', marginLeft: 8 }}>Teacher Training and Development</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                            <View style={{ 
                                borderWidth: 1, 
                                borderColor: '#ec4899', 
                                borderRadius: 20, 
                                backgroundColor: '#ec4899', 
                                width: 20, 
                                height: 20 
                            }}/>
                            <Text style={{ color: '#6b7280', marginLeft: 8 }}>Conductive Learning Environment</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 0 }}>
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
                <View style={{ marginLeft: 20, marginRight: 16, marginTop: 16, borderRadius: 8, overflow: 'hidden', position: 'relative' }}>
                    <View style={{ backgroundColor: '#3b82f6', width: '100%', height: 112, position: 'absolute', top: 0, left: 0 }} />
                    {/* <Image
                        source={require('../../assets/images/student-attendance_bg.png')}
                        style={{ width: '100%', height: 16, position: 'absolute', bottom: 0, left: 0, zIndex: 10 }}
                        resizeMode="cover"
                        fadeDuration={0}
                    /> */}
                    <View style={{ 
                        flexDirection: 'row', 
                        alignItems: 'center', 
                        backgroundColor: 'white', 
                        marginVertical: 16, 
                        paddingHorizontal: 12, 
                        paddingVertical: 8, 
                        zIndex: 20 
                    }}>
                        <View style={{ width: 52, height: 52, justifyContent: 'center', alignItems: 'center', marginRight: 16, position: 'relative' }}>
                            {/* <Image
                                source={require('../../assets/images/Student_attendance_gradient_bg.png')}
                                style={{ width: 48, height: 48, position: 'absolute' }}
                                resizeMode="contain"
                            />
                            <Image
                                source={require('../../assets/icons/student_attendance_icon.png')}
                                style={{ width: 32, height: 32 }}
                                resizeMode="contain"
                            /> */}
                        </View>
                        <View style={{ flex: 1, flexDirection: 'column' }}>
                            <Text style={{ color: '#111827', fontSize: 12, marginBottom: 4 }}>
                                Here, you can view all the details about student attendance, including the number of days present.
                            </Text>
                            <Pressable
                                style={{
                                    borderWidth: 1,
                                    borderColor: '#3b82f6',
                                    borderRadius: 4,
                                    paddingVertical: 8,
                                    alignItems: 'center',
                                    marginTop: 4
                                }}
                                onPress={() => router.push('/teacher/S_A_details')}
                            >
                                <Text style={{ fontSize: 16, fontWeight: '500', color: '#3b82f6' }}>
                                    Student Attendance
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                {/* Class Statistics Section */}
                <View style={{ marginTop: 24, marginLeft: 20, marginHorizontal: 16 }}>
                    <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginLeft: 4, marginBottom: 16 }}>Class Statistics</Text>
                    {classStats.map((stat, index) => (
                        <View key={index} style={{
                            backgroundColor: 'white',
                            borderWidth: 1,
                            borderColor: '#3b82f6',
                            borderRadius: 8,
                            overflow: 'hidden',
                            marginBottom: 12,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}>
                            <Image
                                source={{ uri: stat.image }}
                                style={{ width: 48, height: 48, borderRadius: 24, marginRight: 16, marginLeft: 16 }}
                            />
                            <View style={{ flex: 1, paddingVertical: 16 }}>
                                <Text style={{ color: '#1f2937', fontWeight: '500', fontSize: 16 }}>{stat.title}</Text>
                            </View>
                            <View 
                                style={{ 
                                    paddingHorizontal: 16, 
                                    paddingVertical: 16, 
                                    backgroundColor: '#3b82f6',
                                    borderTopRightRadius: 0, 
                                    borderBottomRightRadius: 0,
                                    width: 80,
                                    alignItems: 'center'
                                }}
                            >
                                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 20 }}>{stat.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Class Progress Section */}
                <View style={{ marginTop: 24, marginHorizontal: 16 }}>
                    <View style={{ backgroundColor: 'white', borderRadius: 8, borderWidth: 1, borderColor: '#9ca3af', padding: 16 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                            <Image
                                source={{ uri: 'https://randomuser.me/api/portraits/women/4.jpg' }}
                                style={{ width: 48, height: 48, borderRadius: 24, marginRight: 16 }}
                            />
                            <View style={{ flex: 1 }}>
                                <Text style={{ color: '#1f2937', fontSize: 18 }}>Class Progress</Text>
                            </View>
                        </View>
                        <View style={{ backgroundColor: '#e5e7eb', borderRadius: 20, height: 8, marginBottom: 8 }}>
                            <View style={{ backgroundColor: '#3b82f6', borderRadius: 20, height: 8, width: '2%' }} />
                        </View>
                        <Text style={{ color: '#6b7280', fontSize: 14 }}>0.27% of the Progress</Text>
                    </View>
                </View>

                {/* Struggling & Excelling Section */}
                <View style={{ marginTop: 24, marginHorizontal: 16, marginBottom: 24 }}>
                    <Text style={{ fontSize: 20, marginLeft: 8, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>Struggling & Excelling</Text>
                    <View style={{ backgroundColor: 'white', borderRadius: 8, borderColor: '#9ca3af', padding: 16 }}>
                        <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>Top 2 Excellent Struggling</Text>
                        {studentList.map((student, index) => (
                            <View key={index} style={{
                                flexDirection: 'row',
                                borderWidth: 1,
                                backgroundColor: '#e5e7eb',
                                borderColor: '#3b82f6',
                                padding: 8,
                                borderRadius: 8,
                                alignItems: 'center',
                                marginBottom: 16
                            }}>
                                <Image
                                    source={{ uri: student.image }}
                                    style={{ width: 48, height: 48, borderRadius: 24, marginRight: 16 }}
                                />
                                <View style={{ flex: 1 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: '600' }}>{student.name}</Text>
                                    <Text style={{ color: '#6b7280', fontSize: 14 }}>{student.subjects}</Text>
                                </View>
                                <Pressable style={{ backgroundColor: '#3b82f6', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 4 }}>
                                    <Text style={{ color: 'white', fontWeight: '500' }}>View</Text>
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