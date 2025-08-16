import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal, TouchableOpacity } from 'react-native';
import { Feather } from "@expo/vector-icons";
import Navbar from '../../app/components/NavBar';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';

const days = [
  { label: 'Su', date: 11 },
  { label: 'Mo', date: 12 },
  { label: 'TU', date: 13 },
  { label: 'WE', date: 14 },
  { label: 'TH', date: 15 },
  { label: 'FR', date: 16 },
  { label: 'SA', date: 17 },
];

const ClassSchedule = () => {
  const router = useRouter();

  const [modalVisible, setModalVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  // Form states
  const [className, setClassName] = useState('');
  const [subject, setSubject] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [teacherName, setTeacherName] = useState('');

  // Open Add Modal
  const handleAdd = () => {
    setIsEdit(false);
    setClassName('');
    setSubject('');
    setStartTime('');
    setEndTime('');
    setTeacherName('');
    setModalVisible(true);
  };

  // Open Edit Modal
  const handleEdit = () => {
    setIsEdit(true);
    // Example pre-filled data
    setClassName('1');
    setSubject('Hindi');
    setStartTime('10:00 AM');
    setEndTime('10:40 AM');
    setTeacherName('Raja');
    setModalVisible(true);
  };

  const handleSaveOrUpdate = () => {
    if (isEdit) {
      console.log('Update:', { className, subject, startTime, endTime, teacherName });
    } else {
      console.log('Save:', { className, subject, startTime, endTime, teacherName });
    }
    setModalVisible(false);
  };

  const handleDelete = () => {
    console.log('Delete this class');
    setModalVisible(false);
  };

  const TimePickerInput = ({ value, onChangeText, placeholder, onPress, showIcon = true }) => (
    <View style={{ position: 'relative' }}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={{
          borderWidth: 1,
          borderColor: '#D1D5DB',
          padding: 12,
          marginBottom: 16,
          borderRadius: 8,
          backgroundColor: 'white',
          fontSize: 16,
          paddingRight: showIcon ? 40 : 12,
        }}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
      />
      {showIcon && (
        <TouchableOpacity 
          onPress={onPress}
          style={{
            position: 'absolute',
            right: 12,
            top: 12,
            width: 24,
            height: 24,
            backgroundColor: '#6B7280',
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Feather name="clock" size={12} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View className="flex-1 bg-gray-100">
      <Navbar />

      <View className="bg-blue-500 py-3" />

      {/* Month */}
      <View className="flex-row items-center justify-between mx-5 mt-4">
        <Text className="text-lg font-medium mx-6">June , 2025</Text>
        <View className="flex-row space-x-2">
          <Pressable className="p-1">
            <Feather name="chevron-left" size={20} color="#444" />
          </Pressable>
          <Pressable className="p-1">
            <Feather name="chevron-right" size={20} color="#444" />
          </Pressable>
        </View>
      </View>

      {/* Day selector */}
      <View className="flex-row items-center ml-5 mt-4">
        <View className="w-12 h-8" />
        {days.map((d, i) => (
          <View
            key={i}
            className={`w-10 h-8 justify-center items-center ${i === 0 ? 'bg-blue-500' : 'bg-white'}`}
            style={{
              borderTopWidth: 1,
              borderBottomWidth: 1,
              borderColor: '#D1D5DB',
              borderRightWidth: i === 6 ? 1 : 0,
              borderTopLeftRadius: i === 0 ? 6 : 0,
              borderTopRightRadius: i === 6 ? 6 : 0,
            }}
          >
            <Text className={`text-xs font-medium ${i === 0 ? 'text-white' : 'text-gray-700'}`}>{d.label}</Text>
          </View>
        ))}
      </View>

      <View className="flex-row items-center ml-5">
        <View className="w-12 h-8 bg-gray-100 justify-center items-center border-b border-l border-gray-300">
          <Text className="text-gray-700 font-medium text-xs">TIME</Text>
        </View>
        {days.map((d, i) => (
          <View
            key={i}
            className={`w-10 h-8 justify-center items-center border-b border-gray-300 ${i === 0 ? 'bg-blue-500' : 'bg-gray-100'}`}
            style={{
              borderRightWidth: i === 6 ? 1 : 0,
              borderBottomLeftRadius: i === 0 ? 6 : 0,
              borderBottomRightRadius: i === 6 ? 6 : 0,
            }}
          >
            <Text className={`text-xs ${i === 0 ? 'text-white font-medium' : 'text-gray-700'}`}>{d.date}</Text>
          </View>
        ))}
      </View>

      {/* Periods */}
      <ScrollView className="flex-1 px-4 mt-3 pt-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((timeSlot) => (
          <View key={timeSlot} className="flex-row items-center ml-2 mb-3">
            <View className="w-8 mr-4">
              <Text className="text-base font-medium text-gray-800">{timeSlot}</Text>
            </View>
            <View className="flex-1" style={{ marginRight: 4, marginLeft: -4 }}>
              {timeSlot === 1 ? (
                <View className="bg-white border border-gray-200 rounded-md p-3 shadow-sm">
                  <View className="flex-row justify-between items-start mb-2">
                    <Text className="text-sm text-blue-600 font-medium flex-1">
                      Hindi | Raja
                    </Text>
                    <Text className="text-xs text-gray-500">Class 1</Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-xs text-gray-600">10:00 AM - 10:40 AM</Text>
                    <View className="flex-row">
                      <Pressable onPress={handleEdit} className="w-4 h-4 bg-blue-500 rounded mr-2 items-center justify-center">
                        <Feather name="edit-2" size={10} color="white" />
                      </Pressable>
                      <View className="w-4 h-4 bg-red-500 rounded items-center justify-center">
                        <Feather name="trash-2" size={10} color="white" />
                      </View>
                    </View>
                  </View>
                </View>
              ) : (
                <View className="py-3">
                  <Pressable onPress={handleAdd}>
                    <Text className="text-sm text-blue-500 underline">Add</Text>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Modal for Add/Edit */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="fullScreen">
        <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
          {/* Header */}
          {/* <View style={{ 
            backgroundColor: '#3B82F6', 
            paddingTop: 44, 
            paddingBottom: 16, 
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center'
          }}>
            <TouchableOpacity 
              onPress={() => setModalVisible(false)}
              style={{ marginRight: 16 }}
            >
              <Feather name="chevron-left" size={24} color="white" />
            </TouchableOpacity>
            <Text style={{ 
              color: 'white', 
              fontSize: 18, 
              fontWeight: '500',
              flex: 1
            }}>
              Dashboard
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Feather name="bell" size={20} color="white" style={{ marginRight: 12 }} />
              <View style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: '#FCA5A5',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>A</Text>
              </View>
            </View>
          </View> */}
<Navbar />
          {/* Back arrow and title */}
          <View style={{ 
            backgroundColor: '#E5E7EB',
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center'
          }}>
            <TouchableOpacity 
              onPress={() => setModalVisible(false)}
              style={{ marginRight: 12 }}
            >
              <Feather name="chevron-left" size={20} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* Form Content */}
          <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: '500', marginBottom: 20, color: '#374151' }}>
              Add Class
            </Text>

            <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
              Class <Text style={{ color: '#EF4444' }}>*</Text>
            </Text>
            <TextInput
              value={className}
              onChangeText={setClassName}
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                padding: 12,
                marginBottom: 16,
                borderRadius: 8,
                backgroundColor: 'white',
                fontSize: 16,
              }}
              placeholder="Type here"
              placeholderTextColor="#9CA3AF"
            />

            <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
              Subject <Text style={{ color: '#EF4444' }}>*</Text>
            </Text>
            <TextInput
              value={subject}
              onChangeText={setSubject}
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                padding: 12,
                marginBottom: 16,
                borderRadius: 8,
                backgroundColor: 'white',
                fontSize: 16,
              }}
              placeholder="Type here"
              placeholderTextColor="#9CA3AF"
            />

            <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
              Start Time <Text style={{ color: '#EF4444' }}>*</Text>
            </Text>
            <TimePickerInput
              value={startTime}
              onChangeText={setStartTime}
              placeholder="--:--"
              onPress={() => setShowStartTimePicker(true)}
              showIcon={!isEdit || !startTime}
            />

            <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
              End Time <Text style={{ color: '#EF4444' }}>*</Text>
            </Text>
            <TimePickerInput
              value={endTime}
              onChangeText={setEndTime}
              placeholder="--:--"
              onPress={() => setShowEndTimePicker(true)}
              showIcon={!isEdit || !endTime}
            />

            <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
              Teacher Name <Text style={{ color: '#EF4444' }}>*</Text>
            </Text>
            <TextInput
              value={teacherName}
              onChangeText={setTeacherName}
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                padding: 12,
                marginBottom: 32,
                borderRadius: 8,
                backgroundColor: 'white',
                fontSize: 16,
              }}
              placeholder="Type here"
              placeholderTextColor="#9CA3AF"
            />

            <TouchableOpacity
              onPress={handleSaveOrUpdate}
              style={{
                backgroundColor: '#3B82F6',
                paddingVertical: 14,
                borderRadius: 8,
                marginBottom: 12,
              }}
            >
              <Text style={{ 
                color: 'white', 
                textAlign: 'center', 
                fontSize: 16, 
                fontWeight: '500' 
              }}>
                {isEdit ? 'Update' : 'Save'}
              </Text>
            </TouchableOpacity>

            {isEdit && (
              <TouchableOpacity
                onPress={handleDelete}
                style={{
                  borderWidth: 1,
                  borderColor: '#EF4444',
                  backgroundColor: 'white',
                  paddingVertical: 14,
                  borderRadius: 8,
                  marginBottom: 32,
                }}
              >
                <Text style={{ 
                  color: '#EF4444', 
                  textAlign: 'center', 
                  fontSize: 16, 
                  fontWeight: '500' 
                }}>
                  Delete
                </Text>
              </TouchableOpacity>
            )}

            {/* Bottom indicator */}
            <View style={{
              height: 4,
              width: 100,
              backgroundColor: '#9CA3AF',
              alignSelf: 'center',
              borderRadius: 2,
              marginBottom: 20,
            }} />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default ClassSchedule;