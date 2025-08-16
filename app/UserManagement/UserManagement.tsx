import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const UserManagementDashboard = () => {
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Students');

  // Sample data
  const studentsData = Array(6).fill().map((_, index) => ({
    id: index + 1,
    name: "Abhinav Kumar",
    standard: "Subject",
    gender: "Male",
    date: "14-08-2002",
    contact: "123456789012",
    fatherName: "Father Name",
    userCode: "ID",
    type: "Students"
  }));

  const teachersData = Array(4).fill().map((_, index) => ({
    id: index + 1,
    name: "Priya Sharma",
    standard: "Mathematics",
    gender: "Female",
    date: "15-05-1985",
    contact: "987654321098",
    fatherName: "Teacher Qualification",
    userCode: "T" + (index + 1).toString().padStart(3, '0'),
    type: "Teachers"
  }));

  const staffsData = Array(3).fill().map((_, index) => ({
    id: index + 1,
    name: "Rajesh Singh",
    standard: "Admin",
    gender: "Male",
    date: "20-12-1990",
    contact: "456789123456",
    fatherName: "Staff Department",
    userCode: "S" + (index + 1).toString().padStart(3, '0'),
    type: "Staffs"
  }));

  const getCurrentUsers = () => {
    switch (activeTab) {
      case 'Teachers':
        return teachersData;
      case 'Staffs':
        return staffsData;
      default:
        return studentsData;
    }
  };

  const filteredUsers = getCurrentUsers().filter(user =>
    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
    user.standard.toLowerCase().includes(searchText.toLowerCase())
  );

  const UserCard = ({ user }) => (
    <View className="bg-white mx-4 mb-3 rounded-md border border-gray-200 px-3 py-2" >
      <View className="flex-row justify-between items-center" >
        <View className="flex-1">
          <Text className="text-blue-600 text-[13px] font-medium">
            {user.name} | {user.standard} | {user.gender}
          </Text>
          <Text className="text-gray-600 text-xs mt-4" style={{ marginBottom: -25 }}>
            {user.date} | {user.contact} | {user.fatherName}
          </Text>
        </View>
        <Text className="text-gray-900 text-[12px] ml-2">{user.userCode}</Text>
      </View>
      <View className="flex-row justify-end mt-2">
        <TouchableOpacity className="w-6 h-6 bg-blue-500 rounded items-center justify-center mr-2">
          <Feather name="edit-2" size={12} color="white" />
        </TouchableOpacity>
        <TouchableOpacity className="w-6 h-6 bg-red-500 rounded items-center justify-center">
          <Feather name="trash-2" size={12} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const TabButton = ({ title, isActive, onPress }) => (
    <TouchableOpacity
      className={`flex-1 py-2 rounded border ${isActive ? 'border-blue-500' : 'border-gray-300'}`}
      onPress={onPress}
    >
      <Text className={`text-sm text-center font-medium ${isActive ? 'text-blue-500' : 'text-gray-600'}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

      {/* HEADER */}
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
              <Feather name="upload" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Export</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
            </TouchableOpacity>

            {/* Plus icon link based on active tab */}
            {activeTab === "Teachers" ? (
              <Link
                href="/UserAddTeacher/UserAddteacher"
                className="border border-white p-2 rounded"
              >
                <Feather name="plus" size={16} color="white" />
              </Link>
            ) : activeTab === "Students" ? (
              <Link
                href="/UserAdd/UserAdd"
                className="border border-white p-2 rounded"
              >
                <Feather name="plus" size={16} color="white" />
              </Link>
            ) : (
              <Link
                href="/UserStaffAdd/UserStaffAdd"
                className="border border-white p-2 rounded"
              >
                <Feather name="plus" size={16} color="white" />
              </Link>
            )}
          </View>
        </View>
      </View>

      {/* CONTENT */}
      <View className="flex-1 bg-gray-50">
        {/* Title + Search */}
        <View className="px-4 py-4 bg-gray-100">
          <Text className="text-lg font-semibold text-gray-900 mb-4">User Management</Text>

          {/* Search */}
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

          {/* Total User */}
          <Text className="text-sm text-gray-600 mb-4">
            Total User : {filteredUsers.length}
          </Text>

          {/* Tabs */}
          <View className="flex-row gap-2">
            <TabButton
              title="Students"
              isActive={activeTab === 'Students'}
              onPress={() => setActiveTab('Students')}
            />
            <TabButton
              title="Teachers"
              isActive={activeTab === 'Teachers'}
              onPress={() => setActiveTab('Teachers')}
            />
            <TabButton
              title="Staffs"
              isActive={activeTab === 'Staffs'}
              onPress={() => setActiveTab('Staffs')}
            />
          </View>
        </View>

        {/* User List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredUsers.map((user, index) => (
            <UserCard key={`${activeTab}-${index}`} user={user} />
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
    </SafeAreaView>
  );
};

export default UserManagementDashboard;
