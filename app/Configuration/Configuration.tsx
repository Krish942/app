import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const ConfigurationDashboard = () => {
  const [selectedItem, setSelectedItem] = React.useState(null);

  const configurationItems = [
    { id: 1, title: 'Profile', icon: 'user', link: '/Profile/Profile' },
    { id: 2, title: 'User Management', icon: 'users', link: '/UserManagement/UserManagement' },
    { id: 3, title: 'Course Management', icon: 'book', link: '/CourseManagement/CourseManagement' },
    { id: 4, title: 'Report / Admin Card', icon: 'file-text', link: '/ReportCard/ReportCard' },
    { id: 5, title: 'Library', icon: 'book-open', link: '/Library/Library' },
    { id: 6, title: 'Class Schedule', icon: 'calendar', link: '/ClassScedule/ClassScedule' },
    { id: 7, title: 'Transportation', icon: 'truck', link: '/Transportation/Transportation' },
    { id: 8, title: 'Class', icon: 'globe', link: '/Class/Class' },
    { id: 9, title: 'Subject', icon: 'layers', link: '/Subject/Subject' },
    { id: 10, title: 'Hostel Management', icon: 'home', link: '/HostelManagement' },
    { id: 11, title: 'Leaving Staffs', icon: 'video', link: '/LeavingStaff/LeavingStaff' },
    { id: 12, title: 'Social Media Management', icon: 'share-2', link: '/SocialMedia/SocialMedia' },
    //  { id: 13, title: 'ID Card', icon: 'share-2', link: '/IDCard/IDCard' },
  ];

  const ConfigItem = ({ item }) => {
    const isSelected = selectedItem === item.id;

    const handlePress = () => {
      setSelectedItem(item.id);
      if (item.link) {
        router.push(item.link);
      }
    };

    return (
      <TouchableOpacity
        className={`flex-1 rounded-lg mx-2 mb-4 p-4 items-center justify-center min-h-32 ${
          isSelected ? 'border-2 border-blue-500' : 'bg-white'
        }`}
        style={isSelected ? { backgroundColor: '#007BFF33' } : { backgroundColor: 'white' }}
        onPress={handlePress}
      >
        <View className="items-center justify-center mb-3">
          <View className="w-12 h-12 items-center justify-center">
            <Feather name={item.icon} size={32} color="#666" />
          </View>
        </View>
        <View className="bg-blue-500 px-4 py-2 rounded">
          <Text
            className={`text-white font-medium text-center ${
              item.title.length > 15 ? 'text-xs' : 'text-sm'
            }`}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

      {/* HEADER */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        {/* Row 1: Menu + Dashboard + Bell + Profile */}
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{
                uri: 'https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg',
              }}
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        {/* Row 2: Back */}
        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 px-4 py-4" style={{ marginTop: -1,marginRight: 20 }}>
        <Text className="text-lg font-semibold text-gray-900 mb-4 mx-2">Configuration</Text>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
       <View className="flex-row flex-wrap">
  {configurationItems.map((item, index) => {
    if (index % 2 === 0) {
      return (
        <View key={index} className="flex-row w-full">
          <ConfigItem item={item} />
          {configurationItems[index + 1] ? (
            <ConfigItem item={configurationItems[index + 1]} />
          ) : (
            // Empty box to balance layout
            <View className="flex-1 mx-2 mb-4" />
          )}
        </View>
      );
    }
    return null;
  })}
</View>


          {/* Bottom indicator */}
          <View className="items-center py-6">
            <View className="w-32 h-1 bg-gray-400 rounded-full" />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ConfigurationDashboard;
