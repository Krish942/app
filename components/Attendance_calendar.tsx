import React from "react";
import { View, Text, ScrollView } from "react-native";

const days = [
  { day: "Su", date: "01" },
  { day: "Mo", date: "02" },
  { day: "Tu", date: "03" },
  { day: "We", date: "04" },
];

export default function CalendarGrid() {
  return (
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
                    rowIdx === 0 && colIdx === 0 ? "bg-blue-100" : ""
                  }`}
                >
                  {/* First cell with attendance info */}
                  {rowIdx === 0 && colIdx === 0 ? (
                    <View>
                        <Text className="text-xs text-gray-500"
                        style={{top:0, right:-50}}>
                        {d.day}
                      </Text>
                      <Text className="text-xs text-gray-500"
                        style={{top:0, right:-50}}>
                        {d.date}
                      </Text>
                      <Text className="text-xs text-blue-900">10.00 - 10.45</Text>
                      <Text className="text-xs text-blue-700 underline">Mark Attendance</Text>
                    </View>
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
  );
}