import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, StatusBar, Image } from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';

const AddCourseScreen = () => {
  const [currentScreen, setCurrentScreen] = useState(1);

  // Custom Status Bar Component
 

  // Header Component
  const Header = () => (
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
            source={{
              uri: 'https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg',
            }}
            className="w-7 h-7 rounded-full ml-3"
          />
        </View>
      </View>

      {/* Row 2: Back */}
      <View className="flex-row justify-between items-center px-4 mt-3">
               <TouchableOpacity>
                 <Feather name="chevron-left" size={24} color="white" />
               </TouchableOpacity>
               <View className="flex-row items-center">
                 <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
                   <Feather name="download" size={16} color="white" />
                  
                 </TouchableOpacity>
              <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
                   <Feather name="plus" size={16} color="white" />
                   <Text className="text-white text-sm font-medium ml-1">Add Course</Text>
                 </TouchableOpacity>
               </View>
             </View>
    </View>
  );

  const InputField = ({ label, placeholder, multiline = false, height = 44, isDatePicker = false }) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ 
        fontSize: 14, 
        fontWeight: '500', 
        color: '#333',
        marginBottom: 6 
      }}>
        {label}
      </Text>
      <View style={{
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 6,
        backgroundColor: 'white'
      }}>
        {isDatePicker ? (
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 12,
            minHeight: height
          }}>
            <Text style={{ color: '#999', fontSize: 15 }}>{placeholder}</Text>
            <Feather name="calendar" size={20} color="#999" />
          </View>
        ) : (
          <TextInput
            style={{
              paddingHorizontal: 12,
              paddingVertical: 12,
              fontSize: 15,
              color: '#333',
              minHeight: height,
              textAlignVertical: multiline ? 'top' : 'center'
            }}
            placeholder={placeholder}
            placeholderTextColor="#999"
            multiline={multiline}
          />
        )}
      </View>
    </View>
  );

  const FileUploadField = () => (
    <View style={{ marginBottom: 24 }}>
      <Text style={{ 
        fontSize: 14, 
        fontWeight: '500', 
        color: '#333',
        marginBottom: 6 
      }}>
        Upload Course*
      </Text>
      <TouchableOpacity style={{
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 6,
        backgroundColor: 'white',
        paddingHorizontal: 12,
        paddingVertical: 16,
        alignItems: 'center'
      }}>
        <Text style={{ color: '#666', fontSize: 15, fontWeight: '500' }}>
          Choose File
        </Text>
        <Text style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
          No File Chosen
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderScreen1 = () => (
    <ScrollView 
      style={{ flex: 1, backgroundColor: '#F8F9FA' }}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={{ 
        fontSize: 20, 
        fontWeight: '600', 
        color: '#333',
        marginBottom: 20 
      }}>
        Add Course
      </Text>
      
      <InputField label="Course Name*" placeholder="Type here" />
      <InputField label="Instructor Name*" placeholder="Type here" />
      <InputField label="Instructor Email*" placeholder="Type here" />
      <InputField label="Start Date*" placeholder="MM/DD/YYYY" isDatePicker={true} />
      <InputField label="End Date*" placeholder="MM/DD/YYYY" isDatePicker={true} />
      <InputField label="Class Days*" placeholder="Type here" />
      <InputField label="Class Time*" placeholder="Type here" />
      <InputField 
        label="Course Objectives*" 
        placeholder="Type here" 
        multiline={true}
        height={80}
      />
      
      <TouchableOpacity 
        style={{
          backgroundColor: '#007BFF',
          paddingVertical: 14,
          borderRadius: 6,
          alignItems: 'center',
          marginTop: 8
        }}
        onPress={() => setCurrentScreen(2)}
      >
        <Text style={{ 
          color: 'white', 
          fontSize: 16, 
          fontWeight: '600' 
        }}>
          Save & Continue
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const renderScreen2 = () => (
    <ScrollView 
      style={{ flex: 1, backgroundColor: '#F8F9FA' }}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={{ 
        fontSize: 20, 
        fontWeight: '600', 
        color: '#333',
        marginBottom: 20 
      }}>
        Add Course
      </Text>
      
      <InputField 
        label="Supplementary Materials*" 
        placeholder="Type here" 
        multiline={true}
        height={80}
      />
      <InputField 
        label="Online Resources*" 
        placeholder="Type here" 
        multiline={true}
        height={80}
      />
      <InputField 
        label="Course Description*" 
        placeholder="Type here" 
        multiline={true}
        height={120}
      />
      
      <FileUploadField />
      
      <TouchableOpacity 
        style={{
          backgroundColor: '#007BFF',
          paddingVertical: 14,
          borderRadius: 6,
          alignItems: 'center',
          marginTop: 8
        }}
        onPress={() => setCurrentScreen(1)}
      >
        <Text style={{ 
          color: 'white', 
          fontSize: 16, 
          fontWeight: '600' 
        }}>
          Save
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#007BFF' }}>
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />
     
      <Header />
      <View style={{ flex: 1 }}>
        {currentScreen === 1 ? renderScreen1() : renderScreen2()}
      </View>
    </SafeAreaView>
  );
};

export default AddCourseScreen;