import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Modal,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';

const HostelManagementDashboard = () => {
  const [searchText, setSearchText] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Sample student data
  const students = Array(5).fill({}).map((_, index) => ({
    id: index + 1,
    name: "Student Name",
    class: "Class I",
    fatherName: "Father name",
    contact: "Contact Number",
    room: "Single Room",
    floor: "1st floor",
    direction: "North",
    amount: "₹ 1000"
  }));

  type Student = {
    id: number;
    name: string;
    class: string;
    fatherName: string;
    contact: string;
    room: string;
    floor: string;
    direction: string;
    amount: string;
  };

  const StudentCard = ({ student }: { student: Student }) => (
    <View className="bg-white mx-4 mb-3 rounded-lg shadow-sm border border-gray-100">
      <View className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1">
            <Text className="text-base font-medium text-gray-900 mb-1">
              {student.name} | {student.class}
            </Text>
            <Text className="text-sm text-gray-600">
              {student.fatherName} | {student.contact}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity 
              className="w-8 h-8 bg-blue-500 rounded items-center justify-center"
              onPress={() => {
                setSelectedStudent(student);
                setShowEditModal(true);
              }}
            >
              <Feather name="edit-2" size={16} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="w-8 h-8 bg-red-500 rounded items-center justify-center">
              <Feather name="trash-2" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View className="flex-row justify-between mt-3">
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{student.room}</Text>
          </View>
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{student.floor}</Text>
          </View>
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{student.direction}</Text>
          </View>
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700 font-medium">{student.amount}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50 w-full">
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />
      
      {/* Header */}
      <View style={{ backgroundColor: '#007BFF' }} className="px-4 pb-4">
        {/* Status Bar */}
        <View className="flex-row justify-between items-center pt-2 pb-3">
          <Text className="text-white font-semibold text-base">9:41</Text>
          <View className="flex-row items-center gap-1">
            <View className="flex-row gap-0.5">
              <View className="w-1 h-1 bg-white rounded-full" />
              <View className="w-1 h-1.5 bg-white rounded-full" />
              <View className="w-1 h-2 bg-white rounded-full" />
              <View className="w-1 h-2.5 bg-white rounded-full" />
            </View>
            <Feather name="wifi" size={14} color="white" />
            <View className="w-6 h-3 border border-white rounded-sm">
              <View className="w-full h-full bg-white rounded-sm" />
            </View>
          </View>
        </View>

        {/* Navigation */}
        <View className="flex-row justify-between items-center pb-2">
          <View className="flex-row items-center gap-3">
            <View className="gap-1">
              <View className="w-4 h-0.5 bg-white" />
              <View className="w-4 h-0.5 bg-white" />
              <View className="w-4 h-0.5 bg-white" />
            </View>
            <Text className="text-white text-lg font-medium">Dashboard</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Feather name="refresh-cw" size={20} color="white" />
            <View className="w-8 h-8 bg-orange-500 rounded-full" />
          </View>
        </View>

        {/* Back and Filter */}
        <View className="flex-row justify-between items-center pt-2">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center gap-2 bg-blue-600 px-2 py-1 rounded">
            <Feather name="users" size={14} color="white" />
            <Text className="text-white text-sm">Faculty 2</Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 bg-gray-50">
        {/* Title and Search Section */}
        <View className="px-4 py-4 bg-gray-100">
          <Text className="text-lg font-semibold text-gray-900 mb-1">Hostel Management</Text>
          <Text className="text-sm text-gray-600 mb-4">Total Students : 1234</Text>
          
          {/* Search and Filter */}
          <View className="flex-row items-center gap-3">
            <View className="flex-1 flex-row items-center bg-white rounded px-3  border border-blue-500">
              <Feather name="search" size={16} color="#007BFF" />
              <TextInput
                className="flex-1 ml-2 text-sm text-gray-700"
                placeholder="Search..."
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            <TouchableOpacity className="flex-row items-center gap-1 border border-blue-500 py-3 mx-2 px-3 rounded">
              <MaterialIcons name="filter-list" size={18} color="#333" />
              <Text className="text-sm text-gray-700">Filter</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Student List */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {students.map((student, index) => (
            <StudentCard key={index} student={student} />
          ))}
          
          {/* Pagination */}
          <View className="flex-row justify-center items-center py-6">
            <Text className="text-sm text-gray-500 mr-4">Page 1 of 5</Text>
            <TouchableOpacity>
              <Feather name="chevron-right" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* Edit Modal */}
      <Modal
        visible={showEditModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowEditModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center px-4">
          <View className="bg-white rounded-lg w-full max-w-sm">
            {/* Modal Header */}
            <View className="flex-row justify-between items-center p-4 border-b border-gray-100">
              <Text className="text-lg font-semibold text-gray-900">Hostel</Text>
              <TouchableOpacity onPress={() => setShowEditModal(false)}>
                <Feather name="x" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            {/* Modal Content */}
            <View className="p-4">
              {/* Types of Room */}
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">Types of Room*</Text>
                <View className="border border-gray-200 rounded px-3 py-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-700">Single</Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </View>
                </View>
              </View>

              {/* Floor */}
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">Floor*</Text>
                <View className="border border-gray-200 rounded px-3 py-">
                  <TextInput
                    className="text-gray-700"
                    placeholder=""
                  />
                </View>
              </View>

              {/* Zone 1 */}
              <View className="mb-4">
                <Text className="text-sm font-medium text-gray-700 mb-2">Zone*</Text>
                <View className="border border-gray-200 rounded px-3 py-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-700">North</Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </View>
                </View>
              </View>

              {/* Zone 2 */}
              <View className="mb-6">
                <Text className="text-sm font-medium text-gray-700 mb-2">Zone*</Text>
                <View className="border border-gray-200 rounded px-3 py-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-700">North</Text>
                    <Feather name="chevron-down" size={16} color="#666" />
                  </View>
                </View>
              </View>

              {/* Update Button */}
              <TouchableOpacity 
                className="bg-blue-500 py-3 rounded-lg"
                onPress={() => setShowEditModal(false)}
              >
                <Text className="text-white text-center font-medium">Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default HostelManagementDashboard;