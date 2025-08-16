import React, { useState, useEffect } from 'react';
import { View, Text, Image, Pressable, Modal } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import ConfettiCannon from 'react-native-confetti-cannon';

const Birthday_greeting = () => {
    const router = useRouter();
    const [modalDikhao, setModalDikhao] = useState(false);
    const [isBirthday, setIsBirthday] = useState(false);

    useEffect(() => {
        const today = new Date();
        const birthday = new Date(today.getFullYear(), 6, 28);
        const isTodayBirthday = today.getDate() === birthday.getDate() && today.getMonth() === birthday.getMonth();

        if (isTodayBirthday) {
            setIsBirthday(true);
            setModalDikhao(true);
        }
    }, []);

    // 1. Agar birthday nahi hai, kuch bhi render mat karo
    if (!isBirthday) return null;

    // 2. Agar birthday hai aur modal dikhao true hai, sirf modaldikhao
    if (modalDikhao) {
        return (
            <Modal
                visible={modalDikhao}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setModalDikhao(false)}
            >
                <Pressable
                    className="flex-1 items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
                    onPress={() => setModalDikhao(false)}
                >
                    <View
                        className="w-72 bg-blue-200 p-5 rounded-lg items-center"
                        onStartShouldSetResponder={() => true}
                    >
                        <Text className="text-2xl font-bold text-violet-500 text-center mb-2">
                            🎉 Happy Birthday Aditya! 🎂
                        </Text>
                        <Text className="text-base text-gray-600 text-center mb-2">
                            Wishing you an amazing year ahead!
                        </Text>
                        <ConfettiCannon count={200} origin={ { x: 200, y: 0 }} fadeOut />
                    </View>
                </Pressable>
            </Modal>
        );
    }


    return (
        <>
            {/* Heading - card ke bahar */}
            <Text className="text-lg font-semibold text-gray-800 px-5 pt-4 ml-2 pb-2">Birthday Students</Text>
            {/* Card */}
            <View className="bg-white border border-gray-400 rounded ml-6 mr-5 mt-1 mb-2 overflow-hidden px-0 py-0 shadow-lg">
                <View className="flex-row items-center">
                    {/* Left: Text */}
                    <View className="flex-1 px-5 py-3">
                        <Text className="text-blue-500 text-xm font-semibold mb-1">
                            🎉 Happy Birthday, Aditya!
                        </Text>
                        <Text className="text-gray-700 text-sm italic">
                            Wishing you a fantastic day filled with joy, laughter, and success! ✨
                        </Text>
                    </View>
                    {/* Right: Card */}
                    <View className="w-24 h-28 relative items-end justify-end">
                        <Image
                            source={require('../assets/images/Birthday_bg.png')}
                            className="w-24 h-28 rounded-lg"
                            resizeMode="cover"
                        />
                        {/* Student photo */}
                        <Image
                            source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
                            className="w-11 h-12 rounded-full absolute top-5 left-10 border-2 border-white"
                            resizeMode="cover"
                        />
                    </View>
                </View>
            </View>
            <View className='flex-row items-center justify-end' style={{ top: -60 }}>
                <Pressable onPress={() => router.push('./Birthday_Attendance')}>
                    <MaterialIcons name="chevron-right" size={26} />
                </Pressable>
            </View>
        </>
    );
};

export default Birthday_greeting;