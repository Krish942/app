import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useNavigation } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo } from 'react';

const getIconComponent = (iconType: string) => {
    switch (iconType) {
      case 'Material':
        return MaterialIcons;
      case 'MaterialCommunity':
        return MaterialCommunityIcons;
      case 'AntDesign':
        return AntDesign;
      case 'FontAwesome':
      default:
        return FontAwesome;
    }
  };

// Teacher-specific menu items
const teacherMenuItems = [
    { icon: 'dashboard', iconType: 'Material', label1: 'Dashboard', screen: 'teacher/TeacherDashboard'},
    { icon: 'group', iconType: 'Material', label1: 'Student Attendance', screen: 'teacher/StudentAttendance'},
    { icon: 'person-add', iconType: 'Material', label1: 'My Attendance', screen: 'teacher/Teacher_attendance'},
    { icon: 'schedule', iconType: 'Material', label1: 'Class Schedule', screen: 'teacher/Teacher_classschedule'},
    // { icon: 'school', iconType: 'Material', label1: 'Attendance', screen: 'teacher/Attendance'},
    { icon: 'assignment', iconType: 'Material', label1: 'Assignments', screen: 'teacher/Teacher_assignment'},
    { icon: 'book', iconType: 'Material', label1: 'Home Works', screen: 'teacher/Teacher_homework'},
    { icon: 'chat', iconType: 'Material', label1: 'Chats', screen: 'teacher/Teacher_chats'},
    { icon: 'folder', iconType: 'FontAwesome', label1: 'Library', screen: 'teacher/Teacher_Library'},
    { icon: 'card-membership', iconType: 'Material', label1: 'Admit Card / Report Card', screen: 'teacher/Teacher_admit_report_card'},
    // { icon: 'description', iconType: 'Material', label1: 'Report Card', screen: 'teacher/ReportCard'},
    { icon: 'edit', iconType: 'Material', label1: 'Exam', screen: 'teacher/Teacher_exam'},
    { icon: 'computer', iconType: 'Material', label1: 'Course', screen: 'teacher/Teacher_course'},
    // { icon: 'notifications', iconType: 'Material', label1: 'Notifications', screen: 'teacher/NotificationScreen'},
    { icon: 'settings', iconType: 'Material', label1: 'Settings', screen: 'Settings'},
];

const Teacher_sidebar: React.FC<DrawerContentComponentProps> = (props) => {
    const activeRouteName = useMemo(() => props.state.routes[props.state.index].name, [props.state]);
    
    return(
        <DrawerContentScrollView {...props} style={{ paddingTop: 0, backgroundColor: 'white' }}>
            {/* Teacher Navbar inside sidebar */}
            <View className="flex-row items-center px-4 py-1 border-b border-gray-200">
                
                <Image
                    source={{uri: 'https://randomuser.me/api/portraits/women/1.jpg'}}
                    className='w-10 h-10 rounded-full ml-1 mr-2 mb-2'
                />
                <View className="mb-2">
                <Text className="font-medium text-gray-400 text-xs">Good Morning</Text>
                <Text className="font-semibold text-xm">Mrs. Sarah Johnson</Text>
                <Text className="font-medium text-blue-500 text-xs">Mathematics Teacher</Text>
                </View>
                <Pressable
                    onPress={() => router.replace('/teacher/TeacherSplash')}
                    className="w-10 h-10 ml-6 bg-white rounded-full items-center justify-center"
                >
                    <Feather name="log-out" size={20} color="#1f2937" />
                </Pressable>
            </View>
            
            <View className="mt-2">
                <Text className="ml-5 text-gray-600 font-medium">Teacher Menu</Text>
            {teacherMenuItems.map((item, idx) => {
                const IconComponent = getIconComponent(item.iconType);
                const isActive = activeRouteName === item.screen;
                
                return (
                    <LinearGradient
                        key={item.label1}
                        colors={isActive ? ['#60a5fa', '#0547C8'] : ['transparent', 'transparent']}
                        style={{
                            borderRadius: 5,
                            marginHorizontal: 10,
                            marginVertical: 1,  
                        }}
                        start={{ x: 1, y: 0 }}
                        end={{ x: 0, y: 1 }}
                    >
                    <DrawerItem
                    pressColor="transparent"
                    key={item.label1}
                    label={() => (
                        <Text className={isActive ? "text-base font-medium text-white" :"text-gray-800 text-base font-medium"}
                        style={item.label1 === "Report Card" ? { marginLeft: 3 } : {}}
                        >{item.label1}
                        </Text>
                    )}
                    icon={() => (
                        <IconComponent 
                        name={item.icon as any} 
                        size={item.label1=== "Report Card" ? 26:20} 
                        color={isActive ? "white" : "#3B82F6"} 
                        style={{ width: 28,
                            ...(item.label1 === "Report Card" ? { marginLeft: -3 } : {})
                         }} />
                    )}
                    onPress={() => {
                        
                        if (props.navigation) {
                        props.navigation.navigate(item.screen as never);
                        props.navigation.closeDrawer();
                        }
                    }}
                    style={{ marginLeft: 0, marginRight: 0 }}
                    />
                    </LinearGradient>
                );
            })}
            </View>
        </DrawerContentScrollView>
    )
};

export default Teacher_sidebar; 