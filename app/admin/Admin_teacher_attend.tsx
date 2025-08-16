import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable,TextInput, Modal, Dimensions} from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';

const Admin_teacher_attend = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [date, setDate] = useState(new Date());
    const [selectedTeachers, setSelectedTeachers] = useState<number[]>([]);
    const [showModal, setShowModal] = useState(false);

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    const teachers = [
    {
      id: 0,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 1,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 2,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 3,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 4,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 5,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
    {
      id: 6,
      name: "Bala Kumar",
      gender: "Male",
      teacherId: "316606",
      date: "14-08-2002",
      phone: "9999999999",
      status: "Present",
    },
  ];

    const toggleTeacherSelection = (teacherId: number) => {
        setSelectedTeachers((prev) =>
        prev.includes(teacherId) ? prev.filter((id) => id !== teacherId) : [...prev, teacherId],
        )
    }

    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/admin/AdminDashboard')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>

                    <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center mr-2 bottom-1 flex-row"
                    style={{marginLeft:218}}>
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
            {/* Content goes here */}
            <Text className="text-lg font-semibold text-gray-800 ml-6 mt-3">Teacher Attendance Details</Text>

            {/* Attendance Count */}
            <Text className="text-sm text-gray-600 ml-6 mb-3 mt-3">Attendance: 123</Text>

            {/* Search Bar */}
            <View className="flex-row items-center p-4 ml-1 mb-1">
                <View className="flex-1 flex-row items-center border border-gray-300 bg-white rounded-lg px-3 mr-2">
                <Text className="text-gray-400 mr-2">🔍</Text>
                <TextInput
                    className="flex-1 text-gray-700"
                    placeholder="Search..."
                    value={searchText}
                    onChangeText={setSearchText}
                    placeholderTextColor="#9CA3AF"
                />
                </View>
                <Pressable onPress={()=> setShowModal(true)}>
                <Text className="text-blue-500 font-medium">Access Provider</Text>
                </Pressable>
            </View>

            {/* Teacher List */}
            <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
                {teachers.map((teacher) => (
                <Pressable
                    key={teacher.id}
                    onPress={() => toggleTeacherSelection(teacher.id)}
                    className={`bg-white rounded-lg p-4 mb-3 flex-row items-center ${
                    selectedTeachers.includes(teacher.id) ? "border-2 border-blue-500" : "border border-gray-200"
                    }`}
                >
                    {/* Checkbox */}
                    <View
                    className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                        selectedTeachers.includes(teacher.id) ? "bg-blue-500 border-blue-500" : "border-gray-300"
                    }`}
                    >
                    {selectedTeachers.includes(teacher.id) && <Text className="text-white text-xs font-bold">✓</Text>}
                    </View>

                    {/* Teacher Info */}
                    <View className="flex-1">
                    <View className="flex-row items-center justify-between mb-1">
                        <Pressable onPress={() => router.push('/admin/Admin_teacher_details')}>
                        <Text className="text-blue-600 font-medium">{teacher.name}</Text>
                        </Pressable>
                        <Text style={{marginLeft:-100}}>|</Text>
                        <Text className='text-gray-800' style={{marginLeft:-105}}> {teacher.gender}</Text>
                        <Text className="text-gray-600 text-sm">{teacher.teacherId}</Text>
                    </View>
                    <View className="flex-row items-center justify-between">
                        <Text className="text-gray-500 text-sm">
                        {teacher.date} | {teacher.phone}
                        </Text>
                        <Text className="text-green-600 font-medium text-sm">{teacher.status}</Text>
                    </View>
                    </View>
                </Pressable>
                ))}
            </ScrollView>
            <Modal
               visible={showModal}
                transparent={true}
                animationType="fade"
                        onRequestClose={() => setShowModal(false)} 
                      >
                        <Pressable
                          className="flex-1 items-center justify-center"
                          style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                          onPress={() => setShowModal(false)}
                        >
                          <View
                                                  className='bg-white  items-center rounded-lg'
                                                  style={{ width: 300, height: 150 }}
                                                  onStartShouldSetResponder={() => true}
                                              >
                                                  {/* Close Button */}
                                                  <Pressable 
                                                      onPress={() => setShowModal(false)}
                                                      className="absolute top-3 right-3"
                                                  >
                                                      <FontAwesome5 name="times" size={16} color="#6B7280" />
                                                  </Pressable>
                                                  <View className='flex-col items-center justify-center m-6 p-6' style={{ width: 280 }}>
                                                      {/* Success Icon */}
                                                      <View className="w-14 h-14 bg-blue-500 rounded-full items-center justify-center mb-4">
                                                          <FontAwesome5 name="check" size={24} color="#ffffff" />
                                                      </View>
                                                      {/* Success Message */}
                                                      <Text className="text-gray-800 text-center text-lg">
                                                          Access Provided successfully
                                                      </Text>
                                                      <Text className="text-gray-800 text-center mb-4 text-lg">
                                                          for the Teachers
                                                      </Text>
                                                  </View>
                                              </View>
                                          </Pressable>
                                      </Modal>
        </View>
    );
}

export default Admin_teacher_attend;