import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal } from 'react-native';
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import Navbar from '../../components/Navbar';
import { useRouter } from 'expo-router';

const Admin_Feenotice_sent = () => {
    const router = useRouter();
    const [searchText, setSearchText] = useState('');
    const [dropdownVisible, setDropdownVisible] = useState(false);
    
    // Sample student data
    const students = [
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
        { name: 'Student Name', class: 'Class 1', admissionNumber: 'Admission Number', courseCode: 'Course Code' },
    ];
    return (
        <Navbar/>
    )
};
export default Admin_Feenotice_sent;