import React from 'react';
import { useState } from 'react';
import { View, Text, Pressable, Image, ScrollView,  Modal, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { TextInput } from 'react-native-paper';
import * as Clipboard from 'expo-clipboard';
// import { MaterialIcons } from '@expo/vector-icons';
import BottomBar from '@/components/BottomBar';

const students = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: "Abhinav Kumar",
    roll: "316606",
    group: "Group 1",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    dob: "14-8-2002",
    gender: "Male",
    nationality: "Indian",
    motherTongue: "Hindi",
    religion: "Hindu",
    caste: "General",
    bloodGroup: "A+",
    father: "Vivek Kumar",
    aadhar: "8954422562571",
    contact: "9999999999",
    address: "Patna, Bihar",
  }));

  const student = {
    name: "Abhinav Kumar",
    group: "Group 1",
    roll: "316606",
    dob: "14-8-2002",
    gender: "Male",
    nationality: "Indian",
    motherTongue: "Hindi",
    religion: "Hindu",
    caste: "General",
    bloodGroup: "A+",
    contact: "9999999999",
    aadhar: "8954422562571",
    address: "Patna, Bihar",
  };


const DetailRow: React.FC <{ label: string ; value: string }> =({label,value}) => (
    <View style={{ flexDirection: 'row', marginBottom: 6 }}>
      <Text style={{ width: 110, color: '#222' }}>{label}</Text>
      <Text style={{ color: '#222' }}> : </Text>
      <Text style={{ flex: 1, color: '#222' }}>{value}</Text>
    </View>
  );
  

const Student: React.FC = () => {
    const [showLinkBox, setShowLinkBox] = useState(false);
    const gitCommand = 'git clone https://git.drupalcode.org/project/dummy_link.gitcd dummy_link';
    const [modalVisible, setModalVisible] = useState(false);
    const [modalDikhao, setModalDikhao] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const router = useRouter();

    const handleCopy = () => {
        Clipboard.setStringAsync(gitCommand);
        // Optionally show a toast/snackbar here
      };
    return(
        <View className='flex-1 font-poppins bg-white'>
            {/* navbar */}
            <View className='flex-row items-center justify-between border-b h-18 border-b-gray-300'>
                    {/* baricon+dashboard */}
                    <View className='flex-row items-center px-3 m-4 ml-2'>
                        <FontAwesome name="bars" size={20} color="#6b7280"/>
                        <Text className='ml-2 font-semibold text-xl font-poppins text-gray-700 '>DashBoard</Text>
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
{/* navigation line */}
            <View className='flex-row items-center ml-5 mt-3'>
                <Pressable onPress={()=> router.replace('/Home_Screen')}>
                    <Text className='text-xs+1 underline text-gray-500'>Home</Text>
                </Pressable>
                <Text className='text-gray-600 text-xs+1 m-1'> &gt;</Text>
                <Text className='text-gray-800 text-xs+1'>Student</Text>
            </View>
{/*student detail */}
            <View className="flex-row items-center justify-between mt-3 mr-4">
                <Text className='text-lg ml-5'>Student Details</Text>
                <Pressable 
                onPress={()=> router.push('/Add_Student')}
                className='bg-green-600 px-4 py-2  rounded'>
                    <Text className='text-white text-sm font-medium '>+ Add New Student</Text>
                </Pressable>
            </View>
{/* generate student link  */}
            <View className='flex-row items-center justify-between ml-2 mt-3'>
                <Pressable 
                onPress={()=> setShowLinkBox(true)}
                className='bg-blue-600 px-2 py-2 ml-2 rounded flex-row items-center justify-between'>
                    <FontAwesome name="link" size={16} color="#FFFFFF"/>
                    <Text className='text-white text-xs ml-2'>Generate add student link</Text>
                </Pressable>
                <Pressable className='bg-white border border-green-600 rounded px-2 py-2 mr-16 flex-row items-center justify-between'>
                    <FontAwesome name="download" size={16} color="#16A34A"/>
                    <Text className='text-green-600 text-xs px-3'>Import Student</Text>
                </Pressable>
            </View>
            {showLinkBox && (
                <View className='bg-blue-200 flex-col items-center justify-between rounded-lg p-4 m-4'>
                    <Text className='text-center text-xm mb-2 text-gray-700'> 
                        git clone https://git.drupalcode.org/project/{'\n'} dummy_link.gitcd dummy_link
                    </Text>
                    <Pressable
                    onPress={handleCopy}
                    className='bg-blue-500 px-4 py-1 rounded shadow flex-row items-center'
                    style={{width: 120, height: 30}}>
                        <FontAwesome name="clone" size={16} color="#FFFFFF"/>
                        <Text className='text-white ml-2'>Copy Link</Text>
                    </Pressable>
                </View>
            )}
{/* search bar */}
            <View className="flex-row items-center mt-3 mx-2">
                <View
                    className="flex-row items-center bg-white border border-gray-300 rounded-lg px-2 py-2 ml-2 flex-1 shadow-sm"
                    style={{ elevation: 2, width:20 }}
                >
                    <FontAwesome name="search" size={18} color="#111827" />
                    <TextInput
                    placeholder="Search..."
                    placeholderTextColor="#9ca3af"
                    className="ml-2 text-gray-800"
                    mode="flat"
                    underlineColor="transparent"
                    style={{
                        backgroundColor: 'white',
                        height: 20,
                        borderRadius: 8,
                        paddingVertical: 0,
                        paddingHorizontal: 0,
                        marginLeft: 6,
                        fontSize: 16,
                        elevation: 0,
                    }}
                    theme={{
                        colors: {
                        primary: '#6366f1',
                        background: 'white',
                        },
                    }}
                    />
                </View>

                {/* Filter Button */}
                <Pressable
                    className="bg-white border border-gray-300 rounded-lg px-4 py-3 flex-row items-center ml-3 mr-3"
                    style={{ elevation: 2 }}
                >
                    <FontAwesome name="filter" size={18} color="#9ca3af" />
                    <Text className="ml-2 text-gray-800">Filter</Text>
                </Pressable>
            </View>

    {/* cards */}
            {/* Total Students */}
            <Text className="text-base underline font-medium text-gray-700 mt-4  mb-2 ml-4">
            Total Students : {students.length}
            </Text>

            <ScrollView>
            {/* Student List */}
                <View className="px-2 mt-2 ml-2 mr-2">
                {students.map((student) => (
                    <View
                    key={student.id}
                    className="flex-row items-center bg-white border border-gray-200 rounded-lg px-3 py-3 mb-3 shadow-sm"
                    style={{ elevation: 1 }}
                    >
                        {/* Student Image */}
                        <Image
                            source={{ uri: student.image }}
                            className="w-12 h-12 rounded-full"
                        />
                        {/* Student Info */}
                        <View className="flex-1 ml-3">
                            <Text className="font-semibold mb-2 text-gray-800">{student.name} | {student.roll}</Text>
                            <Text className="text-green-600 font-medium">{student.group}</Text>
                        </View>
                        {/* Edit/Delete Icons */}
                        <View className='flex-col items-center justify-between'>
                            <View className="flex-row items-center space-x-2">
                                <Pressable
                                onPress={()=>router.push({pathname: '/Edit_student', params: student})}
                                className="bg-skyBlue p-2 rounded">
                                <FontAwesome name="pencil" size={14} color="#6b7280" />
                                </Pressable>
                                <Pressable className="bg-softPink p-2 rounded ml-2">
                                <FontAwesome name="trash" size={14} color="#6b7280" />
                                </Pressable>
                            </View>
                            {/* View More Button */}
                            <Pressable onPress={() => {
                                    // setSelectedStudent(student);
                                    // setModalVisible(true);
                                    router.push('/S_details')
                                }}
                            className="ml-3 mr-3 mt-3 mb-2">
                                <Text className="text-xs text-gray-900 underline">View More</Text>
                            </Pressable>

                        </View>
                        
                    </View>
                ))}
                </View>
            </ScrollView>


            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
                >           
                            <View className='flex-1 items-center justify-center'
                            style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                            >
                                <View className='bg-white px-3 items-center py-4 rounded m-4'>
                                {/* Header */}
                                <View className='flex-row items-center justify-between w-full mb-4'>
                                    <Text className='font-bold text-lg'>Student Details</Text>
                                    <Pressable onPress={() => setModalVisible(false)}>
                                    <Text className='text-2xl text-gray-400'
                                    style={{fontSize: 25}}>×</Text>
                                    </Pressable>
                                </View>
                                {/* Image */}
                                {selectedStudent && (
                                    <>
                                    <Image
                                        source={{ uri: selectedStudent.image }}
                                        style={{ width: 60, height: 60, borderRadius: 30, marginBottom: 10 }}
                                    />
                                    {/* Details Box */}
                                    <View className="border rounded border-gray-400 p-4 mb-5"
                                    style={{
                                        width: 280
                                    }}>
                                        <DetailRow label="Name" value={selectedStudent.name} />
                                        <DetailRow label="Student ID" value={selectedStudent.roll} />
                                        <DetailRow label="Group" value={selectedStudent.group} />
                                        <DetailRow label="DOB" value={selectedStudent.dob} />
                                        <DetailRow label="Gender" value={selectedStudent.gender} />
                                        <DetailRow label="Father Name" value={selectedStudent.father} />
                                        <DetailRow label="Aadhar No" value={selectedStudent.aadhar} />
                                        <DetailRow label="Contact Number" value={selectedStudent.contact} />
                                    </View>
                                    {/* Buttons */}
                                    <View style={{ flexDirection: 'row', justifyContent: 'center', width: 250 }}>
                                        <Pressable className='bg-green-600 px-9 py-2  items-center rounded mr-2 '
                                        onPress={() => router.replace('/Edit_student')}
                                        >
                                        <Text className='text-white font-bold'>Edit</Text>
                                        </Pressable>
                                        <Pressable
                                        className='border border-green-600 rounded px-7 py-2 bg-white mr-28'
                                        onPress={() => setModalDikhao(true)}
                                        >
                                        <Text className='text-green-600 font-bold'>Delete</Text>
                                        </Pressable>
                                    </View>
                                    </>
                                )}
                                </View>
                            </View>
                </Modal>

            

{/* bottom bar */}
            <BottomBar/>
        </View>
    )
};

export default Student;