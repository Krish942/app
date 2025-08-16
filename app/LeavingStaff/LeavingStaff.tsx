import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Modal,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Navbar from '../../app/components/NavBar';
const StaffLeavingScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('Teachers');
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Sample leaving data
  const [leavingData, setLeavingData] = useState([
    {
      id: 1,
      name: 'Rajesh Sharma',
      designation: 'Senior Teacher',
      gender: 'Male',
      staffId: 'SF001',
      dateOfLeaving: '15-09-2024',
      phoneNumber: '9999999999',
      reason: 'Career Growth',
      department: 'Mathematics',
      type: 'Teachers',
      address: 'H.No 123, Sector 5, Ghaziabad, UP',
      email: 'rajesh.sharma@school.com',
      joiningDate: '10-04-2020',
      experience: '8 years',
      qualification: 'M.Sc Mathematics, B.Ed',
      salary: '₹45,000'
    },
    {
      id: 2,
      name: 'Priya Gupta',
      designation: 'Assistant Professor',
      gender: 'Female',
      staffId: 'SF002',
      dateOfLeaving: '20-09-2024',
      phoneNumber: '9888888888',
      reason: 'Personal Reasons',
      department: 'English',
      type: 'Teachers',
      address: 'Flat 45, Green Valley, Delhi',
      email: 'priya.gupta@school.com',
      joiningDate: '15-06-2019',
      experience: '6 years',
      qualification: 'M.A English, B.Ed',
      salary: '₹42,000'
    },
    {
      id: 3,
      name: 'Amit Singh',
      designation: 'Lab Assistant',
      gender: 'Male',
      staffId: 'SF003',
      dateOfLeaving: '25-09-2024',
      phoneNumber: '9777777777',
      reason: 'Better Opportunity',
      department: 'Science',
      type: 'Staffs',
      address: 'Village Mohannagar, Ghaziabad',
      email: 'amit.singh@school.com',
      joiningDate: '20-03-2021',
      experience: '3 years',
      qualification: 'B.Sc Chemistry',
      salary: '₹25,000'
    },
    {
      id: 4,
      name: 'Sunita Devi',
      designation: 'Admin Staff',
      gender: 'Female',
      staffId: 'SF004',
      dateOfLeaving: '30-09-2024',
      phoneNumber: '9666666666',
      reason: 'Family Issues',
      department: 'Administration',
      type: 'Staffs',
      address: 'House 67, Kavi Nagar, Ghaziabad',
      email: 'sunita.devi@school.com',
      joiningDate: '05-07-2018',
      experience: '6 years',
      qualification: 'B.A, Diploma in Computer',
      salary: '₹20,000'
    },
    {
      id: 5,
      name: 'Vikash Kumar',
      designation: 'Sports Teacher',
      gender: 'Male',
      staffId: 'SF005',
      dateOfLeaving: '10-10-2024',
      phoneNumber: '9555555555',
      reason: 'Health Issues',
      department: 'Physical Education',
      type: 'Teachers',
      address: 'B-123, Vaishali, Ghaziabad',
      email: 'vikash.kumar@school.com',
      joiningDate: '12-08-2017',
      experience: '7 years',
      qualification: 'B.P.Ed, M.P.Ed',
      salary: '₹35,000'
    },
    {
      id: 6,
      name: 'Rahul Verma',
      designation: '10th Class Student',
      gender: 'Male',
      staffId: 'ST001',
      dateOfLeaving: '30-04-2024',
      phoneNumber: '9444444444',
      reason: 'Family Relocation',
      department: 'Science Stream',
      type: 'Students',
      address: 'C-456, Indirapuram, Ghaziabad',
      email: 'rahul.verma@student.com',
      joiningDate: '01-04-2022',
      rollNumber: '2024001',
      class: '10th',
      section: 'A',
      fatherName: 'Suresh Verma',
      motherName: 'Anita Verma'
    },
    {
      id: 7,
      name: 'Ananya Sharma',
      designation: '12th Class Student',
      gender: 'Female',
      staffId: 'ST002',
      dateOfLeaving: '15-05-2024',
      phoneNumber: '9333333333',
      reason: 'Admission in Other School',
      department: 'Commerce Stream',
      type: 'Students',
      address: 'D-789, Raj Nagar, Ghaziabad',
      email: 'ananya.sharma@student.com',
      joiningDate: '01-04-2020',
      rollNumber: '2024002',
      class: '12th',
      section: 'B',
      fatherName: 'Rajesh Sharma',
      motherName: 'Kavita Sharma'
    }
  ]);

  const tabs = ['Teachers', 'Staffs', 'Students', 'All'];

  const filteredData = leavingData.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         person.staffId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = selectedTab === 'All' || person.type === selectedTab;
    return matchesSearch && matchesTab;
  });

  const showPersonDetails = (person) => {
    setSelectedPerson(person);
    setModalVisible(true);
  };

  const renderPersonItem = ({ item }) => (
    <TouchableOpacity onPress={() => showPersonDetails(item)}>
      <View className="bg-white mx-4 mb-3 rounded-lg border border-gray-200">
        <View className="flex-row items-center p-4">
          {/* Checkbox */}
          <TouchableOpacity className="mr-3">
            <View className="w-5 h-5 border-2 border-gray-300 rounded"></View>
          </TouchableOpacity>

          {/* Person Details */}
          <View className="flex-1">
            <View className="flex-row justify-between items-start mb-1">
              <Text className="text-base font-semibold text-gray-900 flex-1 text-sm">
                {item.name} | {item.designation} | {item.gender}
              </Text>
              <Text className="text-sm text-gray-600"style={{ flexShrink: 1 ,marginRight: -50 }}>
                {item.staffId}
              </Text>
            </View>
            
            <Text className="text-xs text-gray-600 mb-1 ">
              {item.type === 'Students' ? 'Left Date' : 'Leaving Date'}: {item.dateOfLeaving} | {item.phoneNumber}
            </Text>
            
            <Text className="text-sm text-gray-600 mb-1">
              {item.type === 'Students' ? `Class: ${item.class} | Section: ${item.section}` : `Department: ${item.department}`} | Reason: {item.reason}
            </Text>
          </View>

          {/* Action Buttons */}
         <View className="flex-row ml-2 mt-2">
            <TouchableOpacity className="bg-blue-500 p-1.5 rounded mr-1.5">
              <Ionicons name="create-outline" size={12} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="bg-red-500 p-1.5 rounded">
              <Ionicons name="trash-outline" size={12} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderDetailsModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View className="flex-1 justify-center items-center bg-opacity-50">
        <View className="bg-white rounded-lg p-6 m-4 w-11/12 max-h-5/6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-gray-900">Details</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Ionicons name="close-outline" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {selectedPerson && (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="space-y-3">
                <View className="bg-blue-50 p-4 rounded-lg">
                  <Text className="text-lg font-semibold text-blue-900 mb-2">
                    {selectedPerson.name}
                  </Text>
                  <Text className="text-blue-700">
                    {selectedPerson.designation}
                  </Text>
                </View>

                <View className="bg-gray-50 p-4 rounded-lg">
                  <Text className="font-semibold text-gray-900 mb-2">Basic Information</Text>
                  <Text className="text-gray-700 mb-1">ID: {selectedPerson.staffId}</Text>
                  <Text className="text-gray-700 mb-1">Gender: {selectedPerson.gender}</Text>
                  <Text className="text-gray-700 mb-1">Phone: {selectedPerson.phoneNumber}</Text>
                  <Text className="text-gray-700 mb-1">Email: {selectedPerson.email}</Text>
                  <Text className="text-gray-700">Address: {selectedPerson.address}</Text>
                </View>

                {selectedPerson.type === 'Students' ? (
                  <View className="bg-green-50 p-4 rounded-lg">
                    <Text className="font-semibold text-gray-900 mb-2">Academic Information</Text>
                    <Text className="text-gray-700 mb-1">Roll Number: {selectedPerson.rollNumber}</Text>
                    <Text className="text-gray-700 mb-1">Class: {selectedPerson.class}</Text>
                    <Text className="text-gray-700 mb-1">Section: {selectedPerson.section}</Text>
                    <Text className="text-gray-700 mb-1">Stream: {selectedPerson.department}</Text>
                    <Text className="text-gray-700 mb-1">Father's Name: {selectedPerson.fatherName}</Text>
                    <Text className="text-gray-700">Mother's Name: {selectedPerson.motherName}</Text>
                  </View>
                ) : (
                  <View className="bg-green-50 p-4 rounded-lg">
                    <Text className="font-semibold text-gray-900 mb-2">Professional Information</Text>
                    <Text className="text-gray-700 mb-1">Department: {selectedPerson.department}</Text>
                    <Text className="text-gray-700 mb-1">Joining Date: {selectedPerson.joiningDate}</Text>
                    <Text className="text-gray-700 mb-1">Experience: {selectedPerson.experience}</Text>
                    <Text className="text-gray-700 mb-1">Qualification: {selectedPerson.qualification}</Text>
                    <Text className="text-gray-700">Salary: {selectedPerson.salary}</Text>
                  </View>
                )}

                <View className="bg-red-50 p-4 rounded-lg">
                  <Text className="font-semibold text-gray-900 mb-2">Leaving Information</Text>
                  <Text className="text-gray-700 mb-1">
                    {selectedPerson.type === 'Students' ? 'Left Date' : 'Leaving Date'}: {selectedPerson.dateOfLeaving}
                  </Text>
                  <Text className="text-gray-700">Reason: {selectedPerson.reason}</Text>
                </View>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar backgroundColor="#3B82F6" barStyle="light-content" />
      
      {/* Header */}
     <Navbar/>

      {/* Content */}
      <View className="flex-1 bg-gray-50">
        {/* Total Count */}
        <View className="bg-white px-4 py-3 border-b border-gray-200">
          <Text className="text-gray-700 font-medium">
            Total {selectedTab === 'All' ? 'Records' : selectedTab}: {filteredData.length}
          </Text>
        </View>

        {/* Search and Filter */}
        <View className="flex-row items-center px-2 py-4 bg-white">
          <View className="flex-1 flex-row items-center border border-gray-200 bg-gray-50 rounded-lg px-3  mr-3">
            <Ionicons name="search-outline" size={20} color="#6B7280" />
            <TextInput
              className="flex-1 ml-2 text-gray-700"
              placeholder="Search..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity className="flex-row items-center border border-gray-200 py-2  px-2 rounded-lg">
           <MaterialIcons name="filter-list" size={18} color="#333" />
            <Text className="text-gray-700 ml-1 text-sm">Filter</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Navigation */}
        <View className="bg-white">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row px-4 py-2">
              {tabs.map((tab, index) => (
                <TouchableOpacity
                  key={index}
                  className={`px-4 py-2 mr-2 rounded-t-lg ${
                    selectedTab === tab
                      ? 'bg-blue-500 border-b-2 border-blue-500'
                      : 'bg-gray-100'
                  }`}
                  onPress={() => setSelectedTab(tab)}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedTab === tab ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* List */}
        <FlatList
          data={filteredData}
          renderItem={renderPersonItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingVertical: 10 }}
          showsVerticalScrollIndicator={false}
        />

        {/* Pagination */}
        <View className="bg-white px-4 py-3 flex-row items-center justify-between border-t border-gray-200">
          <TouchableOpacity>
            <Ionicons name="chevron-back-outline" size={20} color="#6B7280" />
          </TouchableOpacity>
          <Text className="text-gray-700">Page 1 of 2</Text>
          <TouchableOpacity>
            <Ionicons name="chevron-forward-outline" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Details Modal */}
      {renderDetailsModal()}
    </SafeAreaView>
  );
};

export default StaffLeavingScreen;