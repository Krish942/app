import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal } from 'react-native';
import { Feather } from "@expo/vector-icons";
import Navbar from '../../app/components/NavBar';
const TwilioConfigForm = () => {
  const [twilioSid, setTwilioSid] = useState('');
  const [twilioAuthToken, setTwilioAuthToken] = useState('');
  const [twilioPhoneNumber, setTwilioPhoneNumber] = useState('');

  const handleSave = () => {
    console.log('Save:', { twilioSid, twilioAuthToken, twilioPhoneNumber });
    // Handle save logic here
  };

  const handleEdit = () => {
    console.log('Edit clicked');
    // Handle edit logic here
  };

  const handleBack = () => {
    console.log('Back pressed');
    // Handle navigation back
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
      {/* Header */}
      <Navbar />

      {/* Title Section */}

      {/* Back arrow section */}
      <View style={{ 
        backgroundColor: '#E5E7EB',
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center'
      }}>
        <TouchableOpacity 
          onPress={handleBack}
          style={{ marginRight: 12 }}
        >
          <Feather name="chevron-left" size={20} color="#374151" />
        </TouchableOpacity>
      </View>

      {/* Form Content */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: '500', marginBottom: 20, color: '#374151' }}>
          Add your Twilio ID
        </Text>

        <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
          Twilio SID <Text style={{ color: '#EF4444' }}>*</Text>
        </Text>
        <TextInput
          value={twilioSid}
          onChangeText={setTwilioSid}
          style={{
            borderWidth: 1,
            borderColor: '#D1D5DB',
            padding: 12,
            marginBottom: 16,
            borderRadius: 8,
            backgroundColor: 'white',
            fontSize: 16,
          }}
          placeholder="Enter your login email here"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
          Twilio Auth Token <Text style={{ color: '#EF4444' }}>*</Text>
        </Text>
        <TextInput
          value={twilioAuthToken}
          onChangeText={setTwilioAuthToken}
          style={{
            borderWidth: 1,
            borderColor: '#D1D5DB',
            padding: 12,
            marginBottom: 16,
            borderRadius: 8,
            backgroundColor: 'white',
            fontSize: 16,
          }}
          placeholder="Type here"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={true}
        />

        <Text style={{ fontSize: 16, color: '#374151', marginBottom: 8 }}>
          Twilio Phone Number <Text style={{ color: '#EF4444' }}>*</Text>
        </Text>
        <TextInput
          value={twilioPhoneNumber}
          onChangeText={setTwilioPhoneNumber}
          style={{
            borderWidth: 1,
            borderColor: '#D1D5DB',
            padding: 12,
            marginBottom: 32,
            borderRadius: 8,
            backgroundColor: 'white',
            fontSize: 16,
          }}
          placeholder="Type here"
          placeholderTextColor="#9CA3AF"
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: '#3B82F6',
            paddingVertical: 14,
            borderRadius: 8,
            marginBottom: 12,
          }}
        >
          <Text style={{ 
            color: 'white', 
            textAlign: 'center', 
            fontSize: 16, 
            fontWeight: '500' 
          }}>
            Save
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleEdit}
          style={{
            borderWidth: 1,
            borderColor: '#3B82F6',
            backgroundColor: 'white',
            paddingVertical: 14,
            borderRadius: 8,
            marginBottom: 32,
          }}
        >
          <Text style={{ 
            color: '#3B82F6', 
            textAlign: 'center', 
            fontSize: 16, 
            fontWeight: '500' 
          }}>
            Edit
          </Text>
        </TouchableOpacity>

        {/* Bottom indicator */}
        <View style={{
          height: 4,
          width: 100,
          backgroundColor: '#9CA3AF',
          alignSelf: 'center',
          borderRadius: 2,
          marginBottom: 20,
        }} />
      </ScrollView>
    </View>
  );
};

// Main App Component - Direct Display
const App = () => {
  return (
    <TwilioConfigForm />
  );
};

export default App;