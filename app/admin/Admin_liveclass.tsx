import React, { useState } from 'react';
import { LineChart } from 'react-native-chart-kit';
import { View, Text, ScrollView, Pressable, Image, Modal, TextInput, TouchableOpacity  } from 'react-native';
import { Feather, FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Navbar from '../../components/Navbar';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';


const Admin_liveclass = () => {

  const [course, setCourse] = useState([
    {id: 1, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 2, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 3, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 4, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 5, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 6, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
    {id: 7, course_name: 'Course Name',   course_code: 'Code', course_description: 'Instructor Name', course_start_date: '14-09-2003', course_time: 'Time', course_session: 'Session', course_assigned_to: 'Class Day'},
  ]);

  const [search, setSearch] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const onChange = (event: any, selectedDate?: Date | undefined) => {
        if (selectedDate) {
            setDate(selectedDate);
        }
    };
  const router =useRouter();

  const HandelDeleteLogic = () => {
    setCourse(prev => prev.filter(item => item.id !== selectedId));
    setShowDeleteModal(false);
    setSelectedId(null);
  }
  return (
    <View className='flex-1 bg-gray-100'>
      <Navbar/>
      <ScrollView>
       {/* backtrack line */}
       <View className='bg-blue-500'>
            <View className='flex-row items-center ml-6 py-3 justify start'>
                <Pressable onPress={()=>router.replace('/admin/Admin_liveclass')}>
                <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                </Pressable>
                <View className="bg-blue-500 rounded px-2 h-8 border border-blue-400 roudned items-center justify-center mr-2 bottom-1 flex-row"
                    style={{marginLeft: 218}}>
                            <Pressable onPress={() => setShowPicker(true)}>
                            <FontAwesome name="calendar-o" size={16} color="#ffffff"/>
                            </Pressable>
                            {showPicker && (
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display="default"
                                    onChange={onChange}
                                />
                            )}
                            <Text className="ml-1 text-sm text-white ">Fri, July 12</Text>
                    </View>
            </View>
        </View>

        <View className=' ml-5 mr-5 mt-5'>
            <Text className='mb-3 text-xm font-semibold '> Live Class </Text>
            <View className='flex-row items-end'>
            <Text> Total Courses: 10</Text>
            {/* <Text className='text-blue-500 underline ml-auto' style={{marginRight:8}}>Import</Text> */}
            </View>
        </View>

      <View className='flex-row items-center mb-4 gap-2'
      style={{marginLeft: 20, marginRight: 20, marginBottom: 10, marginTop: 10}}>
        {/* <View className='flex-1 bg-white rounded-lg px-2 ml-5 flex-row items-center border border-gray-200'> */}
          <View className='flex-1 bg-white rounded-lg px-3 flex-row items-center border border-gray-200'>
            <FontAwesome name="search" size={16} color="#9CA3AF" />
            <TextInput
            className='ml-2 text-gray-400'
            placeholder='Search...'
            placeholderTextColor='#9CA3AF'
            value={search}
            onChangeText={setSearch}
            />
            {search.length > 0 && (
              <Pressable onPress={() => setSearch('')}>
                <Feather name="x-circle" size={18} color="#aaa" />
              </Pressable>
            )}

          </View>
        
        <Pressable className='bg-white rounded-lg px-4 py-3 flex-row items-center border border-gray-200'>
          <FontAwesome name="filter" size={16} color="#6B7280" />
          <Text className='ml-2 text-gray-600'>Filter</Text>
        </Pressable>
      </View>
     
        { course.map((item, idx) => (
        <View
          key={idx}
          className="bg-white rounded-lg shadow border border-gray-300 mb-4 px-4 py-3 mx-6"
        >
          <View className="flex-row items-center justify-between">
            {/* Left: PDF Icon + Title */}
            <View className="flex-row items-center ">
              {/* <MaterialIcons name="smart-display" size={28} color="grey" /> */}
              <Pressable onPress={()=> router.push('/admin/Admin_add_liveclass')}>
              <Text className="text-blue-500 font-semibold ml-2 underline">{item.course_name}</Text>
              </Pressable>
              <Text className="text-gray-800" style={{marginLeft: 2}}> | {item.course_code}</Text>
            </View>
          </View>
          <View className='flex-row items-center '>
            <Text className="text-gray-800 mt-2 ml-3 mb-1">{item.course_description}</Text>
            <View className="flex-row items-center ml-auto">
            <Pressable className="bg-blue-500 p-2 mr-1 rounded"
                onPress={()=> router.replace('/admin/Admin_update_liveclass')}>
                <FontAwesome name="pencil" size={12} color="#fff" />
            </Pressable>
            <Pressable className="bg-red-500 p-2 rounded"
                onPress={()=> {
                  setShowDeleteModal(true);
                  setSelectedId(item.id);

                }}>
                <FontAwesome name="trash" size={12} color="#fff" />
            </Pressable>
            </View>
          </View>
          <View className="flex-row justify-between items-center border border-gray-400 rounded px-1 py-2 pt-2 mt-2">
            <Text className="text-gray-800 text-sm"> {item.course_start_date}</Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className="text-gray-800 text-sm">{item.course_time}</Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className="text-gray-800 text-sm">{item.course_session} </Text>
            <Text className='text-gray-800 text-xm'>|</Text>
            <Text className='text-gray-800 text-sm'>{item.course_assigned_to} </Text>
          </View>
        </View>
        
      ))}

      </ScrollView>

      <Modal
          visible={showDeleteModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowDeleteModal(false)}
          >
          <Pressable
              className="flex-1 items-center justify-center"
              style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
              onPress={() => setShowDeleteModal(false)}
          >
              <View
              className="bg-white rounded-lg"
              style={{ width: 320, paddingVertical: 32, paddingHorizontal: 20, alignItems: 'center' }}
              onStartShouldSetResponder={() => true}
              >
              {/* Trash Icon */}
              <View className="mb-5" style={{ alignItems: 'center' }}>
                  <View
                  className="items-center justify-center"
                  style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      backgroundColor: '#ef4444', // red-500
                      alignItems: 'center',
                      justifyContent: 'center',
                  }}
                  >
                  <FontAwesome5 name="trash-alt" size={24} color="#fff" />
                  </View>
              </View>
              {/* Confirmation Message */}
              <Text
                  className="text-center mb-8"
                  style={{ color: '#1F2937', fontSize: 17, fontWeight: '500' }}
              >
                  Are you sure you want to delete the student details?
              </Text>
              {/* Buttons */}
              <View
                  style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 12,
                  }}
              >
                  <Pressable
                  onPress={() => setShowDeleteModal(false)}
                  style={{
                      flex: 1,
                      borderWidth: 1,
                      borderColor: '#ef4444',
                      borderRadius: 6,
                      paddingVertical: 12,
                      marginRight: 8,
                      alignItems: 'center',
                  }}
                  >
                  <Text style={{ color: '#ef4444', fontSize: 16, fontWeight: '500' }}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    onPress={HandelDeleteLogic} // <-- replace with confirm delete logic
                  style={{
                      flex: 1,
                      backgroundColor: '#ef4444',
                      borderRadius: 6,
                      paddingVertical: 12,
                      alignItems: 'center',
                  }}
                  >
                  <Text style={{ color: '#fff', fontSize: 16, fontWeight: '500' }}>Confirm</Text>
                  </Pressable>
                      </View>
                      {/* Close Button (optional, top right) */}
                      <Pressable
                          onPress={() => setShowDeleteModal(false)}
                          style={{ position: 'absolute', top: 16, right: 16 }}
                      >
                          <FontAwesome5 name="times" size={20} color="#6B7280" />
                      </Pressable>
                      </View>
                  </Pressable>
                  </Modal>
      
    </View>
  );
};

export default Admin_liveclass; 