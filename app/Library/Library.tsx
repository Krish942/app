import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Pressable } from 'react-native';
import Modal from 'react-native-modal';
import { MaterialIcons, FontAwesome5, FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';

const Dashboard = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  // Mock data for books
  const books = [
    {
      title: "Title I",
      type: "Type | Subject",
      date: "Date",
      class: "Class I",
      author: "Author Name",
      description: "Description"
    },
    {
      title: "Title I",
      type: "Type | Subject", 
      date: "Date",
      class: "Class I",
      author: "Author Name",
      description: "Description"
    },
    {
      title: "Title I",
      type: "Type | Subject",
      date: "Date", 
      class: "Class I",
      author: "Author Name",
      description: "Description"
    },
    {
      title: "Title I",
      type: "Type | Subject",
      date: "Date",
      class: "Class I", 
      author: "Author Name",
      description: "Description"
    },
  ];

  return (
    <View className="flex-1 bg-white">
      {/* Top Navigation Bar */}
      <View className='bg-blue-500 pt-12 pb-4'>
        <View className='flex-row items-center justify-between px-4'>
          {/* Left side - Menu and Dashboard */}
          <View className='flex-row items-center'>
            <Pressable onPress={() => console.log('Menu pressed')} className='mr-3'>
              <MaterialIcons name="menu" size={24} color="#fff"/>
            </Pressable>
            <Text className='text-white text-lg font-medium'>Dashboard</Text>
          </View>

          {/* Right side - Add New button and Profile */}
          <View className='flex-row items-center'>
            <Pressable 
              className='bg-white border border-blue-500 rounded px-3 py-1 flex-row items-center mr-3'
              onPress={() => setDropdownVisible(!dropdownVisible)}
            >
              <Text className='text-blue-500 text-sm'>+ Add New</Text>
            </Pressable>
            
            <Pressable onPress={() => console.log('Profile pressed')}>
              <View className='w-8 h-8 bg-orange-400 rounded-full items-center justify-center'>
                <MaterialIcons name="person" size={20} color="#fff"/>
              </View>
            </Pressable>
          </View>
        </View>

        {/* Dropdown Modal */}
        <Modal
          visible={dropdownVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDropdownVisible(false)}
        >
          <Pressable
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.1)' }}
            onPress={() => setDropdownVisible(false)}
          >
            <View style={{ 
              position: 'absolute', 
              top: 120, 
              right: 20, 
              backgroundColor: '#fff', 
              borderRadius: 8, 
              elevation: 5, 
              minWidth: 150,
              borderWidth: 1,
              borderColor: '#e5e7eb'
            }}>
              <Pressable 
                className='px-3 py-2 border-b border-gray-200'
                onPress={() => {
                  setDropdownVisible(false);
                  toggleModal();
                }}
                android_ripple={{color: '#93C5FD'}}
              >
                <Text className='text-gray-800'>Add Library</Text>
              </Pressable>
              {/* <Pressable 
                className='px-3 py-2 border-b border-gray-200'
                onPress={() => {
                  setDropdownVisible(false);
                  // Add your Add Book functionality here
                  console.log('Add Book pressed');
                }}
                android_ripple={{color: '#93C5FD'}}
              >
                <Text className='text-gray-800'>Add Book</Text>
              </Pressable>
              <Pressable 
                className='px-3 py-2'
                onPress={() => {
                  setDropdownVisible(false);
                  // Add your Add Assignment functionality here
                  console.log('Add Assignment pressed');
                }}
                android_ripple={{color: '#93C5FD'}}
              >
                <Text className='text-gray-800'>Add Assignment</Text>
              </Pressable> */}
            </View>
          </Pressable>
        </Modal>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-4 pt-4">
        {/* Library Section */}
        <View className="mb-6">
          <Text className="text-xl font-semibold mb-4">Library</Text>
          
          {/* Search */}
          <View className="mb-4">
            <TextInput
              placeholder="Search..."
              className="border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
            />
          </View>
          
          <Text className="mb-4 text-gray-700">Total Book : 10</Text>
          
          {/* Book List */}
          <ScrollView className="mb-4" showsVerticalScrollIndicator={false}>
            {books.map((book, index) => (
           <View key={index} className="border border-gray-200 rounded-lg px-3 py-2 mb-3 bg-white">
  {/* First Line: Title | Type | Subject - Date on Right */}
  <View className="flex-row justify-between items-start mb-1">
    <Text className="text-gray-900 font-medium text-sm">
      {book.title} | {book.type}
    </Text>
    <Text className="text-gray-600 text-sm">{book.date}</Text>
  </View>

  {/* Second Line: Class | Author Name - Edit/Delete on Right */}
  <View className="flex-row justify-between items-center mb-2">
    <Text className="text-gray-700 text-sm">
      {book.class} | {book.author}
    </Text>
    <View className="flex-row">
      <Pressable 
        onPress={() => console.log('Edit pressed')} 
        className="bg-blue-500 p-1 rounded mr-1"
      >
        <MaterialIcons name="edit" size={14} color="#fff" />
      </Pressable>
      <Pressable 
        onPress={() => console.log('Delete pressed')} 
        className="bg-red-500 p-1 rounded"
      >
        <MaterialIcons name="delete" size={14} color="#fff" />
      </Pressable>
    </View>
  </View>

  {/* Description */}
  <View className="border border-gray-200 rounded bg-gray-50 px-2 py-1">
    <Text className="text-gray-700 text-sm">{book.description}</Text>
  </View>
</View>

            ))}
          </ScrollView>
          
          {/* Pagination */}
          <View className="flex-row justify-center items-center mb-6">
            <Text className="text-gray-600">Page {currentPage} of {totalPages} ( )</Text>
          </View>
        </View>
        
        {/* Add Course Button */}
        <TouchableOpacity 
          onPress={toggleModal}
          className="bg-blue-500 py-3 px-6 rounded-lg self-start mb-4"
        >
          <Text className="text-white font-medium">Add Course</Text>
        </TouchableOpacity>
      </View>
      
      {/* Add Course Modal */}
      <Modal 
        isVisible={isModalVisible} 
        onBackdropPress={toggleModal}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View className="bg-white rounded-t-3xl" style={{ minHeight: '90%' }}>
          {/* Modal Header */}
          <View className="bg-blue-500 rounded-t-3xl px-4 py-4 flex-row items-center">
            <Pressable onPress={toggleModal} className="mr-3">
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </Pressable>
            <Text className="text-white text-lg font-medium">Add Course</Text>
          </View>
          
          <ScrollView className="flex-1 px-4 pt-4">
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Title*</Text>
              <TextInput 
                placeholder="Type here" 
                className="border border-gray-300 rounded-lg px-3 py-3 bg-white"
              />
            </View>
            
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Subject*</Text>
              <TextInput 
                placeholder="Type here" 
                className="border border-gray-300 rounded-lg px-3 py-3 bg-white"
              />
            </View>
            
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Class*</Text>
              <View className="border border-gray-300 rounded-lg px-3 py-3 flex-row justify-between items-center bg-white">
                <Text className="text-gray-400">Select</Text>
                <MaterialIcons name="keyboard-arrow-down" size={20} color="#666" />
              </View>
            </View>
            
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Type*</Text>
              <TextInput 
                placeholder="Type here" 
                className="border border-gray-300 rounded-lg px-3 py-3 bg-white"
              />
            </View>
            
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Author Name*</Text>
              <TextInput 
                placeholder="Type here" 
                className="border border-gray-300 rounded-lg px-3 py-3 bg-white"
              />
            </View>
            
            <View className="mb-4">
              <Text className="font-medium mb-2 text-gray-700">Description*</Text>
              <TextInput 
                placeholder="Type here" 
                multiline 
                numberOfLines={4}
                className="border border-gray-300 rounded-lg px-3 py-3 bg-white"
                textAlignVertical="top"
              />
            </View>
            
            <View className="mb-6">
              <Text className="font-medium mb-2 text-gray-700">Upload PDF*</Text>
              <View className="border border-gray-300 rounded-lg p-6 border-dashed bg-gray-50 items-center">
                <Text className="text-gray-500 mb-1">Choose File</Text>
                <Text className="text-gray-400 text-sm">No File Chosen</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              className="bg-blue-500 py-4 px-4 rounded-lg items-center mb-6"
              onPress={toggleModal}
            >
              <Text className="text-white font-medium text-lg">Save</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default Dashboard;