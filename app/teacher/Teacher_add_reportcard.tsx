import React, { useState , useEffect} from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Navbar from '../../app/components/NavBar';
import { useRouter } from 'expo-router';

const Teacher_add_admitcard = () => {
    const router = useRouter();
    const [examination, setExamination] = useState('');
    const [className, setClassName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [showModal , setShowModal] = useState(false);
    const [endTime, setEndTime] = useState('');
    const [subjects, setSubjects] = useState([
        { id: 1, subject: '', examDate: '' },
        { id: 2, subject: '', examDate: '' }
    ]);
    const [hindi, setHindi] = useState('');
    const [english, setEnglish] = useState('');
    const [math, setMath] = useState('');
    const [science, setScience] = useState('');
    const [socialScience, setSocialScience] = useState('');
    const [classTeacher, setClassTeacher] = useState('');

    const addSubject = () => {
        const newSubject = {
            id: subjects.length + 1,
            subject: '',
            examDate: ''
        };
        setSubjects([...subjects, newSubject]);
    };

    const removeSubject = (id: number) => {
        if (subjects.length > 1) {
            setSubjects(subjects.filter(subject => subject.id !== id));
        }
    };

    useEffect(() => {
        if (showModal) {
            const timer = setTimeout(() => {
                setShowModal(false);
                router.replace('/teacher/Teacher_admit_report_card');
            }, 2000);
            return () => clearTimeout(timer);//to avoid memory leaks
        }
    }, [showModal]);

    return (
        <View className='flex-1 bg-gray-50'>
            <Navbar/>
            
            {/* Header Section */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3'>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_admit_report_card')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            {/* Form Title */}
            <View className='bg-white py-4'>
                <Text className='text-2xl font-bold text-center text-black'>Report Card</Text>
            </View>

            {/* Form Content */}
            <ScrollView className='flex-1 px-4'>
                <View className='bg-white rounded-lg p-4 mb-4'>
                    {/* Basic Marks */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Basic Marks*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={examination}
                            onChangeText={setExamination}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* Total Marks */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Total Marks*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={className}
                            onChangeText={setClassName}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* Hindi */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Hindi*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={hindi}
                            onChangeText={setHindi}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* English */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>English*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3 bg-gray-50'>
                            <TextInput
                                placeholder="MM/DD/YYYY"
                                value={english}
                                onChangeText={setEnglish}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="calendar" size={16} color="#666" />
                        </View>
                    </View>
                    {/* Math */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Math*</Text>
                        <View className='flex-row items-center border border-gray-300 rounded-lg px-3 bg-gray-50'>
                            <TextInput
                                placeholder="MM/DD/YYYY"
                                value={math}
                                onChangeText={setMath}
                                className='flex-1 text-base'
                            />
                            <FontAwesome name="calendar" size={16} color="#666" />
                        </View>
                    </View>
                    {/* Science */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Science*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={science}
                            onChangeText={setScience}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* Social Science */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Social Science*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={socialScience}
                            onChangeText={setSocialScience}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* Class Teacher */}
                    <View className='mb-4'>
                        <Text className='text-gray-700 mb-2'>Class Teacher*</Text>
                        <TextInput
                            placeholder="Type here"
                            value={classTeacher}
                            onChangeText={setClassTeacher}
                            className='border border-gray-300 rounded-lg px-3 py-2 text-base bg-gray-50'
                        />
                    </View>
                    {/* Save Button */}
                    <Pressable 
                    className='bg-blue-600 rounded-md py-3 mt-2'
                    onPress={() => {
                        setShowModal(true);
                    {showModal && (
                        <></>
                    )}
                    
                    }}>
                        <Text className='text-white text-center font-medium text-lg'>Save</Text>
                    </Pressable>
                </View>

                </ScrollView>
            <Modal
                visible={showModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowModal(false)}
            >
                <Pressable 
                    className="flex-1 items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                    onPress={() => setShowModal(false)}
                >
                    <View
                        className='bg-white rounded-lg'
                        onStartShouldSetResponder={() => true}
                    >
                        {/* Close Button */}
                        <Pressable 
                            onPress={() => setShowModal(false)}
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
                                Great! successfully added the
                            </Text>
                            <Text className="text-gray-800 text-center text-lg">
                                Report Card Details.
                            </Text>
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

export default Teacher_add_admitcard;