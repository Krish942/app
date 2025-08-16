import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
  Modal,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const AddTeacherDetails = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1 fields
    staffId: '',
    name: '',
    dateOfBirth: '',
    gender: '',
    contactNumber: '',
    email: '',
    education: '',
    address: '',
    
    // Step 2 fields
    aadharNumber: '',
    position: '',
    employmentType: '',
    emergencyContactNumber: '',
    emergencyContactRelationship: '',
    nationality: '',
    languageSpoken: '',
    salary: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const FormField = ({ label, placeholder, value, onChangeText, keyboardType = 'default', required = false }) => (
    <View className="mb-3">
      <Text className="text-gray-800 text-sm font-medium mb-1">
        {label}{required && '*'}
      </Text>
      <TextInput
        className="bg-white border border-gray-300 rounded px-3 py-2 text-gray-700"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );

  const PickerField = ({ label, selectedValue, onValueChange, items, required = false }) => (
    <View className="mb-3">
      <Text className="text-gray-800 text-sm font-medium mb-1">
        {label}{required && '*'}
      </Text>
      <View className="bg-white border border-gray-300 rounded">
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          style={{ height: 40 }}
        >
          <Picker.Item label="Select" value="" />
          {items.map((item, index) => (
            <Picker.Item key={index} label={item.label} value={item.value} />
          ))}
        </Picker>
      </View>
    </View>
  );

  const handleNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Show success popup after step 2
      setShowSuccessModal(true);
    }
  };

  const handleBackToStaff = () => {
    setShowSuccessModal(false);
    // Navigate back to staff list or dashboard
    console.log('Navigate back to staff list');
  };

  const SuccessModal = () => (
    <Modal
      visible={showSuccessModal}
      transparent={true}
      animationType="fade"
    >
      <View className="flex-1   justify-center items-center" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
        <View className="bg-white rounded-lg p-8 mx-6 items-center">
          <View className="w-16 h-16 bg-blue-500 rounded-full items-center justify-center mb-4">
            <Feather name="check" size={32} color="white" />
          </View>
          <Text className="text-lg font-semibold text-gray-900 mb-2">
            Saved Successfully
          </Text>
          <Text className="text-base text-gray-600 text-center mb-6">
            Add the Staff Details
          </Text>
          <TouchableOpacity 
            onPress={handleBackToStaff}
            className="bg-blue-500 rounded py-3 px-8"
          >
            <Text className="text-white font-semibold">OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50 w-full">
      <StatusBar barStyle="light-content" backgroundColor="#007BFF" />

      {/* Header */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }}
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity className="flex-row items-center border border-white px-3 py-1.5 rounded mr-2">
              <Feather name="upload" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Export</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded">
              <Feather name="plus" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4 bg-[#F4F4F4]" showsVerticalScrollIndicator={false}>

        {/* Step 1 - Add Staff Details */}
        {currentStep === 1 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add Staff Details</Text>

            <FormField 
              label="Staff ID" 
              placeholder="Type here" 
              value={formData.staffId} 
              onChangeText={(v) => handleInputChange('staffId', v)} 
              required 
            />
            
            <FormField 
              label="Name*" 
              placeholder="Type here" 
              value={formData.name} 
              onChangeText={(v) => handleInputChange('name', v)} 
              required 
            />
            
            <FormField 
              label="Date of Birth*" 
              placeholder="MM/DD/YYYY" 
              value={formData.dateOfBirth} 
              onChangeText={(v) => handleInputChange('dateOfBirth', v)} 
              required 
            />
            
            <PickerField 
              label="Gender*" 
              selectedValue={formData.gender} 
              onValueChange={(v) => handleInputChange('gender', v)} 
              items={[
                { label: 'Male', value: 'male' },
                { label: 'Female', value: 'female' },
                { label: 'Other', value: 'other' }
              ]} 
              required 
            />
            
            <FormField 
              label="Contact Number*" 
              placeholder="Type here" 
              value={formData.contactNumber} 
              onChangeText={(v) => handleInputChange('contactNumber', v)} 
              keyboardType="phone-pad"
              required 
            />
            
            <FormField 
              label="Email*" 
              placeholder="Type here" 
              value={formData.email} 
              onChangeText={(v) => handleInputChange('email', v)} 
              keyboardType="email-address"
              required 
            />
            
            <FormField 
              label="Education*" 
              placeholder="Type here" 
              value={formData.education} 
              onChangeText={(v) => handleInputChange('education', v)} 
              required 
            />
            
            <FormField 
              label="Address*" 
              placeholder="Type here" 
              value={formData.address} 
              onChangeText={(v) => handleInputChange('address', v)} 
              required 
            />

            <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 mt-6 mb-8">
              <Text className="text-white text-center text-base font-semibold">Save & Continue</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Step 2 - Add More Details */}
        {currentStep === 2 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add Staff Details</Text>

            <FormField 
              label="Aadhar Number*" 
              placeholder="Type here" 
              value={formData.aadharNumber} 
              onChangeText={(v) => handleInputChange('aadharNumber', v)} 
              required 
            />
            
            <FormField 
              label="Position*" 
              placeholder="Type here" 
              value={formData.position} 
              onChangeText={(v) => handleInputChange('position', v)} 
              required 
            />
            
            <FormField 
              label="Employment Type*" 
              placeholder="Type here" 
              value={formData.employmentType} 
              onChangeText={(v) => handleInputChange('employmentType', v)} 
              required 
            />
            
            <FormField 
              label="Emergency Contact Number*" 
              placeholder="Type here" 
              value={formData.emergencyContactNumber} 
              onChangeText={(v) => handleInputChange('emergencyContactNumber', v)} 
              keyboardType="phone-pad"
              required 
            />
            
            <FormField 
              label="Emergency Contact Relationship*" 
              placeholder="Type here" 
              value={formData.emergencyContactRelationship} 
              onChangeText={(v) => handleInputChange('emergencyContactRelationship', v)} 
              required 
            />
            
            <FormField 
              label="Nationality*" 
              placeholder="Type here" 
              value={formData.nationality} 
              onChangeText={(v) => handleInputChange('nationality', v)} 
              required 
            />
            
            <PickerField 
              label="Language Spoken*" 
              selectedValue={formData.languageSpoken} 
              onValueChange={(v) => handleInputChange('languageSpoken', v)} 
              items={[
                { label: 'Hindi', value: 'hindi' },
                { label: 'English', value: 'english' },
                { label: 'Bengali', value: 'bengali' },
                { label: 'Tamil', value: 'tamil' }
              ]} 
              required 
            />
            
            <FormField 
              label="Salary*" 
              placeholder="Type here" 
              value={formData.salary} 
              onChangeText={(v) => handleInputChange('salary', v)} 
              keyboardType="numeric"
              required 
            />

            <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 mt-6 mb-8">
              <Text className="text-white text-center text-base font-semibold">Submit</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      {/* Success Modal */}
      <SuccessModal />
    </SafeAreaView>
  );
};

export default AddTeacherDetails;