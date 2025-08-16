import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import Navbar from '../../components/Navbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import Attendance_calendar from '../../components/Attendance_calendar';

import { Platform } from 'react-native';

const Admin_teacher_attend_calendar = () => {
    const router = useRouter();
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());
    const [selectedYear, setSelectedYear] = useState("2025")
    const [selectedMonth, setSelectedMonth] = useState("Feb")
    const [viewMode, setViewMode] = useState("Month")
    const [showYearDropdown, setShowYearDropdown] = useState(false)
    const [showMonthDropdown, setShowMonthDropdown] = useState(false)
    const years = ["2023", "2024", "2025", "2026"]
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

    const onChange = (event: any, selectedDate?: Date | undefined) => {
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    // Generate calendar days for the month
  const generateCalendarDays = () => {
    const days = []
    let dayCounter = 1

    // Generate 6 weeks of calendar
    for (let week = 0; week < 6; week++) {
      const weekDays = []
      for (let day = 0; day < 7; day++) {
        if (dayCounter <= 31) {
          weekDays.push(dayCounter)
          dayCounter++
        } else {
          weekDays.push(null)
        }
      }
      days.push(weekDays)
    }
    return days
  }

  const calendarDays = generateCalendarDays()

  const handleDatePress = (date: number) => {
    console.log(`Mark attendance for ${selectedMonth} ${date}, ${selectedYear}`)
  }

    return (
        <View className="flex-1 bg-gray-50">
            {/* Header */}
            <Navbar/>

            {/* backtrack line */}
            <View className='bg-blue-500'>
                <View className='flex-row items-center ml-6 py-3 justify start'>
                    <Pressable onPress={()=>router.replace('/admin/Admin_teacher_attend')}>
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

            <View className="flex-1 bg-gray-100 p-4">
                {/* Student Attendance Calendar Button */}
                <View className="mt-4 mb-4">
                    <Pressable className="bg-blue-100 border border-blue-300 rounded-lg py-3 items-center">
                        <Text className="text-blue-600 font-semibold">Teacher Attendance Calendar</Text>
                    </Pressable>
                </View>

                {/* Date Controls */}
      <View className="flex-row justify-between mb-4 relative">
        {/* Year Dropdown */}
        <View className="relative">
          <Pressable
            onPress={() => {
              setShowYearDropdown(!showYearDropdown)
              setShowMonthDropdown(false)
            }}
            className="bg-white border border-gray-300 rounded px-4 py-2 min-w-[70px]"
          >
            <Text className="text-center text-gray-700">{selectedYear}</Text>
          </Pressable>

          {showYearDropdown && (
            <View className="absolute top-12 left-0 bg-white border border-gray-300 rounded shadow-lg z-10 min-w-[70px]">
              {years.map((year) => (
                <Pressable
                  key={year}
                  onPress={() => {
                    setSelectedYear(year)
                    setShowYearDropdown(false)
                  }}
                  className="px-4 py-2 border-b border-gray-200"
                >
                  <Text className="text-center text-gray-700">{year}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Month Dropdown */}
        <View className="relative">
          <Pressable
            onPress={() => {
              setShowMonthDropdown(!showMonthDropdown)
              setShowYearDropdown(false)
            }}
            className="bg-white border border-gray-300 rounded px-4 py-2 min-w-[60px]"
          >
            <Text className="text-center text-gray-700">{selectedMonth}</Text>
          </Pressable>

            {showMonthDropdown && (
                <View className="absolute top-12 left-0 bg-white border border-gray-300 rounded shadow-lg z-10 min-w-[60px]">
                <ScrollView className="max-h-48">
                    {months.map((month) => (
                    <Pressable
                        key={month}
                        onPress={() => {
                        setSelectedMonth(month)
                        setShowMonthDropdown(false)
                        }}
                        className="px-4 py-2 border-b border-gray-200"
                    >
                        <Text className="text-center text-gray-700">{month}</Text>
                    </Pressable>
                    ))}
                </ScrollView>
                </View>
            )}
        </View>

            {/* View Mode Buttons */}
            <Pressable
            onPress={() => setViewMode("Month")}
            className={`px-4 py-2 rounded ${viewMode === "Month" ? "bg-blue-500" : "bg-white border border-gray-300"}`}
            >
            <Text className={`text-center ${viewMode === "Month" ? "text-white" : "text-gray-700"}`}>Month</Text>
            </Pressable>

            <Pressable
            onPress={() => setViewMode("Year")}
            className={`px-4 py-2 rounded ${viewMode === "Year" ? "bg-blue-500" : "bg-white border border-gray-300"}`}
            >
            <Text className={`text-center ${viewMode === "Year" ? "text-white" : "text-gray-700"}`}>Year</Text>
            </Pressable>
        </View>

          <View style={{ flex: 1}}>
  <Attendance_calendar />
</View>


        </View>
    </View>

    );
}
export default Admin_teacher_attend_calendar;