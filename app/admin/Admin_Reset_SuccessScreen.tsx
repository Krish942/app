import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { router } from 'expo-router';
import Constants from "expo-constants";
const API_URL = Constants.expoConfig?.extra?.Expo_URL;
const Reset_SuccessScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
      {/* Illustration Image */}
      <Image
        source={require('../../assets/images/reset_success.png')} // Apne image ka path yahan set karo
        style={{ width: 180, height: 180, marginBottom: 20, resizeMode: 'contain' }}
      />

      {/* All Done! Message */}
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 10, textAlign: 'center' }}>All Done !</Text>
      <Text style={{ fontSize: 15, color: '#444', marginTop: 10, textAlign: 'center' }}>
        Your password has been reset successfully!
      </Text>

      {/* Login Button */}
      <Pressable
        onPress={() => router.replace('./AdminLogin')}
        style={{
          backgroundColor: '#3B82F6',
          marginTop: 40,
          width: 280,
          paddingVertical: 14,
          borderRadius: 6,
          alignItems: 'center',
        }}
        android_ripple={{color: '#1d4ed8'}}
      >
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>login</Text>
      </Pressable>
    </View>
  );
};

export default Reset_SuccessScreen;