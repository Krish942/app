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
import * as DocumentPicker from 'expo-document-picker';
import NavBar from '../../app/components/NavBar'; // Assuming you have a NavBar component
const ProfilePage = () => {
  const [fileName, setFileName] = useState('No file Chosen');

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*',
    });

    if (result.type === 'success') {
      setFileName(result.name);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

      {/* Header */}
      <NavBar/>

      {/* Form Content */}
      <ScrollView className="flex-1 px-4 py-4">
        <Text className="text-lg font-semibold text-gray-900 mb-6">Profile</Text>

        {/* School Name */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">School Name*</Text>
          <View className="border border-gray-300 rounded px-3 bg-white">
            <TextInput
              className="text-gray-700"
              placeholder="Type here"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* School Address */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">School Address*</Text>
          <View className="border border-gray-300 rounded px-3 bg-white">
            <TextInput
              className="text-gray-700"
              placeholder="Type here"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* Phone Number */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Phone Number*</Text>
          <View className="border border-gray-300 rounded px-3 py-3 bg-white">
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500">Select</Text>
              <Feather name="chevron-down" size={16} color="#666" />
            </View>
          </View>
        </View>

        {/* Email */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Email*</Text>
          <View className="border border-gray-300 rounded px-3 py-3 bg-white">
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500">Select</Text>
              <Feather name="mail" size={16} color="#666" />
            </View>
          </View>
        </View>

        {/* Profile Photo with file picker */}
        <View className="mb-8">
          <Text className="text-sm font-medium text-gray-700 mb-2">Profile Photo*</Text>
          <TouchableOpacity
            onPress={pickFile}
            className="border border-gray-300 rounded px-3 py-3 bg-white"
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500">Choose File</Text>
              <Text
                className="text-gray-400 text-sm"
                numberOfLines={1}
                style={{ maxWidth: 150 }}
              >
                {fileName}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Save Button */}
        <TouchableOpacity className="bg-blue-500 py-4 rounded-lg mb-4">
          <Text className="text-white text-center font-medium text-base">Save</Text>
        </TouchableOpacity>

        {/* Edit Button */}
        <TouchableOpacity className="border border-blue-500 py-4 rounded-lg mb-6">
          <Text className="text-blue-500 text-center font-medium text-base">Edit</Text>
        </TouchableOpacity>

        {/* Bottom indicator */}
        <View className="items-center pb-4">
          <View className="w-32 h-1 bg-gray-400 rounded-full" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfilePage;
