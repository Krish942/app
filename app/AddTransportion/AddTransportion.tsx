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
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

      {/* Header */}
      <View style={{ backgroundColor: '#007BFF', paddingBottom: 12 }}>
        {/* Row 1 */}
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

        {/* Row 2 */}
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
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#3b82f6', fontSize: 14, fontWeight: '500' }}>+ Add New</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Student List */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}>
        {students.map((student) => (
          <View key={student.id} style={{ backgroundColor: 'white', borderRadius: 8, marginBottom: 16, elevation: 2 }}>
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
              <TouchableOpacity style={{ backgroundColor: '#3b82f6', padding: 6, borderRadius: 4 }}>
                <AntDesign name="plus" size={16} color="white" />
              </TouchableOpacity>
            </View>

            {/* Routes */}
            <View style={{ padding: 12 }}>
              {student.routes.map((route, i) => (
                <View key={i} style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  borderWidth: 1,
                  borderColor: '#e5e7eb',
                  borderRadius: 6,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  marginBottom: 8
                }}>
                  <Text style={{ fontSize: 13 }}>{route.pickup}</Text>
                  <Text style={{ fontSize: 16, color: '#3b82f6' }}>⇄</Text>
                  <Text style={{ fontSize: 13 }}>{route.drop}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Add New Transportation Modal */}
      <Modal visible={isModalVisible} animationType="slide">
        <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
          {/* Modal Header */}
          <View style={{ 
            backgroundColor: '#007BFF', 
            flexDirection: 'row', 
            alignItems: 'center', 
            paddingHorizontal: 16,
            paddingVertical: 12,
            paddingTop: 50 // Account for status bar
          }}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <AntDesign name="arrowleft" size={20} color="white" />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '500', marginLeft: 12 }}>Add Transportation</Text>
          </View>

          {/* Form */}
          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 16 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Pickup Location (Home) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Pickup Location (Home)*
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData.pickupLocationHome}
                onChangeText={(value) => handleInputChange('pickupLocationHome', value)}
                style={{
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  backgroundColor: 'white'
                }}
              />
            </View>

            {/* Drop Location (School) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Drop Location (School)*
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData.dropLocationSchool}
                onChangeText={(value) => handleInputChange('dropLocationSchool', value)}
                style={{
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  backgroundColor: 'white'
                }}
              />
            </View>

            {/* Pickup Time (Home) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Pickup Time (Home)*
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#d1d5db',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: 'white',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <TextInput
                  placeholder="--:--"
                  value={formData.pickupTimeHome}
                  onChangeText={(value) => handleInputChange('pickupTimeHome', value)}
                  style={{ fontSize: 16, flex: 1 }}
                />
                <MaterialIcons name="access-time" size={20} color="#9ca3af" />
              </View>
            </View>

            {/* Drop Time (School) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Drop Time (School)*
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#d1d5db',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: 'white',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <TextInput
                  placeholder="--:--"
                  value={formData.dropTimeSchool}
                  onChangeText={(value) => handleInputChange('dropTimeSchool', value)}
                  style={{ fontSize: 16, flex: 1 }}
                />
                <MaterialIcons name="access-time" size={20} color="#9ca3af" />
              </View>
            </View>

            {/* Pickup Location (School) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Pickup Location (School)*
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData.pickupLocationSchool}
                onChangeText={(value) => handleInputChange('pickupLocationSchool', value)}
                style={{
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  backgroundColor: 'white'
                }}
              />
            </View>

            {/* Drop Location (Home) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Drop Location (Home)*
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData.dropLocationHome}
                onChangeText={(value) => handleInputChange('dropLocationHome', value)}
                style={{
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  backgroundColor: 'white'
                }}
              />
            </View>

            {/* Pickup Time (School) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Pickup Time (School)*
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#d1d5db',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: 'white',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <TextInput
                  placeholder="--:--"
                  value={formData.pickupTimeSchool}
                  onChangeText={(value) => handleInputChange('pickupTimeSchool', value)}
                  style={{ fontSize: 16, flex: 1 }}
                />
                <MaterialIcons name="access-time" size={20} color="#9ca3af" />
              </View>
            </View>

            {/* Drop Time (Home) */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Drop Time (Home)*
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#d1d5db',
                borderRadius: 8,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: 'white',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <TextInput
                  placeholder="--:--"
                  value={formData.dropTimeHome}
                  onChangeText={(value) => handleInputChange('dropTimeHome', value)}
                  style={{ fontSize: 16, flex: 1 }}
                />
                <MaterialIcons name="access-time" size={20} color="#9ca3af" />
              </View>
            </View>

            {/* Transportation Fee */}
            <View style={{ marginBottom: 30 }}>
              <Text style={{ 
                fontSize: 16, 
                fontWeight: '500', 
                marginBottom: 8, 
                color: '#374151' 
              }}>
                Transportation Fee*
              </Text>
              <TextInput
                placeholder="Type here"
                value={formData.transportationFee}
                onChangeText={(value) => handleInputChange('transportationFee', value)}
                keyboardType="numeric"
                style={{
                  borderWidth: 1,
                  borderColor: '#d1d5db',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  backgroundColor: 'white'
                }}
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity 
              onPress={handleSave}
              style={{
                backgroundColor: '#007BFF',
                paddingVertical: 16,
                borderRadius: 8,
                alignItems: 'center',
                marginBottom: 20
              }}
            >
              <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Save</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default Dashboard;