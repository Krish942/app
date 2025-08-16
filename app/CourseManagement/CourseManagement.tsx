import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
} from 'react-native';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Image } from 'react-native';
import { Link } from 'expo-router';

export default function CourseManagement() {
  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courses = [
    {
      courseName: 'Course Name',
      instructorName: '',
      courseCode: '',
      classDays: '',
      startDate: '',
      endDate: '',
      time: '10:00 AM'
    },
    {
      courseName: '',
      instructorName: '',
      courseCode: '',
      classDays: 'Class Days',
      startDate: '',
      endDate: '',
      time: '10:00 AM'
    },
    {
      courseName: '',
      instructorName: '',
      courseCode: '',
      classDays: 'Class Days',
      startDate: '',
      endDate: '',
      time: '10:00 AM'
    },
    {
      courseName: '',
      instructorName: '',
      courseCode: '',
      classDays: 'Class Days',
      startDate: '',
      endDate: '',
      time: '10:00 AM'
    },
    {
      courseName: '',
      instructorName: '',
      courseCode: '',
      classDays: 'Class Days',
      startDate: '',
      endDate: '',
      time: '10:00 AM'
    }
  ];

  const handleCourseNamePress = (course) => {
    setSelectedCourse(course);
    setModalVisible(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar barStyle="light-content" backgroundColor="#2563eb" />
      
      {/* Header */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        {/* Row 1: Menu + Dashboard + Bell + Profile */}
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }}
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        {/* Row 2: Back + Export/Download/Plus */}
        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Import</Text>
            </TouchableOpacity>
            <Link href="AddCourse/AddCourse" className="border border-white p-2 rounded mr-2">

              <Feather name="plus" size={16} color="white" />
          
            </Link>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Course Management Section */}
        <View className="bg-white mx-4 mt-4 rounded-lg shadow-sm">
          <View className="p-4 border-b border-gray-100">
            <Text className="text-gray-800 font-medium text-base mb-3">Course Management</Text>
            
            {/* Search Bar */}
            <View className="flex-row items-center bg-white rounded px-3 border border-gray-300 mb-4">
              <Feather name="search" size={16} color="#666" />
              <TextInput
                className="flex-1 ml-2 text-sm text-gray-700"
                placeholder="Search..."
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            
            <Text className="text-gray-600 text-sm mt-3">Total User: 1</Text>
          </View>

          {/* Course List */}
          <View className="p-4">
            {courses.map((course, index) => (
              <View
                key={index}
                className="bg-white p-3 rounded-lg shadow-md mb-4 border border-gray-200"
              >
                {/* Row 1: Title & Buttons */}
                <View className="flex-row justify-between items-center">
                  <View className="flex-row flex-wrap items-center flex-1">
                    <TouchableOpacity onPress={() => handleCourseNamePress(course)}>
                      <Text className="text-blue-600 text-sm font-semibold mr-2" style={{ marginRight: 8 }}>
                        {course.courseName || 'Course Name'}
                      </Text>
                    </TouchableOpacity>
                    <Text className="text-gray-700 text-sm mr-2">
                      {course.instructorName || 'Instructor Name'}
                    </Text>
                  </View>
                  <View className="flex-row justify-end" style={{ marginRight: 8, marginBottom: -8, marginTop: 18 }}>
                    <TouchableOpacity className="w-6 h-6 bg-blue-500 rounded items-center justify-center mr-2" style={{ marginRight: 8, marginBottom: -8 }}>
                      <Feather name="edit-2" size={12} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-6 h-6 bg-red-500 rounded items-center justify-center">
                      <Feather name="trash-2" size={12} color="white" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Row 2: Class Days */}
                <Text className="text-gray-600 text-sm">
                  {course.classDays || 'Class Days'}
                </Text>

                {/* Row 3: Dates & Time */}
                <View className="flex-row items-center border border-gray-300 rounded mt-2 overflow-hidden">
                  <View className="flex-1 px-3 py-2 border-r border-gray-300">
                    <Text className="text-gray-600 text-sm">{course.startDate || 'StartDate'}</Text>
                  </View>
                  <View className="flex-1 px-3 py-2 border-r border-gray-300">
                    <Text className="text-gray-600 text-sm">{course.endDate || 'EndDate'}</Text>
                  </View>
                  <View className="px-3 py-2">
                    <Text className="text-gray-600 text-sm">{course.time}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Pagination */}
        <View className="flex-row justify-center items-center py-6 space-x-4">
          <Text className="text-gray-600 text-sm">Page 1 of 5</Text>
          <TouchableOpacity>
            <Ionicons name="chevron-forward" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Course Details Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#007BFF26' }}>
          <StatusBar barStyle="light-content" backgroundColor="#007BFF" />
          
          {/* Modal Header */}
          <View style={{ backgroundColor: '#007BFF', paddingBottom: 12 }}>
            {/* Row 1: Menu + Dashboard + Bell + Profile */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Feather name="menu" size={20} color="white" />
                <Text style={{ color: 'white', fontSize: 18, fontWeight: '500', marginLeft: 8 }}>Dashboard</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MaterialIcons name="notifications-none" size={22} color="white" />
                <Image
                  source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }}
                  style={{ width: 28, height: 28, borderRadius: 14, marginLeft: 12 }}
                />
              </View>
            </View>

            {/* Row 2: Back + Add Live Class */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: 12 }}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="chevron-left" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={{ backgroundColor: 'white', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 }}>
                <Text style={{ color: '#007BFF', fontSize: 14, fontWeight: '500' }}>Add Live Class</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Course Details with background #007BFF26 */}
          <View style={{ backgroundColor: '#007BFF26', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 16, fontWeight: '500', color: '#374151' }}>Course Details</Text>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity style={{ width: 32, height: 32, backgroundColor: '#3B82F6', borderRadius: 4, alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                  <Feather name="edit-2" size={16} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={{ width: 32, height: 32, backgroundColor: '#EF4444', borderRadius: 4, alignItems: 'center', justifyContent: 'center' }}>
                  <Feather name="trash-2" size={16} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Course Details Content */}
          <ScrollView style={{ flex: 1, backgroundColor: '#007BFF26' }}>
            <View style={{ backgroundColor: 'white', marginHorizontal: 16, borderRadius: 8, overflow: 'hidden' }}>
              {/* Course Details List */}
              <View style={{ paddingHorizontal: 16 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Course Name</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>59248</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Course Code</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>789456</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Course Description</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>Abhinav kumar</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Instruction Name</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>8</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Instruction Email</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>Male</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Start Date</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>Indian</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>End Date</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>Hindi</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Class Time</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>29-05-2024</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Materials</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>Hindu</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Course Objectives</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>A+</Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 }}>
                  <Text style={{ fontSize: 14, color: '#6B7280', flex: 1 }}>Online Resource</Text>
                  <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827', textAlign: 'right' }}>898745847235478</Text>
                </View>
              </View>
            </View>
            
            {/* Bottom space */}
            <View style={{ height: 40 }} />
          </ScrollView>
          
          {/* Bottom indicator like in your image */}
          <View style={{ alignItems: 'center', paddingBottom: 12, backgroundColor: '#007BFF26' }}>
            <View style={{ width: 134, height: 5, backgroundColor: '#374151', borderRadius: 2.5 }} />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}