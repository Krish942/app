import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { FontAwesome5, Feather } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import Navbar from '../../components/Navbar';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';

const Admin_calendar = () => {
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

    const days = [
        { day: "Su", date: "01" },
        { day: "Mo", date: "02" },
        { day: "Tu", date: "03" },
        { day: "We", date: "04" },
    ];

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
                    <Pressable onPress={()=>router.replace('/admin/AdminDashboard')}>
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
                <Text className="text-gray-700 font-semibold text-lg mb-4">Calendar</Text>

                {/* Search and Filter */}
                                      <View className='flex-row items-center mb-4 gap-3'>
                                          <View className='flex-1 bg-white rounded-lg px-3 flex-row items-center border border-gray-200'>
                                              <FontAwesome name="search" size={16} color="#9CA3AF" />
                                                <TextInput placeholder="Search..." className="text-gray-700" placeholderTextColor="#9CA3AF" />
                                          </View>
                                          <Pressable className='bg-white rounded-lg px-4 py-2 flex-row items-center border border-gray-200'>
                                              <FontAwesome name="filter" size={16} color="#6B7280" />
                                              <Text className='ml-2 text-gray-600'>Filter</Text>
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
                        className="bg-white border border-gray-300 rounded px-3 py-2 min-w-[70px]"
                    >
                        <View className="flex-row items-center gap-2 justify-between">
                            <Text className="text-center text-gray-700">{selectedYear}</Text>
                            <FontAwesome5 name={!showYearDropdown ? 'chevron-down': 'chevron-up'} size={14} color="#9CA3AF" />
                        </View>
                        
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
                <View className="flex-row items-center gap-2 justify-between">
                    <Text className="text-center text-gray-700">{selectedMonth}</Text>
                    <FontAwesome5 name={!showMonthDropdown ? 'chevron-down': 'chevron-up'} size={14} color="#9CA3AF" />
                </View>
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
        <ScrollView className="flex-1 bg-gray-100">
          <View className="mx-2 ml-6 mr-6 mt-2">
        {/* Calendar Grid */}
        <View className="border border-gray-300 rounded overflow-hidden"
         style={{width: 330, marginLeft: -20}}>
           {/* Calendar Rows */}
           {[...Array(6)].map((_, rowIdx) => (
             <View key={rowIdx} className="flex-row">
               {days.map((d, colIdx) => (
                 <View
                   key={colIdx}
                   className={`flex-1 border-r border-b border-gray-300 bg-gray-200 px-2 min-h-[80px] ${
                     rowIdx === 0 && colIdx === 0 ? "bg-blue-200" : ""
                   }`}
                 >
                   {/* First cell with attendance info */}
                   {rowIdx === 0 && colIdx === 0 ? (
                    <Pressable onPress={()=> router.replace('/admin/Admin_calendar_add_event')}>
                     <View>
                        <Text className="text-xs text-gray-500"
                            style={{top:0, right:-50}}>
                            {d.day}
                        </Text>
                       <Text className="text-xs text-gray-500"
                            style={{top:0, right:-50}}>
                            {d.date}
                       </Text>
                       <Text className="text-xs text-blue-700  text-center underline">Add</Text>
                     </View>
                     </Pressable>
                   ) : (
                     <View>
                       <Text className="text-xs text-gray-500"
                         style={{top:0, right:-48}}>
                         {d.day}
                       </Text>
                       <Text className="text-xs text-gray-500"
                         style={{top:0, right:-48}}>
                         {d.date}
                       </Text>
                     </View>
                   )}
                 </View>
               ))}
             </View>
           ))}
         </View>
       </View>
     </ScrollView>
</View>


        </View>
    </View>

    );
}
export default Admin_calendar;
