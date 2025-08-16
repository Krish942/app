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

const EnquiryDashboard = () => {
  const [searchText, setSearchText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Sample enquiry data
  const enquiries = Array(5).fill().map((_, index) => ({
    id: index + 1,
    name: "Name",
    email: "name@gmail.com",
    contactNumber: "Contact Number",
    admission: "Admission",
    date: "27-02-2025",
    time: "10:00 AM"
  }));

  const EnquiryCard = ({ enquiry, isSelected }) => (
    <View className={`mx-4 mb-3 rounded-lg ${isSelected ? 'border-2 border-gray-100 bg-blue-50' : 'bg-white border border-gray-100'}`}>
      <View className="p-4">
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <Text className="text-base font-medium text-gray-900 mb-1">
              {enquiry.name} | {enquiry.email}
            </Text>
            <Text className="text-sm text-gray-600">
              {enquiry.contactNumber}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
              <Feather name="edit-2" size={16} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="w-8 h-8 bg-red-500 rounded items-center justify-center">
              <Feather name="trash-2" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View className="flex-row justify-between items-center">
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{enquiry.admission}</Text>
          </View>
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{enquiry.date}</Text>
          </View>
          <View className="bg-gray-100 px-3 py-2 rounded">
            <Text className="text-xs text-gray-700">{enquiry.time}</Text>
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

        {/* Back and Add New */}
        <View className="flex-row justify-between items-center pt-2">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity 
            className="bg-white px-3 py-2 rounded"
            onPress={() => setShowAddModal(true)}
          >
            <Text className="text-blue-500 text-sm font-medium">Add New</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 bg-gray-50">
        {/* Title and Search Section */}
        <View className="px-4 py-4 bg-gray-100">
          <Text className="text-lg font-semibold text-gray-900 mb-1">Enquiry</Text>
          <Text className="text-sm text-gray-600 mb-4">Total Enquiry : 1234</Text>
          
          {/* Search and Filter */}
          <View className="flex-row items-center gap-3">
            <View className="flex-1 flex-row items-center bg-white rounded px-3  border border-gray-300">
              <Feather name="search" size={16} color="#666" />
              <TextInput
                className="flex-1 ml-2 text-sm text-gray-700"
                placeholder="Search..."
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            <TouchableOpacity className="flex-row items-center gap-1 px-3 py-3 bg-white border border-gray-300 rounded">
              <MaterialIcons name="filter-list" size={16} color="#666" />
              <Text className="text-sm text-gray-700">Filter</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Enquiry List */}
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {enquiries.map((enquiry, index) => (
            <EnquiryCard 
              key={index} 
              enquiry={enquiry} 
              isSelected={index === 1} // Second card is selected (blue border)
            />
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

      {/* Add New Enquiry Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <SafeAreaView className="flex-1 bg-gray-100">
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

            {/* Back Button */}
            <View className="pt-2">
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Feather name="chevron-left" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Form Content */}
          <ScrollView className="flex-1 px-4 py-4">
            <Text className="text-lg font-semibold text-gray-900 mb-6">Add New Enquiry</Text>

            {/* Name */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Name*</Text>
              <View className="border border-gray-300 rounded px-3 py-3 bg-white">
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-500">Select</Text>
                  <Feather name="chevron-down" size={16} color="#666" />
                </View>
              </View>
            </View>

            {/* Contact Number */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Contact Number*</Text>
              <View className="border border-gray-300 rounded px-3  bg-white">
                <TextInput
                  className="text-gray-700"
                  placeholder="Type here"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Email*</Text>
              <View className="border border-gray-300 rounded px-3  bg-white">
                <TextInput
                  className="text-gray-700"
                  placeholder="Type here"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Date */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Date*</Text>
              <View className="border border-gray-300 rounded px-3 py-3 bg-white">
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-500">Select</Text>
                  <Feather name="calendar" size={16} color="#666" />
                </View>
              </View>
            </View>

            {/* In Time */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">In Time*</Text>
              <View className="border border-gray-300 rounded px-3 py-3 bg-white">
                <View className="flex-row justify-between items-center">
                  <Text className="text-gray-500">Select</Text>
                  <Feather name="clock" size={16} color="#666" />
                </View>
              </View>
            </View>

            {/* Out Time */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 mb-2">Out time*</Text>
              <View className="border border-gray-300 rounded px-3  bg-white">
                <View className="flex-row justify-between items-center">
                  <TextInput
                    className="flex-1 text-gray-700"
                    placeholder="Type here"
                    placeholderTextColor="#9CA3AF"
                  />
                  <Feather name="clock" size={16} color="#666" />
                </View>
              </View>
            </View>

            {/* Enquiry Related */}
            <View className="mb-8">
              <Text className="text-sm font-medium text-gray-700 mb-2">Enquiry Related*</Text>
              <View className="border border-gray-300 rounded px-3  bg-white min-h-24">
                <TextInput
                  className="text-gray-700"
                  placeholder="Type here"
                  placeholderTextColor="#9CA3AF"
                  multiline={true}
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>
            </View>

            {/* Save Button */}
            <TouchableOpacity 
              className="bg-blue-500 py-4 rounded-lg mb-6"
              onPress={() => setShowAddModal(false)}
            >
              <Text className="text-white text-center font-medium text-base">Save</Text>
            </TouchableOpacity>

            {/* Bottom indicator */}
            <View className="items-center pb-4">
              <View className="w-32 h-1 bg-gray-400 rounded-full" />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

export default EnquiryDashboard;