import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { MaterialIcons, Feather } from '@expo/vector-icons';

const Dashboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const totalPages = 5;

  const [showAddForm, setShowAddForm] = useState(false);
  const [className, setClassName] = useState("");
  const [subjectsList, setSubjectsList] = useState([""]);

  const subjects = Array(10).fill({
    name: "Subject Names",
    class: "Class",
    date: "Date & Time",
  });

  const handleAddSubject = () => {
    setSubjectsList([...subjectsList, ""]);
  };

  const handleRemoveSubject = (index) => {
    const updated = subjectsList.filter((_, i) => i !== index);
    setSubjectsList(updated);
  };

  const handleChangeSubject = (text, index) => {
    const updated = [...subjectsList];
    updated[index] = text;
    setSubjectsList(updated);
  };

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
          <TouchableOpacity onPress={() => {
            if (showAddForm) {
              setShowAddForm(false);
            } else {
              console.log("Back pressed");
            }
          }}>
            <Feather name="arrow-left" size={22} color="#fff" />
          </TouchableOpacity>

          {!showAddForm && (
            <TouchableOpacity
              style={{
                backgroundColor: "#fff",
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
              }}
              onPress={() => setShowAddForm(true)}
            >
              <Text style={{ color: "#007BFF", fontWeight: "bold" }}>
                + Add New
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* CONTENT */}
      {showAddForm ? (
        <ScrollView className="flex-1 px-4 py-4">
          <Text className="text-lg font-semibold mb-3">Add Subject</Text>

          {/* Class Field */}
          <Text className="text-green-600 font-semibold mb-2">Class*</Text>
          <TextInput
            placeholder="Type here"
            value={className}
            onChangeText={setClassName}
            className="border border-gray-300 rounded px-3 py-2 mb-4 bg-white"
          />

          {/* Subject Fields */}
          {subjectsList.map((subject, index) => (
            <View key={index} style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text className="text-green-600 font-semibold mb-2">
                  Subject {index + 1}*
                </Text>
                {index > 0 && (
                  <TouchableOpacity onPress={() => handleRemoveSubject(index)}>
                    <MaterialIcons
                      name="delete"
                      size={18}
                      color="red"
                      style={{ marginLeft: 250 }}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <TextInput
                placeholder="Type here"
                value={subject}
                onChangeText={(text) => handleChangeSubject(text, index)}
                className="border border-gray-300 rounded px-3 py-2 bg-white"
              />
            </View>
          ))}

          {/* Add Subject Button */}
          <TouchableOpacity onPress={handleAddSubject}>
            <Text style={{ color: "#007BFF", marginBottom: 20 }}>
              Add Subject
            </Text>
          </TouchableOpacity>

          {/* Save Button */}
          <TouchableOpacity
            style={{
              backgroundColor: "#007BFF",
              padding: 12,
              borderRadius: 6,
              alignItems: "center",
            }}
            onPress={() => {
              console.log("Saving:", className, subjectsList);
              setShowAddForm(false);
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Save</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <View className="flex-1 px-4 py-4">
          {/* Subject Heading */}
          <Text className="text-lg font-semibold mb-3">Subject</Text>

          {/* Search */}
          <View className="flex-row items-center bg-white rounded px-3 border border-gray-300 mb-4">
            <Feather name="search" size={16} color="#666" />
            <TextInput
              className="flex-1 ml-2 text-sm text-gray-700"
              placeholder="Search..."
              placeholderTextColor="#9CA3AF"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          {/* Total Subjects */}
          <Text className="mb-4 text-gray-700">Total Subject : 10</Text>

          {/* Subject List */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {subjects.map((item, index) => (
              <View
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-3 mb-3 shadow-sm"
              >
                <View className="flex-row justify-between items-start">
                  <View>
                    <Text className="text-gray-900 font-medium">
                      {item.name} | {item.class}
                    </Text>
                    <Text className="text-gray-600 text-sm mt-2">{item.date}</Text>
                  </View>
                  <View className="flex-row">
                    <TouchableOpacity className="bg-blue-500 p-1 rounded mr-2">
                      <Feather name="edit" size={12} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-red-500 p-1 rounded">
                      <MaterialIcons name="delete" size={12} color="#fff" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Pagination */}
          <View className="flex-row justify-center items-center mt-4">
            <TouchableOpacity
              onPress={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              <MaterialIcons
                name="chevron-left"
                size={20}
                color={currentPage === 1 ? "#ccc" : "#000"}
              />
            </TouchableOpacity>
            <Text className="mx-2 text-gray-700">
              Page {currentPage} of {totalPages}
            </Text>
            <TouchableOpacity
              onPress={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              <MaterialIcons
                name="chevron-right"
                size={20}
                color={currentPage === totalPages ? "#ccc" : "#000"}
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default Dashboard;
