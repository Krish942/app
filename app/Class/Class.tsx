import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  Image,
  ScrollView,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

export default function ClassScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [classes] = useState(Array(10).fill("Class | Date & Time"));

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      
      <StatusBar backgroundColor="#007BFF" barStyle="light-content" />

      {/* Header */}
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
            <MaterialIcons
              name="arrow-drop-down"
              size={22}
              color="#fff"
            />
          </View>
        </View>

        {/* Row 2 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 15,
            paddingBottom: 10,
          }}
        >
          <Feather name="arrow-left" size={22} color="#fff" />
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 6,
            }}
            onPress={() => setModalVisible(true)}
          >
            <Text style={{ color: "#007BFF", fontWeight: "bold" }}>
              + Add New
            </Text>
          </TouchableOpacity>
        </View>
      </View>

        

      {/* Search */}
      <View style={{ padding: 15 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 5 }}>
          Class
        </Text>
        <TextInput
          placeholder="Search.."
          style={{
            backgroundColor: "#fff",
            borderRadius: 6,
            paddingHorizontal: 10,
            height: 40,
            marginBottom: 10,
          }}
        />
        <Text style={{ marginBottom: 10 }}>Total Class : 10</Text>

        {/* Class List */}
        <FlatList
          data={classes}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: "#fff",
                padding: 10,
                borderRadius: 6,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 8,
                borderWidth: 1,
                borderColor: "#e5e5e5",
              }}
            >
              <Text>{item}</Text>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity
                  style={{
                    backgroundColor: "#007BFF",
                    padding: 6,
                    borderRadius: 4,
                    marginRight: 6,
                  }}
                >
                  <Feather name="edit-2" size={14} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    backgroundColor: "#dc3545",
                    padding: 6,
                    borderRadius: 4,
                  }}
                >
                  <Feather name="trash-2" size={14} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
      

      {/* Modal */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              width: "100%",
              borderRadius: 8,
              padding: 15,
            }}
          >
            {/* Modal Header */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                Add Class
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="x" size={22} color="#000" />
              </TouchableOpacity>
            </View>

            {/* Dropdown */}
            <Text style={{ marginBottom: 5, fontWeight: "bold" }}>Class*</Text>
            <View
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 6,
                marginBottom: 15,
                overflow: "hidden",
              }}
            >
              <Picker
                selectedValue={selectedClass}
                onValueChange={(itemValue) => setSelectedClass(itemValue)}
              >
                <Picker.Item label="Select" value="" />
                <Picker.Item label="Class 1" value="1" />
                <Picker.Item label="Class 2" value="2" />
              </Picker>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={{
                backgroundColor: "#007BFF",
                paddingVertical: 10,
                borderRadius: 6,
                alignItems: "center",
              }}
              onPress={() => {
                setModalVisible(false);
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
    </SafeAreaView>
    
      
  );
}
