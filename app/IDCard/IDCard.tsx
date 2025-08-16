import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar, SafeAreaView } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function IDCardDetailsScreen() {
  const [selectedTab, setSelectedTab] = useState('Students');

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="light-content" backgroundColor="#1d4ed8" />
      
      {/* Header - Exact Blue */}
      <View className="bg-blue-700 px-4 py-4 flex-row items-center justify-between" style={{backgroundColor: '#1d4ed8'}}>
        <View className="flex-row items-center">
          <TouchableOpacity className="mr-4">
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <Ionicons name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-normal ml-3">Dashboard</Text>
          </View>
        </View>
        
        <View className="flex-row items-center">
          <TouchableOpacity className="mr-4 relative">
            <Ionicons name="notifications-outline" size={24} color="white" />
            <View className="absolute -top-1 -right-1 w-3 h-3 rounded-full" style={{backgroundColor: '#f97316'}}></View>
          </TouchableOpacity>
          <TouchableOpacity className="px-4 py-2 rounded-md" style={{backgroundColor: '#3b82f6'}}>
            <Text className="text-white text-sm font-medium">Print</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* ID Card Details Title */}
        <View className="px-4 pt-4 pb-2">
          <Text className="text-lg font-medium text-gray-800">ID Card Details</Text>
        </View>
        
        {/* Tab Section with exact styling */}
        <View className="px-4 mb-4">
          <View className="bg-white rounded-lg overflow-hidden" style={{elevation: 1, shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.1, shadowRadius: 2}}>
            <View className="flex-row">
              {['Students', 'Teachers', 'Staffs'].map((tab, index) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setSelectedTab(tab)}
                  className="flex-1 py-4 px-4 relative"
                >
                  <Text className={`text-center text-sm ${
                    selectedTab === tab 
                      ? 'font-medium' 
                      : 'text-gray-500 font-normal'
                  }`} 
                  style={{color: selectedTab === tab ? '#1d4ed8' : '#6b7280'}}>
                    {tab}
                  </Text>
                  {selectedTab === tab && (
                    <View 
                      className="absolute bottom-0 left-0 right-0 h-0.5" 
                      style={{backgroundColor: '#1d4ed8'}}
                    ></View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* ID Card Design Types */}
        <View className="px-4 mb-3">
          <Text className="text-base font-medium text-gray-700 mb-3">ID Card Design Types</Text>
        </View>
        
        {/* Design Cards Row - Exact spacing */}
        <View className="px-4 mb-6">
          <View className="flex-row justify-between">
            {[
              { bgColor: '#dc2626', icon: '👤' },
              { bgColor: '#16a34a', icon: '👤' },
              { bgColor: '#2563eb', icon: '👤' }
            ].map((design, index) => (
              <View key={index} className="bg-white rounded-lg p-3" style={{width: 100, elevation: 1, shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.1, shadowRadius: 2}}>
                <View 
                  className="rounded-lg h-16 mb-2 flex items-center justify-center relative"
                  style={{backgroundColor: design.bgColor}}
                >
                  <View className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <View className="w-6 h-6 bg-gray-300 rounded-full"></View>
                  </View>
                  <Text className="absolute bottom-1 text-white text-xs font-bold">SOFT WEB</Text>
                </View>
                <Text className="text-xs text-center text-gray-600 leading-tight" numberOfLines={2}>
                  SOFT WEB PUBLIC SCHOOL
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Main ID Card Preview - Exact replica */}
        <View className="px-4 mb-6">
          <View className="bg-white rounded-lg p-4" style={{elevation: 2, shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, shadowRadius: 3}}>
            {/* School Header */}
            <View className="items-center mb-4">
              <View className="flex-row items-center mb-2">
                <View className="w-8 h-8 rounded-full mr-3 flex items-center justify-center" style={{backgroundColor: '#dc2626'}}>
                  <Text className="text-white text-sm font-bold">S</Text>
                </View>
                <Text className="text-base font-semibold text-gray-800">SOFT WEB PUBLIC SCHOOL</Text>
              </View>
              <Text className="text-xs text-gray-600 text-center font-normal">
                13 PENTAGON ROAD SHRINAGAR FOR SANSKAR COLONY
              </Text>
              <Text className="text-xs text-gray-600 font-normal">
                E-LIBRARY | ACADEMIC YEAR 2024 - 2025
              </Text>
            </View>

            {/* Student Info Card with exact gradient */}
            <View className="rounded-lg p-4" style={{backgroundColor: '#3b82f6', background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)'}}>
              <View className="flex-row">
                {/* Student Photo */}
                <View className="w-20 h-24 bg-gray-200 rounded mr-4 overflow-hidden">
                  <Image 
                    source={{ uri: 'https://res.cloudinary.com/durgk4dv2/image/upload/v1755248939/3d5fc687c63cf5a96b2c8d7aa8e16fe704e4e7f6_1_vafrha.png' }}
                    className="w-full h-full"
                    style={{backgroundColor: '#007BFF3B'
}}
                  />
                  <View className="absolute inset-0 flex items-center justify-center">
                    <Ionicons name="person" size={24} color="#6b7280" />
                  </View>
                </View>
                
                {/* Student Details */}
                <View className="flex-1">
                  <View className="mb-2">
                    <Text className="text-white text-xs" style={{opacity: 0.9}}>Name:</Text>
                    <Text className="text-white font-medium text-sm">Swapnil M. Thakur</Text>
                  </View>
                  
                  <View className="mb-2">
                    <Text className="text-white text-xs" style={{opacity: 0.9}}>Class:</Text>
                    <Text className="text-white font-medium text-sm">1st</Text>
                  </View>
                  
                  <View className="mb-2">
                    <Text className="text-white text-xs" style={{opacity: 0.9}}>D.O.B:</Text>
                    <Text className="text-white font-medium text-sm">15-08-2018</Text>
                  </View>
                  
                  <View className="mb-2">
                    <Text className="text-white text-xs" style={{opacity: 0.9}}>Address:</Text>
                    <Text className="text-white font-medium text-sm">Laxmi Nagar</Text>
                  </View>
                  
                  <View>
                    <Text className="text-white text-xs" style={{opacity: 0.9}}>Phone No.:</Text>
                    <Text className="text-white font-medium text-sm">9876543210</Text>
                  </View>
                </View>
                
                {/* Right side elements */}
                <View className="items-end justify-between">
                  <View className="px-2 py-1 rounded" style={{backgroundColor: 'rgba(255,255,255,0.2)'}}>
                    <Text className="text-white text-xs font-medium">ID</Text>
                  </View>
                  
                  <View className="items-center mt-8">
                    <Text className="text-white text-xs mb-1" style={{opacity: 0.9}}>Principal</Text>
                    <View className="w-16 h-6 rounded" style={{backgroundColor: 'rgba(255,255,255,0.2)'}}></View>
                    
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Save Button - Exact styling */}
        <View className="px-4 mb-8">
          <TouchableOpacity className="rounded-lg py-4" style={{backgroundColor: '#1d4ed8'}}>
            <Text className="text-white text-center font-medium text-base">Save</Text>
          </TouchableOpacity>
        </View>
        
        {/* Bottom indicator */}
        <View className="items-center pb-4">
          <View className="w-32 h-1 bg-gray-300 rounded-full"></View>
        </View>
      </ScrollView>
    </View>
  );
}