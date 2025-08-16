// import React, { useState } from 'react';
// import { View, Text, TextInput, ScrollView, Pressable, Platform } from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import * as DocumentPicker from 'expo-document-picker';
// import Navbar from '../components/Navbar';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const Birthday_leaveRequest = () => {
//   const [showPicker, setShowPicker] = useState(false);
//   const [date, setDate] = useState(new Date());
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [studentName, setStudentName] = useState('');
//   const [leaveReason, setLeaveReason] = useState('');

//   const onChange = (event, selectedDate) => {
//     setShowPicker(Platform.OS === 'ios');
//     if (selectedDate) setDate(selectedDate);
//   };

//   const pickDocument = async () => {
//     let result = await DocumentPicker.getDocumentAsync({});
//     if (result.type === 'success') {
//       setSelectedFile(result.name);
//     }
//   };

//   return (
//     <View className="flex-1 bg-gray-100">
//       <Navbar />
//       <ScrollView contentContainerStyle={{ padding: 20 }}>
//         <View className="bg-white rounded-lg p-5">
//           <Text className="text-lg font-semibold mb-4">My Leave Request</Text>

//           {/* Student Name */}
//           <Text className="text-sm font-medium mb-1">Student Name<Text className="text-green-500">*</Text></Text>
//           <TextInput
//             placeholder="Type"
//             className="border border-gray-300 rounded px-3 py-2 mb-3 bg-gray-50"
//             value={studentName}
//             onChangeText={setStudentName}
//           />

//           {/* Class & Section */}
//           <Text className="text-sm font-medium mb-1">Class & Section<Text className="text-green-500">*</Text></Text>
//           <Pressable className="border border-gray-300 rounded px-3 py-2 mb-3 bg-gray-50 flex-row items-center justify-between">
//             <Text className="text-gray-400">Select</Text>
//             <MaterialIcons name="arrow-drop-down" size={22} color="#888" />
//           </Pressable>

//           {/* Leave Type */}
//           <Text className="text-sm font-medium mb-1">Leave Type<Text className="text-green-500">*</Text></Text>
//           <Pressable className="border border-gray-300 rounded px-3 py-2 mb-3 bg-gray-50 flex-row items-center justify-between">
//             <Text className="text-gray-400">Select</Text>
//             <MaterialIcons name="arrow-drop-down" size={22} color="#888" />
//           </Pressable>

//           {/* Leave Duration */}
//           <Text className="text-sm font-medium mb-1">Leave Duration<Text className="text-green-500">*</Text></Text>
//           <Pressable
//             className="border border-gray-300 rounded px-3 py-2 mb-3 bg-gray-50 flex-row items-center justify-between"
//             onPress={() => setShowPicker(true)}
//           >
//             <Text className="text-gray-400">Select</Text>
//             <FontAwesome name="calendar" size={18} color="#888" />
//           </Pressable>
//           {showPicker && (
//             <DateTimePicker
//               value={date}
//               mode="date"
//               display="default"
//               onChange={onChange}
//             />
//           )}

//           {/* Reason for Leave */}
//           <Text className="text-sm font-medium mb-1">Reason for Leave<Text className="text-green-500">*</Text></Text>
//           <TextInput
//             placeholder="Type"
//             className="border border-gray-300 rounded px-3 py-2 mb-3 bg-gray-50"
//             multiline
//             numberOfLines={3}
//             style={{ minHeight: 60, textAlignVertical: 'top' }}
//             value={leaveReason}
//             onChangeText={setLeaveReason}
//           />

//           {/* Attach Documents */}
//           <Text className="text-sm font-medium mb-1">Attach Documents (If Applicable)</Text>
//           <View className="flex-row items-center mb-5">
//             <Pressable
//               className="border border-gray-300 rounded px-3 py-2 bg-gray-50"
//               onPress={pickDocument}
//             >
//               <Text className="text-gray-500">Choose File</Text>
//             </Pressable>
//             <Text className="ml-2 text-gray-400">{selectedFile ? selectedFile : "No file chosen"}</Text>
//           </View>

//           {/* Submit Button */}
//           <Pressable className="bg-blue-600 rounded py-3 mt-2" onPress={() => { /* handle submit */ }}>
//             <Text className="text-white text-center font-semibold">Send Leave Request</Text>
//           </Pressable>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default Birthday_leaveRequest;