import React from 'react';
import { useState } from 'react';   
import { View, Text, ScrollView, Image, Pressable, TextInput, Modal } from 'react-native';
import { useRouter } from  'expo-router'; 
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useLocalSearchParams } from 'expo-router';
import BottomBar from '@/components/BottomBar';

const getStr = (val: any) => typeof val === 'string' ? val : (Array.isArray(val) ? val[0] : '');

const Edit_student = () => {
     
    const [modalVisible, setModalVisible] = useState(false);
    const router = useRouter();
    const params = useLocalSearchParams();
    console.log(params); 
    const [name, setName] = useState(getStr(params.name));
    const [group, setGroup] = useState(getStr(params.group));
    const [roll, setRoll] = useState(getStr(params.roll));
    const [dob, setDob] = useState(getStr(params.dob));
    const [gender, setGender] = useState(getStr(params.gender));
    const [nationality, setNationality] = useState(getStr(params.nationality));
    const [motherTongue, setMotherTongue] = useState(getStr(params.motherTongue));
    const [religion, setReligion] = useState(getStr(params.religion));
    const [caste, setCaste] = useState(getStr(params.caste));
    const [bloodGroup, setBloodGroup] = useState(getStr(params.bloodGroup));
    const [contact, setContact] = useState(getStr(params.contact));
    const [aadhar, setAadhar] = useState(getStr(params.aadhar));
    const [address, setAddress] = useState(getStr(params.address));

    return (
        <ScrollView>
            {/* dashboard  */}
            <View>
                <View className='flex-row items-center justify-between border-b h-18 border-b-gray-300'>
                        {/* baricon+dashboard */}
                        <View className='flex-row items-center px-3 m-4 ml-3'>
                            <FontAwesome name="bars" size={20} color="#6b7280"/>
                            <Text className='ml-2 font-semibold text-xl text-gray-700 '>DashBoard</Text>
                        </View>
                        {/* bell+ profile + caret-down */}
                        <View className='flex-row items-center justify-between mr-4'>
                            <Pressable onPress={()=> router.push('/NotificationScreen')}>
                                <FontAwesome name="bell-o" size={20} color="#6b7280"/>
                            </Pressable>
                            <Image
                            source={{uri: 'https://randomuser.me/api/portraits/men/1.jpg'}}
                            className='w-8 h-8 rounded-full m-2'
                            />
                            <FontAwesome name="caret-down" size={18} color="#6b7280"></FontAwesome>
                        </View>
                </View>
            </View>
        {/* navigation line */}
            <View className="flex-row items-center justify center mt-3 ml-6">
                <Pressable onPress={()=> router.replace('/Student')}>
                <Text className='text-sm underline text-gray-500'>Student</Text>
                </Pressable>
                <Text className='text-sm mx-1 text-gray-600'>&gt;</Text>
                <Text className='text-sm text-gray-800'>Edit Student</Text>
            </View>

            <Text className='text-lg ml-6 mt-4'>Student Details</Text>
            <View className="ml-6 mt-1 mb-1 bg-gray-500" style={{height: 1, width: 130}} />

            <View className='flex-col ml-6'>
                            {/* name */}
                            <View className='flex-row items-center mt-2'>
                                <Text className='text-gray-800 text-base mt-3 '>Name</Text>
                                <Text className="text-green-500 text-xs mt-2 ml-1">*</Text>
                            </View>
                        
                            <View className='border p-1 mb-1 px-2 mt-2 rounded'
                                style={{width: 310, borderColor: '#E0E0E0', borderWidth: 1}}
                            >
                                <TextInput
                                value={name}
                                onChangeText={setName}
                                placeholder='Enter your name'
                                placeholderTextColor="#BDBDBD"
                                style={{width: 295, alignSelf: 'center',height: 40, fontSize: 12}}
                                />
            
                            </View>
                            {/* Group name */}
            
                            <View className='flex-row items-center mt-1'>
                                <Text className='text-gray-800 text-base mt-2 '>Group Name</Text>
                                <Text className="text-green-500 text-xs mt-1 ml-1">*</Text>
                            </View>
                        
                            <View className='border p-1 mb-1 px-2 mt-2 rounded'
                                style={{width: 310, borderColor: '#E0E0E0', borderWidth: 1}}
                            >
                                <TextInput
                                value={group}
                                onChangeText={setGroup}
                                placeholder='Enter your group name'
                                placeholderTextColor="#BDBDBD"
                                style={{width: 295, alignSelf: 'center',height: 40, fontSize: 12}}
                                />
                            </View>
            
                            {/* Roll Number */}
            
                            <View className='flex-row items-center mt-1'>
                                <Text className='text-gray-800 text-base mt-2 '>Roll Number</Text>
                                <Text className="text-green-500 text-xs mt-1 ml-1">*</Text>
                            </View>
                        
                            <View className='border p-1 mb-1 px-2 mt-2 rounded'
                                style={{width: 310, borderColor: '#E0E0E0', borderWidth: 1}}
                            >
                                <TextInput
                                value={roll}
                                onChangeText={setRoll}
                                placeholder='Enter your roll number'
                                placeholderTextColor="#BDBDBD"
                                style={{width: 295, alignSelf: 'center',height: 40, fontSize: 12}}
                                />
            
                            </View>
                        </View>
            
            {/* row flex 2nd part of form */}
                        <View className='flex-row justify-between ml-6 mt-4'>
                            {/* {/ */}
                            <View className="flex-1 mr-2">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Date of Birth</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2" 
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}
                                >
                                    <TextInput
                                        value={dob}
                                        onChangeText={setDob}
                                        placeholder="Enter your DOB"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
            
                            <View className="flex-1 mr-8">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Gender</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2"
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}>
                                    <TextInput
                                        value={gender}
                                        onChangeText={setGender}
                                        placeholder="Enter your gender"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
                        </View>
            
                        <Text className='text-lg ml-6 mt-4'>Student Personal Details</Text>   
            {/* personal detail section */}
            {/* Nationality + Mother Tongue */}
                        <View className='flex-row justify-between ml-6 mt-4'>
                            <View className="flex-1 mr-2">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Nationality</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2" 
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}
                                >
                                    <TextInput
                                        value={nationality}
                                        onChangeText={setNationality}
                                        placeholder="Enter your nationality"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
            
                            <View className="flex-1 mr-8">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Mother Tongue</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2"
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}>
                                    <TextInput
                                        value={motherTongue}
                                        onChangeText={setMotherTongue}
                                        placeholder="Enter your mother tongue"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
                        </View>
                        {/* Religion + Caste */}
                        <View className='flex-row justify-between ml-6 mt-4'>
                            <View className="flex-1 mr-2">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Religion</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2" 
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}
                                >
                                    <TextInput
                                        value={religion}
                                        onChangeText={setReligion}
                                        placeholder="Enter your religion"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
            
                            <View className="flex-1 mr-8">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Caste</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2"
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}>
                                    <TextInput
                                        value={caste}
                                        onChangeText={setCaste}
                                        placeholder="Enter your caste"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
                        </View>
            
            {/* blood group aadhar number */}
            <View className='flex-row justify-between ml-6 mt-4'>
                            <View className="flex-1 mr-2">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Blood Group</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2" 
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}
                                >
                                    <TextInput
                                        value={bloodGroup}
                                        onChangeText={setBloodGroup}
                                        placeholder="Enter your blood group"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
            
                            <View className="flex-1 mr-8">
                                <View className="flex-row items-center">
                                    <Text className="text-gray-800 text-base">Contact Number</Text>
                                    <Text className="text-green-500 text-xs -mt-2 ml-1">*</Text>
                                </View>
                                <View className="border rounded px-2 mt-2"
                                style={{width:150, borderColor: '#E0E0E0', borderWidth: 1 }}>
                                    <TextInput
                                    value={contact}
                                    onChangeText={setContact}
                                        placeholder="Enter your contact"
                                        placeholderTextColor="#BDBDBD"
                                        style={{ height: 40, fontSize: 12 }}
                                    />
                                </View>
                            </View>
                        </View>
            
                        <View className='flex-col ml-6'>
                            {/* name */}
                            <View className='flex-row items-center mt-2'>
                                <Text className='text-gray-800 text-base mt-3 '>Aadhar Number</Text>
                                <Text className="text-green-500 text-xs mt-2 ml-1">*</Text>
                            </View>
                        
                            <View className='border p-1 mb-1 mt-2 rounded'
                                style={{width: 310, borderColor: '#E0E0E0', borderWidth: 1}}
                            >
                                <TextInput
                                className='px-2'
                                value={aadhar}
                                onChangeText={setAadhar}
                                placeholder='Enter your aadhar number'
                                placeholderTextColor="#BDBDBD"
                                keyboardType='number-pad'
                                style={{width: 295, alignSelf: 'center',height: 40, fontSize: 12}}
                                />
            
                            </View>
                            {/* Group name */}
            
                            <View className='flex-row items-center mt-1'>
                                <Text className='text-gray-800 text-base mt-2 '>Address</Text>
                                <Text className="text-green-500 text-xs mt-1 ml-1">*</Text>
                            </View>
                        
                            <View className='border p-1 mb-1 px-4 mt-2 rounded'
                                style={{width: 310, borderColor: '#E0E0E0', borderWidth: 1}}
                            >
                                <TextInput
                                value={address}
                                onChangeText={setAddress}
                                className='px-2'
                                placeholder='Enter your address'
                                placeholderTextColor="#BDBDBD"
                                style={{width: 295, alignSelf:'flex-start', height: 80, fontSize: 14}}
                                />
                            </View>
                        </View>
            
                        {/* buttons */}
            
                        <View className='flex-row items-center justify-center mt-3 mb-2'>
                                <Pressable 
                                className='bg-green-600 px-23 py-3 mr-2 items-center rounded'
                                style={{width: 310}}
                                onPress={() => setModalVisible(true)}
                                // onPress={() => {/* Edit logic */}}
                                >
                                    <Text className='text-white font-bold'>Update</Text>
                                </Pressable>
                                
                        </View>

            {/* bottom bar */}
            <BottomBar/>

                    <Modal
                    visible={modalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setModalVisible(false)}
                    >
                        {/* outer screen pe tap karne pe close */}
                    <Pressable 
                        className="flex-1 items-center justify-center"
                        style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                        onPress={()=> setModalVisible(false)}
                    >
                        {/* modal pe press karne pe */}
                        <Pressable 
                        className="bg-white rounded-lg p-6 w-80 items-center shadow-lg"
                        onPress={(e)=>e.stopPropagation()}
                        >
                        <View className="bg-green-600 rounded-full p-3 mb-3">
                            <FontAwesome name="check" size={32} color="#FFFFFF" />
                        </View>
                        <Text className="text-lg text-center mb-2">
                            Student details have been <Text className="text-green-600 font-bold">Edited</Text> successfully.
                        </Text>
                        <Pressable
                            className="absolute top-2 right-2"
                            onPress={() => setModalVisible(false)}
                        >
                            <FontAwesome name="close" size={20} color="#888" />
                        </Pressable>
                        </Pressable>
                    </Pressable>
                    </Modal>
        </ScrollView>
    )
};

export default Edit_student;