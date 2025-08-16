import React, { useState } from 'react';
import { View, Text, Pressable, Image, Modal, TouchableOpacity  } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useNavigation } from '@react-navigation/native';

const Navbar = () =>{
    const router = useRouter();
    const navigation = useNavigation();
    const [ dropdownVisible , setDropdownVisible] = useState(false);
    return(
        <View className='flex-row items-center justify-between px-4 py-3 h-16 border-b border-b-blue-300 bg-blue-500'>
                {/* dashboard +bar icon */}
                <View className='flex-row ml-1 items-center'>
                    <Pressable onPress={() => (navigation as any).openDrawer()}>
                        <FontAwesome name="bars" size={22} color="#ffffff" />
                    </Pressable>
                    <Text className='text-xl text-white ml-2'>Dashboard</Text>
                </View>

                {/* bell + profile + caret-icon  */}
                <View className='flex-row items-center'>
                    <Pressable onPress={()=> router.push('/NotificationScreen')}>
                        <FontAwesome name="bell-o" size={20} color="#ffffff"/>
                    </Pressable>
                   
                    <Image
                    source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg'}}
                    className='w-8 h-8 rounded-full m-2'
                    />
                    <Pressable onPress={()=> setDropdownVisible(true)}>
                    <FontAwesome name="caret-down" size={18} color="#ffffff"/>
                    </Pressable>
                </View>

                {/* Dropdown Modal */}
                <Modal
                    visible={dropdownVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setDropdownVisible(false)}
                >
                    <TouchableOpacity
                        // style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }}
                        activeOpacity={1}
                        onPress={() => setDropdownVisible(false)}
                    >
                        <View style={{ position: 'absolute', top: 60, right: 20, backgroundColor: '#fff', borderRadius: 8, elevation: 5, minWidth: 160, paddingVertical: 10 }}>
                            <Pressable onPress={() => { setDropdownVisible(false); }} style={{ padding: 12 }}
                                android_ripple={{color: '#93C5FD'}}>
                                <Text style={{ fontSize: 16 }}>My Profile</Text>
                            </Pressable>
                            <Pressable onPress={() => { setDropdownVisible(false); }} style={{ padding: 12 }}
                                android_ripple={{color: '#93C5FD'}}>
                                <Text style={{ fontSize: 16 }}>Settings</Text>
                            </Pressable>
                            {/* <Pressable onPress={() => { setDropdownVisible(false);
                                                router.replace('/Student_welcome_Screen');}}
                                style={{ padding: 12 }}
                                android_ripple={{color: '#93C5FD'}}>
                                <Text style={{ fontSize: 16, color: 'red' }}>Log Out</Text>
                            </Pressable> */}
                        </View>
                    </TouchableOpacity>
                </Modal>
        </View>
    )

};
export default Navbar;