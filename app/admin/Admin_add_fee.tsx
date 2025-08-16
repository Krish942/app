import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TextInput,Modal, Dimensions} from 'react-native';
import { Feather, FontAwesome5, Ionicons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import Navbar from '../../components/Navbar';

const Admin_add_fee = () => {
    const router = useRouter();
    const [remark, setRemark] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <View className='flex-1 bg-gray-50'>
                <Navbar/>
                    
                    {/* Header Section */}
                    <View className='bg-blue-500'>
                        <View className='flex-row items-center ml-6 py-3'>
                            <Pressable onPress={() => router.replace('/admin/Admin_FeesD')}>
                                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                            </Pressable>
                        </View>
                    </View>
        
                    {/* Form Title */}
                    <View className='flex-1 p-4 ml-3'>
                        <Text className='text-xl text-black font-semibold mb-4'>Add Fee</Text>
                        {/* fee month */}
                        <View>
                            <Text className="text-gray-700 font-medium mb-2 mt-2">Fee Month *</Text>
                            <TextInput
                                value={remark}
                                onChangeText={setRemark}
                                placeholder="Type here"
                                placeholderTextColor="#9CA3AF"
                                className="border bg-white border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                            />
                        </View>
                        {/* fee paid */}
                        <View>
                            <Text className="text-gray-700 font-medium mb-2 mt-2">Fee Paid*</Text>
                            <TextInput
                                value={remark}
                                onChangeText={setRemark}
                                placeholder="Type here"
                                placeholderTextColor="#9CA3AF"
                                className="border bg-white border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                            />
                        </View>
                        {/* other fee */}
                        <View>
                            <Text className="text-gray-700 font-medium mb-2 mt-2">Other Fee *</Text>
                            <TextInput
                                value={remark}
                                onChangeText={setRemark}
                                placeholder="Type here"
                                placeholderTextColor="#9CA3AF"
                                className="border bg-white border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                            />
                        </View>
                        {/* Payment mode */}
                        <View>
                            <Text className="text-gray-700 font-medium mb-2 mt-2">Payment Mode *</Text>
                            <TextInput
                                value={remark}
                                onChangeText={setRemark}
                                placeholder="Type here"
                                placeholderTextColor="#9CA3AF"
                                className="border bg-white border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                            />
                        </View>
                        {/* Receipt By */}
                        <View>
                            <Text className="text-gray-700 font-medium mb-2 mt-2">Receipt By *</Text>
                            <TextInput
                                value={remark}
                                onChangeText={setRemark}
                                placeholder="Type here"
                                placeholderTextColor="#9CA3AF"
                                className="border bg-white border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                            />
                        </View>

                        <Pressable onPress={() => setModalVisible(true)}
                            >
                            <View className="bg-blue-500 rounded-lg p-3"
                            style={{ marginTop: 120, alignItems: 'center' }}
                            >
                                <Text className="text-white text-center text-lg font-semibold">Submit</Text>
                            </View>
                        </Pressable>
                    </View>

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
                             Your Fee Details added successfully
                            </Text>
                        </View>
                    </View>
                </Pressable>
                </Modal>  
        </View>
    )
}

export default Admin_add_fee;