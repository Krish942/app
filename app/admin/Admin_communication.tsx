import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal} from 'react-native';
import { Feather, FontAwesome5} from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';
// import { Modal } from 'react-native-paper';


const Admin_communication = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [selectedMessageType, setSelectedMessageType] = useState<string>("call");
    const [selectedTab, setSelectedTab] = useState<string>("Students");
    const [sentMessage, setsentMessage] = useState("");
    const [message, setMessage] = useState("");
    const [remark, setRemark] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

  const tabs = ["Students", "Teachers", "Staffs", "All"]

  const users = Array(6).fill({
    id: "316606",
    name: "Abhinav Kumar",
    class: "8th Std",
    gender: "Male",
    date: "14-08-2002",
    phone: "9999999999",
  })

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

    const onChange = (event: any, selectedDate?: Date | undefined) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
    }
    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>

            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/teacher/TeacherDashboard')}>
                    <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                    <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center mr-2 bottom-1 flex-row"
                    style={{marginLeft:218}}>
                          <Pressable onPress={() => setShowPicker(true)}>
                            <FontAwesome name="calendar-o" size={16} color="#ffffff"/>
                          </Pressable>
                          {showPicker && (
                            <DateTimePicker
                            value={date}
                            mode="date"
                            display="default"
                            onChange={onChange}
                            />
                          )}
                            <Text className="ml-1 text-sm text-white ">Fri, July 12</Text>
                    </View>
                </View>
            </View>
            <View className="flex-1 bg-gray-100 p-4">
      {/* Header */}
      <Text className="text-lg font-semibold text-gray-800 mb-4">Total User: 6467</Text>
      {/* Search and Filter */}
                      <View className='flex-row items-center mb-4 gap-3'>
                          <View className='flex-1 bg-white rounded-lg px-3 flex-row items-center border border-gray-200'>
                              <FontAwesome name="search" size={16} color="#9CA3AF" />
                                <TextInput placeholder="Search..." className="text-gray-700" placeholderTextColor="#9CA3AF" />
                          </View>
                          <Pressable className='bg-white rounded-lg px-4 py-2 flex-row items-center border border-gray-200'>
                              <FontAwesome name="filter" size={16} color="#6B7280" />
                              <Text className='ml-2 text-gray-600'>Filter</Text>
                          </Pressable>
                      </View>

    {/* Message Options */}

        <View className='flex-row items-center mb-4 gap-2'>
            <Text className='text-gray-700 mr-2'>Message</Text>
            <View className='flex-row gap-2'>
                <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                    <FontAwesome name="whatsapp" size={16} color="#25D366" />
                </Pressable>
                <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                    <FontAwesome name="comment" size={14} color="#1877F2" />
                </Pressable>
                <Pressable className='w-8 h-8 bg-white rounded-full items-center justify-center'>
                    <FontAwesome name="envelope" size={14} color="#EA4335" />
                </Pressable>
            </View>
        </View>
                        

        {/* Tab Navigation */}
        <View className="bg-white rounded-lg border border-gray-300 mb-4 p-1">
          <View className="flex-row">
            {tabs.map((tab) => (
              <Pressable
                key={tab}
                onPress={() => setSelectedTab(tab)}
                className={`flex-1 py-2 px-3 rounded-md ${selectedTab === tab ? "bg-blue-500" : "bg-transparent"}`}
              >
                <Text className={`text-center font-medium ${selectedTab === tab ? "text-white" : "text-gray-600"}`}>
                  {tab}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Conditional Message button that appears when users are selected */}
        {selectedUsers.length > 0 && (
          <Pressable className="bg-blue-500 rounded-lg py-3 mb-4"
          onPress={() => setShowModal(true)}>
            <Text className="text-white text-center font-medium text-base">Message</Text>
          </Pressable>
        )}

            {/* User List */}
            <ScrollView className="flex-1">
              {users.map((user, index) => (
                <View key={index} className="bg-white rounded-lg border border-gray-300 p-4 mb-3">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center flex-1">
                      {/* Checkbox */}
                      <Pressable
                        onPress={() => toggleUserSelection(user.id + index)}
                        className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                          selectedUsers.includes(user.id + index) ? "bg-blue-500 border-blue-500" : "border-gray-400"
                        }`}
                      >
                        {selectedUsers.includes(user.id + index) && <Text className="text-white text-xs">✓</Text>}
                      </Pressable>

                      {/* User Info */}
                      <View className="flex-1">
                        <View className="flex-row items-center justify-between mb-1">
                          <Text className="text-gray-800 text-xm">
                            {user.name} | {user.class} | {user.gender}
                          </Text>
                          <Text className="text-gray-800 text-sm font-medium ml-10">{user.id}</Text>
                        </View>

                        <View className="flex-row ml-3 space-x-2">
                          <Text className="text-gray-600 text-sm mt-1"
                          style={{marginLeft: -10}}>
                              {user.date} | {user.phone}
                          </Text>
                          <Pressable className="bg-blue-500 p-2 mr-1 ml-auto rounded">
                              <FontAwesome name="pencil" size={14} color="#fff" />
                          </Pressable>
                          <Pressable className="bg-red-500 p-2 rounded">
                              <FontAwesome name="trash" size={14} color="#fff" />
                          </Pressable>
                      </View>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Modal for Message */}
            <Modal
            visible={showModal}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowModal(false)}
            >
              <Pressable
                className="flex-1 items-center justify-center"
                style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                onPress={() => setShowModal(false)}
              >
                <View
                  className="bg-white rounded-lg p-4 shadow-lg"
                  style={{ width: 340, maxHeight: 700 }}
                  onStartShouldSetResponder={() => true}
                >
                  {/* Close Button */}
                  <Pressable onPress={() => setShowModal(false)} className="absolute top-3 right-3 z-10">
                    <FontAwesome5 name="times" size={16} color="#6B7280" />
                  </Pressable>
                  {/* <View></View> */}
                  <Text className='text-gray-800 text-xl border-b py-2 border-gray-300'>Message</Text>
                  <View className='space-y-4'>
                    <View>
                        <Text className="text-gray-700 font-medium mb-2 mt-2">Subject</Text>
                        <TextInput
                        value={message}
                        onChangeText={setMessage}
                        placeholder="Type here"
                        placeholderTextColor="#9CA3AF"
                        className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                        multiline
                        />
                    </View>
                    
                    {/* Remark */}
                      <View>
                      <Text className="text-gray-700 font-medium mb-2 mt-2">Remark</Text>
                      <TextInput
                      value={remark}
                      onChangeText={setRemark}
                      placeholder="Type here"
                      placeholderTextColor="#9CA3AF"
                      className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                      multiline
                      style={{ height: 100, textAlignVertical: 'top' }}
                      />
                      </View>

                      <View className='flex-row justify-between items-center mt-4'>
                        <Pressable
                          onPress={() => setsentMessage(!sentMessage as any)}
                          className="flex-row items-center"
                        >
                          <View className={`w-5 h-5 border-2 rounded mr-2 ${sentMessage ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                            {sentMessage && (
                              <FontAwesome name="check" size={12} color="white" style={{ textAlign: 'center', lineHeight: 16 }} />
                            )}
                          </View>
                          <Text className="text-gray-700">Send the message to all admins</Text>
                        </Pressable>
                      </View>

                      <Pressable onPress={() =>{ 
                        setShowModal(false);
                        setModalVisible(true);
                      }}
                      >
                        <View className="bg-blue-500 rounded-lg py-3 mt-4">
                          <Text className="text-white text-center font-medium text-base">Send</Text>
                        </View>
                      </Pressable>
                  </View>
                </View>
              </Pressable>
            </Modal>
          </View>
          {/* success message */}
          <Modal
            visible={modalVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setModalVisible(false)} 
          >
            <Pressable
              className="flex-1 items-center justify-center"
              style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
              onPress={() => setModalVisible(false)}
            >
              <View
                                      className='bg-white  items-center rounded-lg'
                                      style={{ width: 300, height: 150 }}
                                      onStartShouldSetResponder={() => true}
                                  >
                                      {/* Close Button */}
                                      <Pressable 
                                          onPress={() => setModalVisible(false)}
                                          className="absolute top-3 right-3"
                                      >
                                          <FontAwesome5 name="times" size={16} color="#6B7280" />
                                      </Pressable>
                                      <View className='flex-col items-center justify-center m-6 p-6' style={{ width: 280 }}>
                                          {/* Success Icon */}
                                          <View className="w-14 h-14 bg-blue-500 rounded-full items-center justify-center mb-4">
                                              <FontAwesome5 name="check" size={24} color="#ffffff" />
                                          </View>
                                          {/* Success Message */}
                                          <Text className="text-gray-800 text-center text-lg">
                                              Your Message sent successfully
                                          </Text>
                                      </View>
                                  </View>
                              </Pressable>
                          </Modal>
        </View>
    )

};
export default Admin_communication;