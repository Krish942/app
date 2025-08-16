import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5} from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';
   
const Admin_Payments = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const [showModal, setShowModal] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [message, setMessage] = useState('');
    const [remark, setRemark] = useState('');
    const [month, setMonth] = useState('');

    const onChange = (event: any, selectedDate?: Date | undefined) => {
    setShowPicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
    }

    const [activeTab, setActiveTab] = useState("Teachers")
    const [searchText, setSearchText] = useState("")

    const teacher_paymentData = [
        {
        id: 1,
        name: "Name",
        subject: "Subject Taught",
        class: "Class A",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 2,
        name: "Name",
        subject: "Subject Taught",
        class: "Class A",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 3,
        name: "Name",
        subject: "Subject Taught",
        class: "Class A",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "paid",
        },
        {
        id: 4,
        name: "Name",
        subject: "Subject Taught",
        class: "Class A",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 5,
        name: "Name",
        subject: "Subject Taught",
        class: "Class A",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "paid",
        },
    ]


    const staff_paymentData = [
        {
        id: 1,
        name: "Name",
        Email: "Email",
        gender: "Female",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 2,
        name: "Name",
        Email: "Email",
        gender: "Female",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "paid",
        },
        {
        id: 3,
        name: "Name",
        Email: "Email",
        gender: "Female",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 4,
        name: "Name",
        Email: "Email",
        gender: "Female",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "pending",
        },
        {
        id: 5,
        name: "Name",
        Email: "Email",
        gender: "Female",
        dob: "DOB",
        contact: "12345789012",
        amount: 25000,
        status: "paid",
        },
    ]

    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>

            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/AdminDashboard')}>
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

    
            <Text className="text-lg font-semibold ml-4 mt-4  mb-3 underline text-gray-800">Payments</Text>


            {/* Search and Filter */}
            <View className='flex-row items-center mb-4 px-3 gap-2'>
                <View className='flex-1 bg-white rounded-lg px-3 py-2 flex-row items-center border border-gray-200'>
                    <FontAwesome name="search" size={16} color="#9CA3AF" />
                    <Text className='ml-2 text-gray-400 flex-1'>Search...</Text>
                </View>
                <Pressable className='bg-white rounded-lg px-4 py-2 flex-row items-center border border-gray-200'>
                    <FontAwesome name="filter" size={16} color="#6B7280" />
                    <Text className='ml-2 text-gray-600'>Filter</Text>
                </Pressable>
            </View>

            <View className='flex-row justify-between gap-2 px-4 mb-4'>
                <Text className='text-gray-700 text-base'>Total Student: <Text className='font-semibold'>23467</Text></Text>
                <Text className='text-blue-500 text-base font-semibold'>Collect Amount: 1,00,000</Text>
            </View>

                    
            {/* Tab Navigation */}
            <View className="bg-white px-2 py-2 border-b ml-4 mr-4 border-gray-200">
                <View className="flex-row bg-gray-100 rounded-lg p-1">
                <Pressable
                    onPress={() => setActiveTab("Teachers")}
                    android_ripple={{ color: '#e5e7eb' }}
                    className={`flex-1 py-2 px-4 rounded-md ${activeTab === "Teachers" ? "bg-blue-500" : "bg-transparent"}`}
                >
                    <Text className={`text-center font-medium ${activeTab === "Teachers" ? "text-white" : "text-gray-600"}`}>
                    Teachers
                    </Text>
                </Pressable>
                <Pressable
                    onPress={() => setActiveTab("Staffs")}
                    android_ripple={{ color: '#e5e7eb' }}
                    className={`flex-1 py-2 px-4 rounded-md ${activeTab === "Staffs" ? "bg-blue-500" : "bg-transparent"}`}
                >

                    <Text className={`text-center font-medium ${activeTab === "Staffs" ? "text-white" : "text-gray-600"}`}>
                    Staffs
                    </Text>
                </Pressable>
                </View>
            </View>

            {/* Payment Records List */}
            {activeTab === "Teachers" && (
            <ScrollView className="flex-1 px-4 py-2">
                {teacher_paymentData.map((payment) => (
                <View key={payment.id} className="bg-white rounded-lg p-4 mb-3 border border-gray-200">
                    {/* Payment Info */}
                    <View className=" flex-row mb-3">
                        <Pressable onPress={() => router.push('/admin/Admin_payment_teacher_details')}
                            android_ripple={{ color: '#e5e7eb' }}>
                        <Text className="text-blue-600 font-medium text-base mb-1">{payment.name} </Text>
                        </Pressable>
                        <Text className="text-gray-600 font-medium text-base mb-1">| {payment.subject} </Text>
                        <Text className="text-gray-600 font-medium text-base mb-1">| {payment.class}</Text>
                    </View>

                    {/* Amount */}
                    <View className="flex-row justify-between mb-3">
                        <Text className="text-gray-600 text-sm">
                            {payment.dob} | {payment.contact} | Contact Number
                        </Text>
                        <Text className="text-gray-800 font-semibold text-right">₹ {payment.amount.toLocaleString()}</Text>
                    </View>

                    {/* Payment Button */}
                    <Pressable
                    disabled={payment.status === "paid"}
                    android_ripple={{ color: '#e5e7eb' }}
                    className={`py-3 rounded-lg ${payment.status === "paid" ? "bg-green-500" : "bg-blue-500"}`}
                    onPress={() => {
                        if (payment.status !== "paid") {
                        setShowModal(true);
                        }
                    }}  
                    >

                        <Text className="text-white font-semibold text-center text-base">
                            {payment.status === "paid" ? "Paid" : "Pay"}
                        </Text>
                    </Pressable>
                </View>
                ))}
            </ScrollView>
            )}

            {activeTab === "Staffs" && (
            <ScrollView className="flex-1 px-4 py-2">
                {staff_paymentData.map((payment) => (
                <View key={payment.id} className="bg-white rounded-lg p-4 mb-3 border border-gray-200">
                    {/* Payment Info */}
                    <View className=" flex-row mb-3">
                        <Pressable onPress={() => router.push('/admin/Admin_payment_staff_details')}
                            android_ripple={{ color: '#e5e7eb' }}>
                        <Text className="text-blue-600 font-medium text-base mb-1">{payment.name} </Text>
                        </Pressable>
                        <Text className="text-gray-600 font-medium text-base mb-1">| {payment.Email} </Text>
                        {/* <Text className="text-gray-600 font-medium text-base mb-1">| {payment.gender}</Text> */}
                    </View>

                    {/* Amount */}
                    <View className="flex-row justify-between mb-3">
                        <Text className="text-gray-600 text-sm">
                            {payment.dob} | {payment.contact} | {payment.gender}
                        </Text>
                        <Text className="text-gray-800 font-semibold text-right">₹ {payment.amount.toLocaleString()}</Text>
                    </View>

                    {/* Payment Button */}
                    <Pressable
                    disabled={payment.status === "paid"}
                    android_ripple={{ color: '#e5e7eb' }}
                    className={`py-3 rounded-lg ${payment.status === "paid" ? "bg-green-500" : "bg-blue-500"}`}
                    onPress={() => {
                        if (payment.status !== "paid") {
                        setShowModal(true);
                        }
                    }}   
                    >
                        <Text className="text-white font-semibold text-center text-base">
                            {payment.status === "paid" ? "Paid" : "Pay"}
                        </Text>
                    </Pressable>
                </View>
                ))}
            </ScrollView>
            )}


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
                              <Text className='text-gray-800 text-xl border-b py-2 border-gray-300'>Payment</Text>
                              <View className='space-y-4'>
                                <View>
                                    <Text className="text-gray-700 font-medium mb-2 mt-2">Salary Paid</Text>
                                    <TextInput
                                    value={message}
                                    onChangeText={setMessage}
                                    placeholder="Type here"
                                    placeholderTextColor="#9CA3AF"
                                    className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                                    multiline
                                    />
                                </View>

                                {/* Month */}
                                <View>
                                    <Text className="text-gray-700 font-medium mb-2 mt-2">Month</Text>
                                    <TextInput
                                    value={month}
                                    onChangeText={setMonth}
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
                      {/* </View> */}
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
                                                          Payment Sent Successfully!
                                                      </Text>
                                                  </View>
                                              </View>
                                          </Pressable>
                                      </Modal>
        </View>
    );
}

export default Admin_Payments;