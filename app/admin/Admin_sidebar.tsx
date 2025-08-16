import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SlideBar = () => {
  const navigation = useNavigation();

  const menuItems = [
    { name: 'Dashboard', image: 'https://img.icons8.com/ios-filled/50/007AFF/dashboard.png', route: 'HostelManagement' },
    { name: 'Fees', image: 'https://img.icons8.com/ios-filled/50/007AFF/money.png', route: 'Fees' },
    { name: 'Communication', image: 'https://img.icons8.com/ios-filled/50/007AFF/communication.png', route: 'Communication' },
    { name: 'Teacher Attendance', image: 'https://img.icons8.com/ios-filled/50/007AFF/training.png', route: 'TeacherAttendance' },
    { name: 'Staff Attendance', image: 'https://img.icons8.com/ios-filled/50/007AFF/conference.png', route: 'StaffAttendance' },
    { name: 'Live Class', image: 'https://img.icons8.com/ios-filled/50/007AFF/video-call.png', route: 'LiveClass' },
    { name: 'Calendar', image: 'https://img.icons8.com/ios-filled/50/007AFF/calendar.png', route: 'Calendar' },
    { name: 'Payments', image: 'https://img.icons8.com/ios-filled/50/007AFF/credit-card.png', route: 'Payments' },
    { name: 'Hostel Management', image: 'https://img.icons8.com/ios-filled/50/007AFF/house.png', route: 'Hostel' },
    { name: 'Enquiry', image: 'https://img.icons8.com/ios-filled/50/007AFF/help.png', route: 'Enquiry' },
    { name: 'Configuration', image: 'https://img.icons8.com/ios-filled/50/007AFF/settings.png', route: 'Configuration' },
  ];

  return (
    <ScrollView className="flex-1 bg-white p-4">
      
      {/* Profile Section */}
      <View className="flex-row items-center mb-5">
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
          className="w-12 h-12 rounded-full mr-3"
        />
        <View>
          <Text className="text-xs text-gray-500">Good Morning</Text>
          <Text className="text-sm font-semibold text-black">Sheela Victory</Text>
        </View>
      </View>

      <Text className="text-xs text-gray-500 mb-3">Menu</Text>

      {/* Menu Items */}
      {menuItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          className={`flex-row items-center p-2 rounded-md mb-1 ${index === 0 ? 'bg-blue-100' : ''}`}
          onPress={() => navigation.navigate(item.route)}
        >
          <Image source={{ uri: item.image }} className="w-5 h-5 mr-3" />
          <Text className={`text-sm ${index === 0 ? 'text-blue-500 font-bold' : 'text-gray-800'}`}>
            {item.name}
          </Text>
        </TouchableOpacity>
      ))}

    </ScrollView>
  );
};

export default SlideBar;
