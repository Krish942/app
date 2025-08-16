import { AntDesign, Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StatusBar, Image, Modal } from 'react-native';

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    pickupLocationHome: '',
    dropLocationSchool: '',
    pickupTimeHome: '',
    dropTimeSchool: '',
    pickupLocationSchool: '',
    dropLocationHome: '',
    pickupTimeSchool: '',
    dropTimeHome: '',
    transportationFee: ''
  });

  // Mock data matching the screenshot
  const students = [
    {
      id: 1,
      name: 'Student Name | Class',
      routes: [
        { pickup: 'Pickup Location name', drop: 'Drop Location School' },
        { pickup: 'Pickup Location School', drop: 'Drop Location Home' },
        { pickup: 'Pickup Time Home', drop: 'Drop Time School' },
        { pickup: 'Pickup Time School', drop: 'Drop Time Home' }
      ]
    },
    {
      id: 2,
      name: 'Student Name | Class',
      routes: [
        { pickup: 'Pickup Location name', drop: 'Drop Location School' },
        { pickup: 'Pickup Location School', drop: 'Drop Location Home' },
        { pickup: 'Pickup Time Home', drop: 'Drop Time School' },
        { pickup: 'Pickup Time School', drop: 'Drop Time Home' }
      ]
    },
    {
      id: 3,
      name: 'Student Name | Class',
      routes: [
        { pickup: 'Pickup Location name', drop: 'Drop Location School' },
        { pickup: 'Pickup Location School', drop: 'Drop Location Home' },
        { pickup: 'Pickup Time Home', drop: 'Drop Time School' },
        { pickup: 'Pickup Time School', drop: 'Drop Time Home' }
      ]
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Form data:', formData);
    setModalVisible(false);
    // Reset form data
    setFormData({
      pickupLocationHome: '',
      dropLocationSchool: '',
      pickupTimeHome: '',
      dropTimeSchool: '',
      pickupLocationSchool: '',
      dropLocationHome: '',
      pickupTimeSchool: '',
      dropTimeHome: '',
      transportationFee: ''
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <StatusBar barStyle="light-content" backgroundColor="#3b82f6" />

      {/* Header */}
      <View style={{ backgroundColor: '#007BFF', paddingBottom: 12 }}>
        {/* Row 1: Menu + Dashboard + Notification + Profile */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Feather name="menu" size={20} color="white" />
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '500', marginLeft: 8 }}>Dashboard</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: 'https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg' }}
              style={{ width: 28, height: 28, borderRadius: 14, marginLeft: 12 }}
            />
          </View>
        </View>

        {/* Row 2: Page Title + Add New Button */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginTop: 10 }}>
          <Text style={{ color: 'white', fontSize: 20, fontWeight: '600' }}>Transportation</Text>
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            style={{
              backgroundColor: 'white',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 6,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Text style={{ color: '#3b82f6', fontSize: 14, fontWeight: '500' }}>+ Add New</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
        {/* Search */}
        <View style={{ 
          backgroundColor: 'white', 
          borderRadius: 8, 
          paddingHorizontal: 12, 
          marginBottom: 16, 
          flexDirection: 'row', 
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
          elevation: 2
        }}>
          <FontAwesome name="search" size={16} color="#666" />
          <TextInput
            placeholder="Search..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            style={{ flex: 1, paddingVertical: 12, fontSize: 14, color: '#374151' }}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Total Students */}
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: '500', color: '#6b7280' }}>Total Student - 10</Text>
        </View>

        {/* Student Cards */}
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {students.map((student, index) => (
            <View key={student.id} style={{ 
              backgroundColor: 'white', 
              borderRadius: 8, 
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 2
            }}>
              {/* Student Header */}
              <View style={{ 
                paddingHorizontal: 16, 
                paddingVertical: 12, 
                borderBottomWidth: 1, 
                borderBottomColor: '#f3f4f6',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#111827' }}>{student.name}</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity style={{
                    width: 28,
                    height: 28,
                    backgroundColor: '#3b82f6',
                    borderRadius: 4,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <AntDesign name="plus" size={16} color="white" />
                  </TouchableOpacity>

                  {/* Edit Button */}
                  <TouchableOpacity style={{
                    width: 28,
                    height: 28,
                    backgroundColor: '#3b82f6',
                    borderRadius: 4,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <Feather name="edit" size={14} color="white" />
                  </TouchableOpacity>

                  {/* Delete Button */}
                  <TouchableOpacity style={{
                    width: 28,
                    height: 28,
                    backgroundColor: '#ef4444',
                    borderRadius: 4,
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}>
                    <MaterialIcons name="delete" size={16} color="white" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Routes */}
              <View style={{ padding: 12 }}>
                {student.routes.map((route, routeIndex) => (
                  <View
                    key={routeIndex}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#fff',
                      borderWidth: 1,
                      borderColor: '#e5e7eb',
                      borderRadius: 6,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      marginBottom: 8,
                    }}
                  >
                    {/* Pickup */}
                    <Text style={{ fontSize: 13, color: '#374151' }}>
                      {route.pickup}
                    </Text>

                    {/* Arrow Icon */}
                    <Text style={{ fontSize: 16, color: '#3b82f6' }}>⇄</Text>

                    {/* Drop */}
                    <Text style={{ fontSize: 13, color: '#374151' }}>
                      {route.drop}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pagination */}
        <View style={{ 
          flexDirection: 'row', 
          justifyContent: 'center', 
          alignItems: 'center', 
          paddingVertical: 20, 
          gap: 8 
        }}>
          <TouchableOpacity style={{ 
            width: 32, 
            height: 32, 
            justifyContent: 'center', 
            alignItems: 'center', 
            borderWidth: 1, 
            borderColor: '#d1d5db', 
            borderRadius: 4 
          }}>
            <Text style={{ color: '#6b7280' }}>‹</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 14, color: '#6b7280', paddingHorizontal: 8 }}>Page 1 of 5</Text>
          <TouchableOpacity style={{ 
            width: 32, 
            height: 32, 
            justifyContent: 'center', 
            alignItems: 'center', 
            borderWidth: 1, 
            borderColor: '#d1d5db', 
            borderRadius: 4 
          }}>
            <Text style={{ color: '#6b7280' }}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Full Screen Add New Transportation Modal */}
     <Modal
      visible={isModalVisible}
      animationType="slide"
      presentationStyle="fullScreen"
    >
      <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
        <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

        {/* TOP NAVIGATION BAR */}
        <View style={{ backgroundColor: "#007BFF", paddingBottom: 12 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 16,
              paddingTop: 50,
            }}
          >
            {/* Back Arrow + Title */}
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <AntDesign name="arrowleft" size={20} color="white" />
              </TouchableOpacity>
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  fontWeight: "500",
                  marginLeft: 12,
                }}
              >
                Add Transportation
              </Text>
            </View>

            {/* Bell + Profile */}
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <MaterialIcons
                name="notifications-none"
                size={22}
                color="white"
              />
              <Image
                source={{
                  uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg",
                }}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  marginLeft: 12,
                }}
              />
            </View>
          </View>
        </View>

        {/* FORM CONTENT */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
        >
          {[
            { label: "Pickup Location (Home)*", field: "pickupLocationHome" },
            { label: "Drop Location (School)*", field: "dropLocationSchool" },
            { label: "Pickup Location (School)*", field: "pickupLocationSchool" },
            { label: "Drop Location (Home)*", field: "dropLocationHome" },
            { label: "Morning Pickup Time*", field: "morningPickupTime" },
            { label: "Morning Drop Time*", field: "morningDropTime" },
            { label: "Afternoon Pickup Time*", field: "afternoonPickupTime" },
            { label: "Afternoon Drop Time*", field: "afternoonDropTime" },
          ].map((item, index) => (
            <View key={index} style={{ marginBottom: 15 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  marginBottom: 6,
                  color: "#374151",
                }}
              >
                {item.label}
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData[item.field]}
                onChangeText={(value) =>
                  handleInputChange(item.field, value)
                }
                style={{
                  borderWidth: 1,
                  borderColor: "#d1d5db",
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 14,
                  backgroundColor: "white",
                }}
              />
            </View>
          ))}

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSave}
            style={{
              backgroundColor: "#007BFF",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
              Save
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>

    </View>
  );
};

export default Dashboard;