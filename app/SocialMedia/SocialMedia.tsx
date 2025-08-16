import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Feather, FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

const SocialMediaIntegration = () => {
  return (
    <View className="flex-1 bg-gray-100">
      {/* HEADER */}
      <View style={{ backgroundColor: "#007BFF" }}>
        {/* Row 1 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 15,
            paddingVertical: 10,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Feather name="menu" size={22} color="#fff" />
            <Text
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: "600",
                marginLeft: 8,
              }}
            >
              Dashboard
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Feather
              name="bell"
              size={20}
              color="#fff"
              style={{ marginRight: 15 }}
            />
            <Image
              source={{
                uri: "https://randomuser.me/api/portraits/men/32.jpg",
              }}
              style={{
                width: 28,
                height: 28,
                borderRadius: 14,
                marginRight: 5,
              }}
            />
            <MaterialIcons name="arrow-drop-down" size={22} color="#fff" />
          </View>
        </View>

        {/* Row 2 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 15,
            paddingBottom: 10,
          }}
        >
          <Feather name="arrow-left" size={22} color="#fff" />
        </View>
      </View>

      {/* CONTENT */}
      <View style={{ padding: 15 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "500",
            color: "#374151",
            marginBottom: 15,
          }}
        >
          Social Media Integration
        </Text>

        {/* Grid */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {/* Email */}
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              paddingVertical: 20,
              paddingHorizontal: 15,
              width: "47%",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#e5e7eb",
            }}
          >
            <MaterialIcons name="email" size={32} color="#EF4444" />
            <Link href='/SocialMedia/Email' style={{ marginTop: 8, fontSize: 14 }}>
            <Text style={{ marginTop: 8, fontSize: 14 }}>Email</Text>
            </Link>
          </TouchableOpacity>

          {/* Twilio */}
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              paddingVertical: 20,
              paddingHorizontal: 15,
              width: "47%",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#e5e7eb",
            }}
          >
         <FontAwesome5 name="sms" size={32} color="#2563EB" />
         <Link href='/SocialMedia/Twilio' style={{ marginTop: 8, fontSize: 14 }}>
            <Text style={{ marginTop: 8, fontSize: 14 }}>Twilio</Text>
          </Link>
          </TouchableOpacity>

          {/* WhatsApp */}
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              borderRadius: 8,
              paddingVertical: 20,
              paddingHorizontal: 15,
              width: "47%",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#e5e7eb",
              marginTop: 12,
            }}
          >
            <FontAwesome5 name="whatsapp" size={32} color="#22C55E" />
            <Text style={{ marginTop: 8, fontSize: 14 }}>WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SocialMediaIntegration;
