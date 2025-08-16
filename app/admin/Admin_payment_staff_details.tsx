import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, TextInput} from 'react-native';
import { Feather, FontAwesome5} from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';
import Navbar from '../../components/Navbar';
import AdminDashboard from './AdminDashboard';


const Admin_payment_staff_details = () => { 
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    
    const onChange = (event: any, selectedDate?: Date | undefined) => {
        setShowPicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    }
    
    const [isStaffExpanded, setisStaffExpanded] = useState(false);
    const [isParentsExpanded, setIsParentsExpanded] = useState(false);
    const [isGuardianExpanded, setIsGuardianExpanded] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const StaffData = {
            StaffId: '59248',
            Name: '789456',
            Education: 'Kumar',
            gender: 'Male',
            Position: '8',
            employmentType: 'Full Time',
            nationality: 'Indian',
            motherTongue: 'Hindi',
            religion: 'Hindu',
            aadharNumber: '310051051184',
            phoneNumber: '8002053441',
            Email: '@gmail.com',
            salary: '30000',
            DOB: '2001-04-10',
            address: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    };

    const DetailRow = ({ label, value }: { label: string; value: string }) => (
            <View className=" flex-row justify-between py-2 border-b border-gray-100">
                <Text className="text-gray-600 text-sm mb-1">{label}</Text>
                <Text className="text-gray-800 font-semibold text-sm leading-5">{value}</Text>
            </View>
    );
    return (
        <View className='flex-1 bg-gray-100'>
            <Navbar/>

            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/Admin_payments')}>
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

            <ScrollView className="flex-1 px-4">
                        
            
                            {/* Staff Details Section */}
                            <View className="bg-white rounded-lg mt-6 mb-4 overflow-hidden">
                                <Pressable 
                                    className="bg-blue-100 px-4 py-3 flex-row justify-between items-center"
                                    onPress={() => setisStaffExpanded(!isStaffExpanded)}
                                >
                                    <Text className="text-blue-800 font-semibold">Staff Details</Text>
                                        <View className='flex-row ml-auto items-center'>
                                            {isStaffExpanded && (
                                                <>
                                                <Pressable className="bg-blue-500 p-2 mr-1 rounded"
                                                onPress={()=> router.replace('/admin/Admin_update_liveclass')}>
                                                    <FontAwesome name="pencil" size={12} color="#fff" />
                                                </Pressable>
                                                <Pressable className="bg-red-500 p-2 rounded"
                                                onPress={()=> setModalVisible(true)}>
                                                    <FontAwesome name="trash" size={12} color="#fff" />
                                                </Pressable>
                                                </>
                                                
                                            )}

                                        </View>
                                        <Feather 
                                            name={isStaffExpanded ? "chevron-up" : "chevron-down"} 
                                            size={20} 
                                            color="#1e40af" 
                                        />
                                </Pressable>
                                
                                {isStaffExpanded && (
                                    <View className="px-4 py-3">
                                        <DetailRow label="Form Number" value={StaffData.StaffId} />
                                        <DetailRow label="Admission Number" value={StaffData.Name} />
                                        <DetailRow label="Name" value={StaffData.Education} />
                                        <DetailRow label="Class" value={StaffData.gender} />
                                        <DetailRow label="Date of Birth" value={StaffData.DOB} />
                                        <DetailRow label="Gender" value={StaffData.Position} />
                                        <DetailRow label="Nationality" value={StaffData.nationality} />
                                        <DetailRow label="Mother Tongue" value={StaffData.motherTongue} />
                                        <DetailRow label="Religion" value={StaffData.religion} />
                                        {/* <DetailRow label="Caste" value={StaffData.caste} /> */}
                                        {/* <DetailRow label="Blood Group" value={StaffData.bloodGroup} /> */}
                                        <DetailRow label="Aadhar Number" value={StaffData.aadharNumber} />
                                        <DetailRow label="Phone Number" value={StaffData.phoneNumber} />
                                        
                                        {/* Address Section */}
                                        <View className="py-2 border-b border-gray-100">
                                            <Text className="text-gray-600 text-sm mb-1">Address</Text>
                                            <Text className="text-gray-800 font-semibold text-sm leading-5">
                                                {StaffData.address}
                                            </Text>
                                        </View>
                                    </View>
                                )}
                            </View>
                </ScrollView>

        </View>
    );
}

export default Admin_payment_staff_details;