import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from "expo-router";
// import {  } from "expo-router";


const menuItems = [
    { icon: 'user', label1: 'Student', screen: 'Student'},
    { icon: 'file-text', label1: 'Exam', screen: 'Exam'},
    { icon: 'th-list', label1: 'Results', screen: 'Results'},
    { icon: 'shield', label1: 'Rank', screen: 'Rank'},
    { icon: 'cog', label1: 'Configuration', screen: 'Configuration'},
    { icon: 'commenting-o', label1: 'Feedback', screen: 'Feedback'},
    { icon: 'sign-out', label1: 'Logout', screen: 'Logout'},
];

const SideBar: React.FC<DrawerContentComponentProps> = (props) => {
    
    return(
        <DrawerContentScrollView {...props} style={{ paddingTop: 0, backgroundColor: 'white' }}>
            {/* Navbar inside sidebar */}
            <View className="flex-row items-center px-4 py-4 border-b border-gray-200">
                <Pressable onPress={() => {
                    if (props.navigation) {
                        props.navigation.closeDrawer();
                    }
                }}>
                    <FontAwesome name="bars" size={20} color="#222" />
                </Pressable>
                <Image source={require('../assets/images/Education_logo.png')} className="w-28 h-48 ml-4"
                resizeMode="contain"
                style={{
                  maxWidth: 250,
                  maxHeight: 200,
                  aspectRatio: 16/9,
                }}
                fadeDuration={0}
                 />
                {/* <Text className="font-bold text-lg">Education</Text> */}
            </View>
            <View className="mt-2">
                {menuItems.map((item) => (
                    <DrawerItem
                        key={item.label1}
                        label={() => (
                            <Text className="text-base font-medium text-gray-800">{item.label1}</Text>
                        )}
                        icon={() => (
                            <FontAwesome name={item.icon as any} size={20} color="#ccc" style={{ width: 28 }} />
                        )}
                        onPress={() => {
                            if (props.navigation) {
                                props.navigation.navigate(item.screen as never);
                                props.navigation.closeDrawer();
                            }
                        }}
                        style={{ marginLeft: 0, marginRight: 0 }}
                    />
                ))}
            </View>
        </DrawerContentScrollView>
    )
};

export default SideBar;