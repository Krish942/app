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
const menuItems = [
    { icon: 'dashboard', iconType: 'Material', label1: 'Dashboard', screen: 'Home_Screen'},
    { icon: 'school', iconType: 'Material', label1: 'Attendance', screen: 'Attendance'},
    { icon: 'list-alt', iconType: 'FontAwesome', label1: 'Class Schedule', screen: 'ClassSchedule'},
    { icon: 'co-present', iconType: 'Material', label1: 'Assignments', screen: 'Assignments'},
    { icon: 'assignment', iconType: 'Material', label1: 'Home Work', screen: 'HomeWork'},
    { icon: 'forum', iconType: 'Material', label1: 'Chats', screen: 'Chats'},
    { icon: 'folder-open', iconType: 'FontAwesome', label1: 'Resources', screen: 'Resources'},
    { icon: 'military-tech', iconType: 'Material', label1: 'Admit Card', screen: 'AdmitCard'},
    { icon: 'file-certificate-outline', iconType: 'MaterialCommunity', label1: 'Report Card', screen: 'ReportCard'},
    { icon: 'edit-document', iconType: 'Material', label1: 'Exam', screen: 'Exam'},
    { icon: 'computer', iconType: 'Material', label1: 'Course', screen: 'Course'},

];

const SideBar: React.FC<DrawerContentComponentProps> = (props) => {
    const activeRouteName = useMemo(() => props.state.routes[props.state.index].name, [props.state]);
    return(
        <DrawerContentScrollView {...props} style={{ paddingTop: 0, backgroundColor: 'white' }}>
            {/* Navbar inside sidebar */}
            <View className="flex-row items-center px-4 py-1 border-b border-gray-200">
                
                <Image
                    source={{uri: 'https://randomuser.me/api/portraits/men/1.jpg'}}
                    className='w-10 h-10 rounded-full ml-1 mr-2 mb-2'
                />
                <View className="mb-2">
                <Text className="font-medium text-gray-400 text-xs">Good Morning</Text>
                <Text className="font-semibold text-xm">Aditya Vardhan</Text>
                </View>
                <Pressable
                    onPress={() => router.replace('/Student_welcome_Screen')}
                    className="w-10 h-10 ml-10 bg-white rounded-full items-center justify-center"
                >
                    <Feather name="log-out" size={20} color="#1f2937" />
                </Pressable>
            </View>
            <View className="mt-2">
                <Text className="ml-5">Menu</Text>
            {menuItems.map((item, idx) => {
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

export default SideBar;