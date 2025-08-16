"use client"

import { useState } from "react"
import { View, Text, ScrollView, Pressable, Image, TextInput, Modal } from "react-native"
import { FontAwesome5 } from "@expo/vector-icons"
import Navbar from "../../components/Navbar"
import { useRouter } from "expo-router"

const Admin_Viewslip = () => {
  const router = useRouter()
  const [IsVisible, setIsVisible] = useState(false)
  const [message, setMessage] = useState("")
  const [remark, setRemark] = useState("")
  const [totalDueAmount, setTotalDueAmount] = useState("")
  const [months, setMonths] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [showFeeReceipt, setShowFeeReceipt] = useState(false)

  const [isStudentDetailsExpanded, setIsStudentDetailsExpanded] = useState(true)

  const studentData = [
    { label: "Student ID", value: "59248" },
    { label: "Name", value: "789456" },
    { label: "Class", value: "Abhinav Kumar" },
    { label: "Class", value: "8" },
    { label: "Date Of Birth", value: "Male" },
    { label: "Gender", value: "Indian" },
    { label: "Aadhar Number", value: "Hindi" },
    { label: "Father Name", value: "29-05-2024" },
    { label: "Contact Number", value: "Hindu" },
  ]

  const monthlyData = [
    { month: "January", slip: "View Slip(2-02-25)", hasSlip: true },
    { month: "February", slip: "View Slip(2-02-25)", hasSlip: true },
    { month: "March", slip: "View Slip(2-02-25)", hasSlip: true },
    { month: "April", slip: "View Slip(2-02-25)", hasSlip: true },
    { month: "May", slip: "NA", hasSlip: false },
    { month: "June", slip: "NA", hasSlip: false },
    { month: "July", slip: "NA", hasSlip: false },
    { month: "August", slip: "NA", hasSlip: false },
    { month: "September", slip: "NA", hasSlip: false },
    { month: "October", slip: "NA", hasSlip: false },
  ]

  return (
    <View className="flex-1 bg-gray-100">
      <Navbar />

      {/* Header */}
      <View className=" bg-blue-500">
        <View className="flex-row items-center ml-6 py-3 justify start">
          <Pressable onPress={() => router.replace("/admin/Admin_FeesD")}>
            <FontAwesome5 name="chevron-left" size={18} color="#fff" />
          </Pressable>

          <Pressable
            className="bg-white border border-blue-500 rounded "
            style={{ right: -230 }}
            onPress={() => setIsVisible(true)}
          >
            <Text className="text-gray-800 px-2 py-1">Fee Notice</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView className="flex-1 bg-gray-100 p-4">
        {/* Student Details Section */}
        <View className="bg-white rounded-lg shadow-sm mb-4">
          <Pressable
            onPress={() => setIsStudentDetailsExpanded(!isStudentDetailsExpanded)}
            className="bg-blue-200 px-4 py-3 rounded-t-lg flex-row justify-between items-center"
          >
            <Text className="text-gray-700 font-medium text-base">Student Details</Text>
            <Text className="text-gray-600 text-lg">{isStudentDetailsExpanded ? "▲" : "▼"}</Text>
          </Pressable>

          {isStudentDetailsExpanded && (
            <View className="p-4">
              {studentData.map((item, index) => (
                <View key={index} className="flex-row justify-between py-2 border-b border-gray-100">
                  <Text className="text-gray-600 text-sm flex-1">{item.label}</Text>
                  <Text className="text-gray-800 text-sm flex-1 text-right">{item.value}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Fee Slip By Month Section */}
        <View className="bg-white rounded-lg shadow-sm">
          <Text className="text-gray-700 font-medium text-base p-4 pb-2">Fee Slip By Month</Text>

          {/* Header Row */}
          <View className="flex-row bg-blue-500">
            <View className="flex-1 py-3 px-4 border-r border-blue-400">
              <Text className="text-white font-medium text-center">Month</Text>
            </View>
            <View className="flex-1 py-3 px-4">
              <Text className="text-white font-medium text-center">Pay Slip</Text>
            </View>
          </View>

          {/* Data Rows */}
          {monthlyData.map((item, index) => (
            <View key={index} className="flex-row border-b border-gray-200">
              <View className="flex-1 py-3 px-4 border-r border-gray-200">
                <Text className="text-gray-800 text-sm">{item.month}</Text>
              </View>
              <View className="flex-1 py-3 px-4 justify-center">
                {item.hasSlip ? (
                  <Pressable onPress={() => setShowFeeReceipt(true)}>
                    <Text className="text-blue-500 text-sm underline">{item.slip}</Text>
                  </Pressable>
                ) : (
                  <Text className="text-gray-500 text-sm text-center">{item.slip}</Text>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Fee Notice Modal  */}
      <Modal visible={IsVisible}
       transparent={true} 
       animationType="fade"
       onRequestClose={() => setIsVisible(false)}
      >
        <Pressable
          className="flex-1 items-center justify-center"
          
          style={{ backgroundColor: "rgba(0,0,0,0.3)" , width: '100%', height: '100%'}}
          onPress={() => setIsVisible(false)}
        >
          <View className="flex-1 justify-center items-center px-4">
            <View
              className="bg-white rounded-lg"
              style={{ width: 320, maxHeight: 700 }}
              onStartShouldSetResponder={() => true}
            >
              {/* Close Button */}
              <Pressable onPress={() => setIsVisible(false)} className="absolute top-3 right-3">
                <FontAwesome5 name="times" size={16} color="#6B7280" />
              </Pressable>

              {/* Modal Content */}
              <View className="p-4">
                {/* School Info */}
                <View className="flex-row items-center border-b border-b-gray-300 mb-4">
                  <Image
                    source={require("../../assets/images/Fee_notice.png")}
                    style={{ marginTop: 20, width: 60, height: 50, marginBottom: 25 }}
                    resizeMode="cover"
                    fadeDuration={0}
                  />
                  <View className="flex-1 ml-3">
                    <Text className="font-bold text-gray-800 text-sm">SOFT WEB PUBLIC SCHOOL</Text>
                    <Text className="text-gray-600 text-xs mt-1">
                      Pipaniyan Road Bhagwati Pur Barauli{"\n"}
                      Dummy | Dummy | U-Dise- 10151204303{"\n"}
                      Affiliation No 2712520212181016525
                    </Text>
                  </View>
                </View>

                {/* Form Fields */}
                <View className="space-y-4">
                  {/* Message */}
                  <View>
                    <Text className="text-gray-700 font-medium mb-2">Message</Text>
                    <TextInput
                      value={message}
                      onChangeText={setMessage}
                      placeholder="Type here"
                      placeholderTextColor="#9CA3AF"
                      className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                      multiline
                    />
                  </View>

                  {/* Remark */}
                  <View>
                    <Text className="text-gray-700 font-medium mb-2">Remark</Text>
                    <TextInput
                      value={remark}
                      onChangeText={setRemark}
                      placeholder="Type here"
                      placeholderTextColor="#9CA3AF"
                      className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                    />
                  </View>

                  {/* Total Due Fee Amount */}
                  <View>
                    <Text className="text-gray-700 font-medium mb-2">Total Due Fee Amount</Text>
                    <TextInput
                      value={totalDueAmount}
                      onChangeText={setTotalDueAmount}
                      placeholder="Type here"
                      placeholderTextColor="#9CA3AF"
                      className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                      keyboardType="numeric"
                    />
                  </View>

                  {/* Months */}
                  <View>
                    <Text className="text-gray-700 font-medium mb-2">Months</Text>
                    <TextInput
                      value={months}
                      onChangeText={setMonths}
                      placeholder="Type here"
                      placeholderTextColor="#9CA3AF"
                      className="border border-gray-300 rounded-lg px-3 py-3 text-gray-800"
                    />
                  </View>
                </View>

                {/* Send Button */}
                <Pressable
                  onPress={() => {
                  setIsVisible(false)
                  setShowModal(true)
                  }}
                  className="bg-blue-500 rounded-lg py-4 mt-6 active:bg-blue-600"
                >
                  <Text className="text-white text-center font-semibold text-lg">Send</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Pressable>
      </Modal>

      {/* Send Modal */}
     <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
    <View className="flex-1 justify-center items-center">
      {/* Dark backdrop */}
      <Pressable
        style={{position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)"}}
        onPress={() => setShowModal(false)}
      />

      {/* White content card */}
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 10,
          width: 335,
          maxHeight: 690,
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        {/* Close Button */}
        <Pressable
          onPress={() => setShowModal(false)}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 3,
          }}
        >
          <FontAwesome5 name="times" size={16} color="#6B7280" />
        </Pressable>

        {/* Scrollable Content */}
        <ScrollView
          contentContainerStyle={{ padding: 12, paddingTop: 40 }}
          showsVerticalScrollIndicator={false}
        >
              <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 16 }}>
                Fee Notice
              </Text>

              {/* School Header */}
              <View className="flex-row mb-4 border-b border-gray-300">
                <Image
                  source={require("../../assets/images/Fee_notice.png")}
                  style={{ width: 60, height: 65 }}
                  resizeMode="cover"
                />
                <View className="flex-1 ml-4 mb-2">
                  <Text className="text-xm font-bold text-gray-800">
                    SOFT WEB PUBLIC SCHOOL
                  </Text>
                  <Text className="text-sm mt-1 text-gray-300">
                    Pipaniyan Road Bhagwati Pur Barauli{"\n"}
                    Dummy | Dummy | U-Dise- 10151204303{"\n"}
                    Affiliation No 2712520212181016525
                  </Text>
                </View>
              </View>

              {/* Message */}
              <View className="flex-row items-center mb-3">
                <Text className="text-gray-700 font-semibold text-xm">Subject:</Text>
                <Text className="text-blue-500 font-semibold text-xm"> Pending School Fee Payment Notification</Text>
              </View>

              <View className="bg-blue-300 rounded-lg p-4 mb-1">
              <Text style={{ fontSize: 14, marginBottom: 8 }}>
                Dear Parent/Guardian,
              </Text>

              <Text style={{ fontSize: 14, marginBottom: 12, lineHeight: 20 }}>
                This is to inform you that your ward, Samir Alam, son of Amir Alam,
                studying in Class 6 (A) (Reg. No. 326), has outstanding school fees.
              </Text>

              {/* Bullet points */}
              <Text style={{ fontSize: 14, marginBottom: 4 }}>● Total Due Amount: ₹2,200</Text>
              <Text style={{ fontSize: 14, marginBottom: 4 }}>● Pending Months: January, February, March</Text>
              <Text style={{ fontSize: 14, marginBottom: 4 }}>● Last Date For Payment: 25-05-2024</Text>
              <Text style={{ fontSize: 14, marginBottom: 4 }}>
                ● Payment Method: Please deposit the fee at the school fee counter at the earliest.
              </Text>

              </View>

              {/* Contact */}
              <Text style={{ fontSize: 14, marginVertical: 12 }}>
                For any queries, contact us at{" "}
                <Text style={{ color: "#2563eb", fontWeight: "bold" }}>
                  9999999999
                </Text>.
              </Text>

              {/* Closing */}
              <Text style={{ fontSize: 14, marginBottom: 4 }}>
                Kindly ensure timely payment to avoid inconvenience.
              </Text>
              <Text style={{ fontSize: 14, marginBottom: 12 }}>Best Regards,</Text>

              {/* Footer */}
              <Text style={{ fontWeight: "bold", fontSize: 14 }}>[School Name]</Text>
              <Text style={{ fontSize: 12, color: "#555", marginBottom: 20 }}>
                [School Contact Details]
              </Text>

              {/* Button */}
              <Pressable
                onPress={() => setShowModal(false)}
                style={{
                  backgroundColor: "#2563eb",
                  paddingVertical: 12,
                  borderRadius: 6,
                  marginBottom: 16,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    textAlign: "center",
                    fontWeight: "600",
                    fontSize: 16,
                  }}
                >
                  Print Amount
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* view slip modal */}

      <Modal
        visible={showFeeReceipt}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowFeeReceipt(false)}
      >
        <View className="flex-1 justify-center items-center relative">
          {/* Backdrop */}
          <Pressable
        style={{position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)"}}
            onPress={() => setShowFeeReceipt(false)}
          />

          {/* White Content Card */}
          <View className="bg-white rounded-lg overflow-hidden z-20"
          style={{ width: 330, maxHeight: 680 }}>
            {/* Close Button */}
            <Pressable
              onPress={() => setShowFeeReceipt(false)}
              className="absolute top-3 right-3 z-30"
            >
              <FontAwesome5 name="times" size={16} color="#6B7280" />
            </Pressable>

            {/* Scrollable Content */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 16 }}
              className="p-4 pt-10"
            >
              {/* Header */}
              <Text className="font-bold text-lg mb-4">Fee Receipt</Text>

              {/* School Info */}
              <View className="flex-row items-center mb-4 gap-2 pb-3 mx-1 border-b border-gray-300">
                <Image
                  source={require("../../assets/images/Fee_notice.png")}
                  style={{ width: 60, height: 65 }}
                  resizeMode="cover"
                />
                <View className="flex-1">
                  <Text className="font-bold text-gray-800 text-base">
                    SOFT WEB PUBLIC SCHOOL
                  </Text>
                  <Text className="text-gray-600 text-xs mt-1">
                    LOREM IPSUM IS SIMPLY DUMMY TEXT OF THE
                    PRINTING AND TYPES
                  </Text>
                  <View className="flex-row items-center mt-2">
                    <FontAwesome5 name="phone" size={12} color="#6B7280" />
                    <Text className="text-gray-600 text-xs ml-1 mr-4">9999999999</Text>
                    <FontAwesome5 name="envelope" size={12} color="#6B7280" />
                    <Text className="text-gray-600 text-xs ml-1">example@gmail.com</Text>
                  </View>
                </View>
              </View>

              {/* Registration details */}
              <Text className="text-gray-700 text-xs mb-4 text-center">
                REGISTRATION NO- 217122620211218101625 U-DISE- 10151204303
              </Text>

              {/* Fee Receipt Banner */}
              <View className="flex-row justify-between px-2 bg-blue-200 rounded-lg py-3 mb-4">
                <Text className="text-center font-bold text-gray-800 text-base">
                  Fee Receipt
                </Text>
                <Text className="text-center font-bold text-gray-800 text-base">
                  2023 - 2024
                </Text>
              </View>

              {/* Student Details Grid */}
              <View className="mb-4">
                <View className="flex-row mb-2">
                  <Text className="flex-1 text-gray-600 text-xs">REG. No: 362</Text>
                  <Text className="flex-1 text-gray-600 text-xs">Ref No:</Text>
                </View>
                <View className="flex-row mb-2">
                  <Text className="flex-1 text-gray-600 text-xs">Receipt No: 4247</Text>
                  <Text className="flex-1 text-gray-600 text-xs">SR No: 0</Text>
                </View>
                <View className="flex-row mb-2">
                  <Text className="flex-1 text-gray-600 text-xs">Name: SAMIR ALAM</Text>
                  <Text className="flex-1 text-gray-600 text-xs">Date: 7-feb-24</Text>
                </View>
                <View className="flex-row mb-2">
                  <Text className="flex-1 text-gray-600 text-xs">
                    Address: PIRAHIYAN, GOPALGANJ
                  </Text>
                  <Text className="flex-1 text-gray-600 text-xs">Class: 6 (A)</Text>
                </View>
                <Text className="flex-1 text-gray-600 text-xs">
                  Father Name: AMIR ALAM
                </Text>
              </View>

              {/* Fee Table */}
              <View className="border border-gray-300 rounded-lg mb-4">
                {/* Table Header */}
                <View className="flex-row bg-blue-200">
                  <View className="flex-1 py-2 px-3 border-r border-gray-300">
                    <Text className="font-bold text-gray-800 text-sm text-center">
                      Fee Type
                    </Text>
                  </View>
                  <View className="flex-1 py-2 px-3">
                    <Text className="font-bold text-gray-800 text-sm text-center">
                      Amount
                    </Text>
                  </View>
                </View>

                {/* Table Rows */}
                <View className="flex-row border-b border-gray-300">
                  <View className="flex-1 py-2 px-3 border-r border-gray-300">
                    <Text className="text-gray-700 text-sm">Monthly Fee</Text>
                  </View>
                  <View className="flex-1 py-2 px-3">
                    <Text className="text-gray-700 text-sm text-center">1,400</Text>
                  </View>
                </View>

                <View className="flex-row border-b border-gray-300">
                  <View className="flex-1 py-2 px-3 border-r border-gray-300">
                    <Text className="text-gray-700 text-sm">Festival Fee</Text>
                  </View>
                  <View className="flex-1 py-2 px-3">
                    <Text className="text-gray-700 text-sm text-center">100</Text>
                  </View>
                </View>

                <View className="flex-row border-b border-gray-300">
                  <View className="flex-1 py-2 px-3 border-r border-gray-300">
                    <Text className="text-gray-700 text-sm font-bold">Total</Text>
                  </View>
                  <View className="flex-1 py-2 px-3">
                    <Text className="text-gray-700 text-sm text-center">
                      1,500 <Text className="text-green-600 font-bold">( Paid )</Text>
                    </Text>
                  </View>
                </View>

                <View className="flex-row">
                  <View className="flex-1 py-2 px-3 border-r border-gray-300">
                    <Text className="text-gray-700 text-sm font-bold">Dues</Text>
                  </View>
                  <View className="flex-1 py-2 px-3">
                    <Text className="text-gray-700 text-sm text-center">0</Text>
                  </View>
                </View>
              </View>

              {/* Footer */}
              <View className="mb-4">
                <Text className="text-gray-700 text-xs mb-2">
                  Amount in word (One Thousand Five Hundred Rupees Only)
                </Text>
                <Text className="text-gray-700 text-xs mb-2">
                  Payment Mode: CASH Reference No; Bank Name:, Remark: NIL AU
                </Text>
                <View className="flex-row justify-between items-center mt-3">
                  <Text className="text-red-600 text-xs font-bold">Student Copy</Text>
                  <Text className="text-gray-600 text-xs">
                    Print-07-feb24 4:19:01 PM
                  </Text>
                </View>
                <Text className="text-gray-700 text-xs mt-2">Printed By: RITU KUMAR</Text>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

    </View>
  )
}

export default Admin_Viewslip;
