import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Modal,
  Image,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as DocumentPicker from 'expo-document-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, MaterialIcons } from '@expo/vector-icons';

export default function StudentDetailsForm() {
  const [formData, setFormData] = useState({
    profilePhoto: null,
    studentId: '',
    formNumber: '',
    admissionNumber: '',
    name: '',
    class: '',
    admissionType: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
  });

  const [secondFormData, setSecondFormData] = useState({
    motherTongue: '',
    religion: '',
    caste: '',
    bloodGroup: '',
    aadharNumber: '',
    contactNumber: '',
    email: '',
    totalFees: '',
    session: '',
    address: '',
  });

  const [thirdFormData, setThirdFormData] = useState({
    fatherName: '',
    fatherContactNumber: '',
    fatherAadharNumber: '',
    fatherOccupation: '',
    motherName: '',
    motherContactNumber: '',
    motherAadharNumber: '',
    motherOccupation: '',
    annualIncome: '',
    parentAddress: '',
  });

  const [forthFormData, setFourthFormData] = useState({
    guardianName: '',
    guardianContactNumber: '',
    guardianAadharNumber: '',
    guardianOccupation: '',
    relationshipWithGuardian: '',
  });
const [additionalDetails1, setAdditionalDetails1] = useState({
  uuseCode: '',
  section: '',
  permanentEducationNumber: '',
  bplBeneficiary: '',
  antyodayaBeneficiary: '',
  ewsDisadvantagedGroup: '',
  studentNameAsPerAadhar: '',
  whetherCWSN: '',
  typeOfImpairments: '',
  phoneNumber: '',
  indianNationality: '',
  alternateMobileNumber: '',
  outOfSchoolChild: ''
});

const [additionalDetails2, setAdditionalDetails2] = useState({
  childMaintenance: '',
  disabilityPercentage: '',
  admittedUnder: '',
  admissionDate: '',
  bgmNumber: '',
  mediumOfInstruction: '',
  previousClassResult: '',
  academicStream: '',
  medalsObtainedPercentage: '',
  previousAcademicYearSchooling: '',
  previousAttendanceDays: '',
  previousClass: '',
  facilityProvided: ''
});

const [additionalDetails3, setAdditionalDetails3] = useState({
  autismSpectrumDisorder: '',
  centralScholarship: '',
  adhdScreening: '',
  scholarshipCodeName: '',
  extracurricularActivity: '',
  stateScholarship: '',
  otherScholarship: '',
  mentorship: '',
  scholarshipAmount: '',
  facilitiesProvidedCWSN: '',
  olympicsParticipation: '',
  learningDisabilityScreening: '',
  nccParticipation: '',
  learningDisabilityType: '',
  digitalDeviceCapability: '',
  height: '',
  weight: ''
});
  const [showModal, setShowModal] = useState(false);
  const [showParentModal, setShowParentModal] = useState(false);
const [showStep4Modal, setShowStep4Modal] = useState(false);
const [showAdditionalDetails1Modal, setShowAdditionalDetails1Modal] = useState(false);
const [showAdditionalDetails2Modal, setShowAdditionalDetails2Modal] = useState(false);
const [showAdditionalDetails3Modal, setShowAdditionalDetails3Modal] = useState(false);
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSecondFormChange = (field, value) => {
    setSecondFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleThirdFormChange = (field, value) => {
    setThirdFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFourthFormChange = (field, value) => {
    setFourthFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }
  const handleAdditionalDetails1Change = (field, value) => {
  setAdditionalDetails1(prev => ({...prev, [field]: value}));
};

const handleAdditionalDetails2Change = (field, value) => {
  setAdditionalDetails2(prev => ({...prev, [field]: value}));
};

const handleAdditionalDetails3Change = (field, value) => {
  setAdditionalDetails3(prev => ({...prev, [field]: value}));
};
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*',
        copyToCacheDirectory: true,
      });
      
      if (!result.cancelled) {
        handleInputChange('profilePhoto', result);
      }
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  const handleSaveAndContinue = () => {
    console.log('Form Data:', formData);
    setShowModal(true);
  };

  const handleSecondFormSave = () => {
    console.log('Second Form Data:', secondFormData);
    setShowModal(false);
    setShowParentModal(true);
  };

 const handleThirdFormSave = () => {
    console.log('Third Form Data:', thirdFormData);
    setShowParentModal(false);
    setShowStep4Modal(true); // Add this line to open step 4
};
const handleFourthFormSave = () => {
    console.log('Fourth Form Data:', forthFormData);
    setShowStep4Modal(false);
    setShowAdditionalDetails1Modal(true); // Open first additional details modal
}

const handleAdditionalDetails1Save = () => {
  console.log('Additional Details 1:', additionalDetails1);
  setShowAdditionalDetails1Modal(false);
  setShowAdditionalDetails2Modal(true);
};

const handleAdditionalDetails2Save = () => {
  console.log('Additional Details 2:', additionalDetails2);
  setShowAdditionalDetails2Modal(false);
  setShowAdditionalDetails3Modal(true);
};

const handleAdditionalDetails3Save = () => {
  console.log('Additional Details 3:', additionalDetails3);
  setShowAdditionalDetails3Modal(false);
  // Here you would typically submit all data to your backend
  alert('All student details saved successfully!');
};

const renderRadioButtons = (state, setState, field) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <TouchableOpacity
        style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}
        onPress={() => setState(prev => ({ ...prev, [field]: 'Yes' }))}
      >
        <MaterialIcons
          name={state[field] === 'Yes' ? 'radio-button-checked' : 'radio-button-unchecked'}
          size={24}
          color={state[field] === 'Yes' ? '#007AFF' : '#999'}
        />
        <Text style={{ marginLeft: 5 }}>Yes</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{ flexDirection: 'row', alignItems: 'center' }}
        onPress={() => setState(prev => ({ ...prev, [field]: 'No' }))}
      >
        <MaterialIcons
          name={state[field] === 'No' ? 'radio-button-checked' : 'radio-button-unchecked'}
          size={24}
          color={state[field] === 'No' ? '#007AFF' : '#999'}
        />
        <Text style={{ marginLeft: 5 }}>No</Text>
      </TouchableOpacity>
    </View>
  );
};

  const ModalHeader = ({ title, onBack }) => {
    return (
      <LinearGradient
        colors={['#007AFF', '#5AC8FA']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-5 pt-3 pb-5"
      >
        <View className="flex-row justify-between items-center pt-2">
          <TouchableOpacity onPress={onBack}>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white text-lg font-medium">{title}</Text>
          <View style={{ width: 24 }} />
        </View>
      </LinearGradient>
    );
  };

  // Common step indicator component
  const StepIndicator = ({ currentStep }) => {
    return (
      <View className="bg-white px-5 py-4">
        <Text className="text-sm text-gray-600 mb-3">Add Student Details</Text>
        <View className="flex-row items-center justify-between">
          {[1, 2, 3, 4, 5].map((step) => (
            <View key={step} className="flex-row items-center flex-1">
              <View className={`w-8 h-8 rounded items-center justify-center ${
                step < currentStep ? 'bg-blue-500' : 
                step === currentStep ? 'border-2 border-blue-500 bg-white' : 
                'border-2 border-gray-300 bg-white'
              }`}>
                <Text className={`text-sm font-semibold ${
                  step < currentStep ? 'text-white' : 
                  step === currentStep ? 'text-blue-500' : 
                  'text-gray-400'
                }`}>{step}</Text>
              </View>
              {step < 5 && <View className={`flex-1 h-0.5 ${
                step < currentStep ? 'bg-blue-500' : 'bg-gray-300'
              } mx-2`} />}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      
      {/* Header */}
      {/* HEADER */}
           <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
             {/* Row 1: Menu + Dashboard + Bell + Profile */}
             <View className="flex-row justify-between items-center px-4 pt-3">
               <View className="flex-row items-center">
                 <Feather name="menu" size={20} color="white" />
                 <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
               </View>
               <View className="flex-row items-center">
                 <MaterialIcons name="notifications-none" size={22} color="white" />
                 <Image
                   source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }} // replace with actual profile URL
                   className="w-7 h-7 rounded-full ml-3"
                 />
               </View>
             </View>
     
             {/* Row 2: Back + Export/Download/Plus */}
             <View className="flex-row justify-between items-center px-4 mt-3">
               <TouchableOpacity>
                 <Feather name="chevron-left" size={24} color="white" />
               </TouchableOpacity>
               <View className="flex-row items-center">
                 <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
                   <Feather name="upload" size={16} color="white" />
                   <Text className="text-white text-sm font-medium ml-1">Export</Text>
                 </TouchableOpacity>
                 <TouchableOpacity className="border border-white p-2 rounded mr-2">
                   <Feather name="download" size={16} color="white" />
                 </TouchableOpacity>
                 
                   <TouchableOpacity className="border border-white p-2 rounded mr-2">
               
                   <Feather name="plus" size={16} color="white" />
                </TouchableOpacity>
               </View>
             </View>
           </View>
      {/* Step Indicator */}
      <View className="bg-white px-5 py-4">
        <Text className="text-sm text-black-600 mb-3">Add Student Details</Text>
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
              <Text className="text-white text-sm font-semibold">1</Text>
            </View>
            <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
          </View>
          
          <View className="flex-row items-center flex-1">
            <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
              <Text className="text-gray-400 text-sm font-semibold">2</Text>
            </View>
            <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
          </View>
          
          <View className="flex-row items-center flex-1">
            <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
              <Text className="text-gray-400 text-sm font-semibold">3</Text>
            </View>
            <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
          </View>
          
          <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
            <Text className="text-gray-400 text-sm font-semibold">4</Text>
          </View>
        </View>
      </View>

      {/* Form Content */}
      <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
        
        {/* Profile Photo */}
        <View className="mb-5">
          <Text className="text-base text-gray-800 mb-3 font-medium">Profile Photo*</Text>
          <View className="flex-row border border-gray-300 rounded-lg bg-white overflow-hidden">
            <TouchableOpacity 
              className="px-4 py-3 bg-gray-100 border-r border-gray-300"
              onPress={pickDocument}
            >
              <Text className="text-sm text-gray-700">Choose File</Text>
            </TouchableOpacity>
            <View className="flex-1 px-4 py-3 justify-center">
              <Text className="text-sm text-gray-500">
                {formData.profilePhoto ? formData.profilePhoto.name : 'No file chosen'}
              </Text>
            </View>
          </View>
        </View>

        {/* Student ID */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Student ID*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="Type here"
            placeholderTextColor="#999"
            value={formData.studentId}
            onChangeText={(text) => handleInputChange('studentId', text)}
          />
        </View>

        {/* Form Number */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Form Number*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="Type here"
            placeholderTextColor="#999"
            value={formData.formNumber}
            onChangeText={(text) => handleInputChange('formNumber', text)}
          />
        </View>

        {/* Admission Number */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Admission Number*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="Type here"
            placeholderTextColor="#999"
            value={formData.admissionNumber}
            onChangeText={(text) => handleInputChange('admissionNumber', text)}
          />
        </View>

        {/* Name */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Name*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="Type here"
            placeholderTextColor="#999"
            value={formData.name}
            onChangeText={(text) => handleInputChange('name', text)}
          />
        </View>

        {/* Class */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Class*</Text>
          <View className="border border-gray-300 rounded-lg bg-white">
            <Picker
              selectedValue={formData.class}
              style={{ height: 50, width: '100%' }}
              onValueChange={(value) => handleInputChange('class', value)}
            >
              <Picker.Item label="Select" value="" color="#999" />
              <Picker.Item label="Class 1" value="1" />
              <Picker.Item label="Class 2" value="2" />
              <Picker.Item label="Class 3" value="3" />
              <Picker.Item label="Class 4" value="4" />
              <Picker.Item label="Class 5" value="5" />
              <Picker.Item label="Class 6" value="6" />
              <Picker.Item label="Class 7" value="7" />
              <Picker.Item label="Class 8" value="8" />
              <Picker.Item label="Class 9" value="9" />
              <Picker.Item label="Class 10" value="10" />
              <Picker.Item label="Class 11" value="11" />
              <Picker.Item label="Class 12" value="12" />
            </Picker>
          </View>
        </View>

        {/* Admission Type */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Admission Type*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="Type here"
            placeholderTextColor="#999"
            value={formData.admissionType}
            onChangeText={(text) => handleInputChange('admissionType', text)}
          />
        </View>

        {/* Date of Birth */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Date of Birth*</Text>
          <TextInput
            className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
            placeholder="MM/DD/YYYY"
            placeholderTextColor="#999"
            value={formData.dateOfBirth}
            onChangeText={(text) => handleInputChange('dateOfBirth', text)}
          />
        </View>

        {/* Gender */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Gender*</Text>
          <View className="border border-gray-300 rounded-lg bg-white">
            <Picker
              selectedValue={formData.gender}
              style={{ height: 50, width: '100%' }}
              onValueChange={(value) => handleInputChange('gender', value)}
            >
              <Picker.Item label="Select" value="" color="#999" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
              <Picker.Item label="Other" value="other" />
            </Picker>
          </View>
        </View>

        {/* Nationality */}
        <View className="mb-5">
          <Text className="text-sm text-gray-600 mb-2 font-medium">Nationality*</Text>
          <View className="border border-gray-300 rounded-lg bg-white">
            <Picker
              selectedValue={formData.nationality}
              style={{ height: 50, width: '100%' }}
              onValueChange={(value) => handleInputChange('nationality', value)}
            >
              <Picker.Item label="Select" value="" color="#999" />
              <Picker.Item label="Indian" value="indian" />
              <Picker.Item label="American" value="american" />
              <Picker.Item label="British" value="british" />
              <Picker.Item label="Canadian" value="canadian" />
              <Picker.Item label="Other" value="other" />
            </Picker>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity onPress={handleSaveAndContinue} className="mt-8 mb-10">
          <LinearGradient
            colors={['#007AFF', '#5AC8FA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="p-4 rounded-xl items-center justify-center"
          >
            <Text className="text-white text-base font-semibold">Save & Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Student Additional Details Form Modal (Step 2) */}
      <Modal
        visible={showModal}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <SafeAreaView className="flex-1 bg-gray-100">
          <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
          
          {/* Header */}
 {/* HEADER */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        {/* Row 1: Menu + Dashboard + Bell + Profile */}
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }} // replace with actual profile URL
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        {/* Row 2: Back + Export/Download/Plus */}
        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
              <Feather name="upload" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Export</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
            </TouchableOpacity>
          <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="plus" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
          {/* Step Indicator */}
          <View className="bg-white px-5 py-4">
            <Text className="text-sm text-gray-600 mb-3">Add Student Details</Text>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
                  <Text className="text-white text-sm font-semibold">1</Text>
                </View>
                <View className="flex-1 h-0.5 bg-blue-500 mx-2" />
              </View>
              
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 border-2 border-gray-300 rounded items-center justify-center">
                  <Text className="text-gray--300 text-sm font-semibold">2</Text>
                </View>
                <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
              </View>
              
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
                  <Text className="text-gray-400 text-sm font-semibold">3</Text>
                </View>
                <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
              </View>
              
              <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
                <Text className="text-gray-400 text-sm font-semibold">4</Text>
              </View>
            </View>
          </View>

          {/* Form Content */}
          <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
            
            {/* Mother Tongue */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Mother Tongue*</Text>
              <View className="border border-gray-300 rounded-lg bg-white">
                <Picker
                  selectedValue={secondFormData.motherTongue}
                  style={{ height: 50, width: '100%' }}
                  onValueChange={(value) => handleSecondFormChange('motherTongue', value)}
                >
                  <Picker.Item label="Select" value="" color="#999" />
                  <Picker.Item label="Hindi" value="hindi" />
                  <Picker.Item label="English" value="english" />
                  <Picker.Item label="Bengali" value="bengali" />
                  <Picker.Item label="Tamil" value="tamil" />
                  <Picker.Item label="Telugu" value="telugu" />
                  <Picker.Item label="Marathi" value="marathi" />
                  <Picker.Item label="Gujarati" value="gujarati" />
                  <Picker.Item label="Urdu" value="urdu" />
                  <Picker.Item label="Punjabi" value="punjabi" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>
            </View>

            {/* Religion */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Religion*</Text>
              <View className="border border-gray-300 rounded-lg bg-white">
                <Picker
                  selectedValue={secondFormData.religion}
                  style={{ height: 50, width: '100%' }}
                  onValueChange={(value) => handleSecondFormChange('religion', value)}
                >
                  <Picker.Item label="Select" value="" color="#999" />
                  <Picker.Item label="Hindu" value="hindu" />
                  <Picker.Item label="Muslim" value="muslim" />
                  <Picker.Item label="Christian" value="christian" />
                  <Picker.Item label="Sikh" value="sikh" />
                  <Picker.Item label="Buddhist" value="buddhist" />
                  <Picker.Item label="Jain" value="jain" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>
            </View>

            {/* Caste */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Caste*</Text>
              <View className="border border-gray-300 rounded-lg bg-white">
                <Picker
                  selectedValue={secondFormData.caste}
                  style={{ height: 50, width: '100%' }}
                  onValueChange={(value) => handleSecondFormChange('caste', value)}
                >
                  <Picker.Item label="Select" value="" color="#999" />
                  <Picker.Item label="General" value="general" />
                  <Picker.Item label="OBC" value="obc" />
                  <Picker.Item label="SC" value="sc" />
                  <Picker.Item label="ST" value="st" />
                  <Picker.Item label="Other" value="other" />
                </Picker>
              </View>
            </View>

            {/* Blood Group */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Blood Group*</Text>
              <View className="border border-gray-300 rounded-lg bg-white">
                <Picker
                  selectedValue={secondFormData.bloodGroup}
                  style={{ height: 50, width: '100%' }}
                  onValueChange={(value) => handleSecondFormChange('bloodGroup', value)}
                >
                  <Picker.Item label="Select" value="" color="#999" />
                  <Picker.Item label="A+" value="a_positive" />
                  <Picker.Item label="A-" value="a_negative" />
                  <Picker.Item label="B+" value="b_positive" />
                  <Picker.Item label="B-" value="b_negative" />
                  <Picker.Item label="AB+" value="ab_positive" />
                  <Picker.Item label="AB-" value="ab_negative" />
                  <Picker.Item label="O+" value="o_positive" />
                  <Picker.Item label="O-" value="o_negative" />
                </Picker>
              </View>
            </View>

            {/* Aadhar Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Aadhar Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.aadharNumber}
                onChangeText={(text) => handleSecondFormChange('aadharNumber', text)}
                keyboardType="numeric"
                maxLength={12}
              />
            </View>

            {/* Contact Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Contact Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.contactNumber}
                onChangeText={(text) => handleSecondFormChange('contactNumber', text)}
                keyboardType="phone-pad"
              />
            </View>

            {/* Email */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Email*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.email}
                onChangeText={(text) => handleSecondFormChange('email', text)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Total Fees */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Total Fees*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.totalFees}
                onChangeText={(text) => handleSecondFormChange('totalFees', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Session */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Session*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.session}
                onChangeText={(text) => handleSecondFormChange('session', text)}
              />
            </View>

            {/* Address */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Address*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800 h-20"
                placeholder="Type here"
                placeholderTextColor="#999"
                value={secondFormData.address}
                onChangeText={(text) => handleSecondFormChange('address', text)}
                multiline={true}
                textAlignVertical="top"
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity onPress={handleSecondFormSave} className="mt-8 mb-10">
              <LinearGradient
                colors={['#007AFF', '#5AC8FA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-4 rounded-xl items-center justify-center"
              >
                <Text className="text-white text-base font-semibold">Save & Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Parent Details Form Modal (Step 3) */}
      <Modal
        visible={showParentModal}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <SafeAreaView className="flex-1 bg-gray-100">
          <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
          
         {/* HEADER */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        {/* Row 1: Menu + Dashboard + Bell + Profile */}
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }} // replace with actual profile URL
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        {/* Row 2: Back + Export/Download/Plus */}
        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
              <Feather name="upload" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Export</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
            </TouchableOpacity>
          <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="plus" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
          {/* Step Indicator */}
          <View className="bg-white px-5 py-4">
            <Text className="text-sm text-gray-600 mb-3">Add Student Details</Text>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
                  <Text className="text-white text-sm font-semibold">1</Text>
                </View>
                <View className="flex-1 h-0.5 bg-blue-500 mx-2" />
              </View>
              
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
                  <Text className="text-gray-400 text-sm font-semibold">2</Text>
                </View>
                <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
              </View>
              
              <View className="flex-row items-center flex-1">
                <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
                  <Text className="text-gray-400 text-sm font-semibold">3</Text>
                </View>
                <View className="flex-1 h-0.5 bg-gray-300 mx-2" />
              </View>
              
              <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
                <Text className="text-gray-400 text-sm font-semibold">4</Text>
              </View>
            </View>
          </View>

          {/* Form Content */}
        <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
  {/* Father's Name */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Father's Name*</Text>
    <View className="border border-gray-300 rounded-lg bg-white">
      <Picker
        selectedValue={secondFormData.fatherName}
        style={{ height: 50, width: '100%' }}
        onValueChange={(value) => handleSecondFormChange('fatherName', value)}
      >
        <Picker.Item label="Select" value="" color="#999" />
        {/* Add father name options */}
      </Picker>
    </View>
  </View>

  {/* Father Contact Number */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Father Contact Number*</Text>
    <View className="border border-gray-300 rounded-lg bg-white">
      <Picker
        selectedValue={secondFormData.fatherContact}
        style={{ height: 50, width: '100%' }}
        onValueChange={(value) => handleSecondFormChange('fatherContact', value)}
      >
        <Picker.Item label="Select" value="" color="#999" />
        {/* Add contact options */}
      </Picker>
    </View>
  </View>

  {/* Father Aadhar Number */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Father Aadhar Number*</Text>
    <View className="border border-gray-300 rounded-lg bg-white">
      <Picker
        selectedValue={secondFormData.fatherAadhar}
        style={{ height: 50, width: '100%' }}
        onValueChange={(value) => handleSecondFormChange('fatherAadhar', value)}
      >
        <Picker.Item label="Select" value="" color="#999" />
        {/* Add Aadhar options */}
      </Picker>
    </View>
  </View>

  {/* Father Occupation */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Father Occupation*</Text>
    <View className="border border-gray-300 rounded-lg bg-white">
      <Picker
        selectedValue={thirdFormData.fatherOccupation}
        style={{ height: 50, width: '100%' }}
        onValueChange={(value) => handleSecondFormChange('fatherOccupation', value)}
      >
        <Picker.Item label="Select" value="" color="#999" />
        {/* Add occupation options */}
      </Picker>
    </View>
  </View>

  {/* Mother Name */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Mother Name*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
      placeholder="Type here"
      placeholderTextColor="#999"
      value={thirdFormData.motherName}
      onChangeText={(text) => handleSecondFormChange('motherName', text)}
    />
  </View>

  {/* Mother Contact Number */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Mother Contact Number*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
      placeholder="Type here"
      placeholderTextColor="#999"
      keyboardType="phone-pad"
      value={thirdFormData.motherContact}
      onChangeText={(text) => handleSecondFormChange('motherContact', text)}
    />
  </View>

  {/* Mother Aadhar Number */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Mother Aadhar Number*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
      placeholder="Type here"
      placeholderTextColor="#999"
      keyboardType="numeric"
      maxLength={12}
      value={thirdFormData.motherAadhar}
      onChangeText={(text) => handleSecondFormChange('motherAadhar', text)}
    />
  </View>

  {/* Mother Occupation */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Mother Occupation*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
      placeholder="Type here"
      placeholderTextColor="#999"
      value={thirdFormData.motherOccupation}
      onChangeText={(text) => handleSecondFormChange('motherOccupation', text)}
    />
  </View>

  {/* Annual Income */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Annual Income*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
      placeholder="Type here"
      placeholderTextColor="#999"
      keyboardType="numeric"
      value={thirdFormData.annualIncome}
      onChangeText={(text) => handleSecondFormChange('annualIncome', text)}
    />
  </View>

  {/* Parent Address */}
  <View className="mb-5">
    <Text className="text-sm text-gray-600 mb-2 font-medium">Parent Address*</Text>
    <TextInput
      className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800 h-20"
      placeholder="Type here"
      placeholderTextColor="#999"
      multiline
      textAlignVertical="top"
      value={thirdFormData.parentAddress}
      onChangeText={(text) => handleSecondFormChange('parentAddress', text)}
    />
  </View>

  {/* Save Button */}
  <TouchableOpacity onPress={handleThirdFormSave} className="mt-8 mb-10">
    <LinearGradient
      colors={['#007AFF', '#5AC8FA']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="p-4 rounded-xl items-center justify-center"
    >
      <Text className="text-white text-base font-semibold">Save</Text>
    </LinearGradient>
  </TouchableOpacity>
</ScrollView>
        </SafeAreaView>
      </Modal>
  
{/* step4 */}
  
        

<Modal
  visible={showStep4Modal}
  animationType="slide"
  presentationStyle="fullScreen"
>
  <SafeAreaView className="flex-1 bg-gray-100">
    <StatusBar barStyle="light-content" backgroundColor="#007AFF" />

    {/* HEADER */}
      <View style={{ backgroundColor: '#007BFF' }} className="pb-3">
        {/* Row 1: Menu + Dashboard + Bell + Profile */}
        <View className="flex-row justify-between items-center px-4 pt-3">
          <View className="flex-row items-center">
            <Feather name="menu" size={20} color="white" />
            <Text className="text-white text-lg font-medium ml-2">Dashboard</Text>
          </View>
          <View className="flex-row items-center">
            <MaterialIcons name="notifications-none" size={22} color="white" />
            <Image
              source={{ uri: "https://res.cloudinary.com/durgk4dv2/image/upload/v1738405512/8cd82158601000a2cfc43895ba55e9b3_eqwymo.jpg" }} // replace with actual profile URL
              className="w-7 h-7 rounded-full ml-3"
            />
          </View>
        </View>

        {/* Row 2: Back + Export/Download/Plus */}
        <View className="flex-row justify-between items-center px-4 mt-3">
          <TouchableOpacity>
            <Feather name="chevron-left" size={24} color="white" />
          </TouchableOpacity>
          <View className="flex-row items-center">
            <TouchableOpacity className="flex-row items-center border border-white px-3 py-2 rounded mr-2">
              <Feather name="upload" size={16} color="white" />
              <Text className="text-white text-sm font-medium ml-1">Export</Text>
            </TouchableOpacity>
            <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="download" size={16} color="white" />
            </TouchableOpacity>
           <TouchableOpacity className="border border-white p-2 rounded mr-2">
              <Feather name="plus" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    {/* Step Indicator */}
    <View className="bg-white px-5 py-4">
      <Text className="text-sm text-gray-600 mb-3">Add Student Details</Text>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
            <Text className="text-white text-sm font-semibold">1</Text>
          </View>
          <View className="flex-1 h-0.5 bg-blue-500 mx-2" />
        </View>

        <View className="flex-row items-center flex-1">
          <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
            <Text className="text-white text-sm font-semibold">2</Text>
          </View>
          <View className="flex-1 h-0.5 bg-blue-500 mx-2" />
        </View>

        <View className="flex-row items-center flex-1">
          <View className="w-8 h-8 bg-blue-500 rounded items-center justify-center">
            <Text className="text-white text-sm font-semibold">3</Text>
          </View>
          <View className="flex-1 h-0.5 bg-blue-500 mx-2" />
        </View>

        <View className="w-8 h-8 border-2 border-gray-300 bg-white rounded items-center justify-center">
          <Text className="text-gray-400 text-sm font-semibold">4</Text>
        </View>
      </View>
    </View>

    {/* Form Content */}
    <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
      {/* Example Text Inputs for Step 4 */}
      <View className="mb-5">
        <Text className="text-sm text-gray-600 mb-2 font-medium">Guardian Name*</Text>
        <TextInput
          className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
          placeholder="Type here"
          placeholderTextColor="#999"
          value={forthFormData.guardianName}
          onChangeText={(text) => handleFourthFormChange('guardianName', text)}
        />
      </View>

      <View className="mb-5">
        <Text className="text-sm text-gray-600 mb-2 font-medium">Guardian Contact*</Text>
        <TextInput
          className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
          placeholder="Type here"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          value={forthFormData.guardianContact}
          onChangeText={(text) => handleFourthFormChange('guardianContact', text)}
        />
      </View>

      <View className="mb-5">
        <Text className="text-sm text-gray-600 mb-2 font-medium">Guardian Address*</Text>
        <TextInput
          className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800 h-20"
          placeholder="Type here"
          placeholderTextColor="#999"
          multiline
          textAlignVertical="top"
          value={forthFormData.guardianAddress}
          onChangeText={(text) => handleFourthFormChange('guardianAddress', text)}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity onPress={handleFourthFormSave} className="mt-8 mb-10">
        <LinearGradient
          colors={['#007AFF', '#5AC8FA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="p-4 rounded-xl items-center justify-center"
        >
          <Text className="text-white text-base font-semibold">Save</Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  </SafeAreaView>
</Modal>
      <Modal visible={showAdditionalDetails1Modal} animationType="slide" presentationStyle="fullScreen">
        <SafeAreaView className="flex-1 bg-gray-100">
          <ModalHeader 
            title="Additional Details" 
            onBack={() => setShowAdditionalDetails1Modal(false)} 
          />
          
          <StepIndicator currentStep={5} />

          <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
            {/* UUSE Code */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">UUSE Code*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.uuseCode}
                onChangeText={(text) => handleAdditionalDetails1Change('uuseCode', text)}
              />
            </View>

            {/* Section */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Section*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.section}
                onChangeText={(text) => handleAdditionalDetails1Change('section', text)}
              />
            </View>

            {/* Permanent Education Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Permanent Education Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.permanentEducationNumber}
                onChangeText={(text) => handleAdditionalDetails1Change('permanentEducationNumber', text)}
              />
            </View>

            {/* BPL Beneficiary */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">BPL Beneficiary*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'bplBeneficiary')}
            </View>

            {/* Antyodaya Anna Yojana Beneficiary */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Antyodaya Anna Yojana Beneficiary*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'antyodayaBeneficiary')}
            </View>

            {/* EWS Disadvantaged Group */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">EWS Disadvantaged Group*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'ewsDisadvantagedGroup')}
            </View>

            {/* Student Name As Per Aadhar Card */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Student Name As Per Aadhar Card*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.studentNameAsPerAadhar}
                onChangeText={(text) => handleAdditionalDetails1Change('studentNameAsPerAadhar', text)}
              />
            </View>

            {/* Whether CWSN */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Whether CWSN*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'whetherCWSN')}
            </View>

            {/* Type of Impairments */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Type of Impairments*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.typeOfImpairments}
                onChangeText={(text) => handleAdditionalDetails1Change('typeOfImpairments', text)}
              />
            </View>

            {/* Phone Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Phone Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.phoneNumber}
                onChangeText={(text) => handleAdditionalDetails1Change('phoneNumber', text)}
                keyboardType="phone-pad"
              />
            </View>

            {/* Indian Nationality */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Indian Nationality*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'indianNationality')}
            </View>

            {/* Alternate Mobile Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Alternate Mobile Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails1.alternateMobileNumber}
                onChangeText={(text) => handleAdditionalDetails1Change('alternateMobileNumber', text)}
                keyboardType="phone-pad"
              />
            </View>

            {/* Out of School Child */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Out of School Child*</Text>
              {renderRadioButtons(additionalDetails1, handleAdditionalDetails1Change, 'outOfSchoolChild')}
            </View>

            {/* Save Button */}
            <TouchableOpacity onPress={handleAdditionalDetails1Save} className="mt-8 mb-10">
              <LinearGradient
                colors={['#007AFF', '#5AC8FA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-4 rounded-xl items-center justify-center"
              >
                <Text className="text-white text-base font-semibold">Save & Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Additional Details 2 Modal */}
      <Modal visible={showAdditionalDetails2Modal} animationType="slide" presentationStyle="fullScreen">
        <SafeAreaView className="flex-1 bg-gray-100">
          <ModalHeader 
            title="Additional Details" 
            onBack={() => setShowAdditionalDetails2Modal(false)} 
          />
          
          <StepIndicator currentStep={6} />

          <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
            {/* Child Maintenance */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Child Maintenance*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.childMaintenance}
                onChangeText={(text) => handleAdditionalDetails2Change('childMaintenance', text)}
              />
            </View>

            {/* Disability Percentage */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Disability Percentage*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.disabilityPercentage}
                onChangeText={(text) => handleAdditionalDetails2Change('disabilityPercentage', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Admitted/Emotional Under */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Admitted/Emotional Under*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.admittedUnder}
                onChangeText={(text) => handleAdditionalDetails2Change('admittedUnder', text)}
              />
            </View>

            {/* Admission Date */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Admission Date*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.admissionDate}
                onChangeText={(text) => handleAdditionalDetails2Change('admissionDate', text)}
                placeholder="DD/MM/YYYY"
              />
            </View>

            {/* BGI Number */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">BGI Number*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.bgmNumber}
                onChangeText={(text) => handleAdditionalDetails2Change('bgmNumber', text)}
              />
            </View>

            {/* Medium of Instruction */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Medium of Instruction*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.mediumOfInstruction}
                onChangeText={(text) => handleAdditionalDetails2Change('mediumOfInstruction', text)}
              />
            </View>

            {/* Previous Class Result */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Previous Class Result*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.previousClassResult}
                onChangeText={(text) => handleAdditionalDetails2Change('previousClassResult', text)}
              />
            </View>

            {/* Academic Stream */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Academic Stream*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.academicStream}
                onChangeText={(text) => handleAdditionalDetails2Change('academicStream', text)}
              />
            </View>

            {/* Medals Obtained in Percentage */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Medals Obtained in Percentage*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.medalsObtainedPercentage}
                onChangeText={(text) => handleAdditionalDetails2Change('medalsObtainedPercentage', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Previous Academic Year Schooling */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Previous Academic Year Schooling*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.previousAcademicYearSchooling}
                onChangeText={(text) => handleAdditionalDetails2Change('previousAcademicYearSchooling', text)}
              />
            </View>

            {/* Previous Attendance Days */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Previous Attendance Days*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.previousAttendanceDays}
                onChangeText={(text) => handleAdditionalDetails2Change('previousAttendanceDays', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Previous Class */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Previous Class*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.previousClass}
                onChangeText={(text) => handleAdditionalDetails2Change('previousClass', text)}
              />
            </View>

            {/* Facility Provided Student */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Facility Provided Student*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails2.facilityProvided}
                onChangeText={(text) => handleAdditionalDetails2Change('facilityProvided', text)}
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity onPress={handleAdditionalDetails2Save} className="mt-8 mb-10">
              <LinearGradient
                colors={['#007AFF', '#5AC8FA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-4 rounded-xl items-center justify-center"
              >
                <Text className="text-white text-base font-semibold">Save & Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Additional Details 3 Modal */}
      <Modal visible={showAdditionalDetails3Modal} animationType="slide" presentationStyle="fullScreen">
        <SafeAreaView className="flex-1 bg-gray-100">
          <ModalHeader 
            title="Additional Details" 
            onBack={() => setShowAdditionalDetails3Modal(false)} 
          />
          
          <StepIndicator currentStep={7} />

          <ScrollView className="flex-1 bg-white px-5 pt-5" showsVerticalScrollIndicator={false}>
            {/* Autism Spectrum Disorder */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Autism Spectrum Disorder*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'autismSpectrumDisorder')}
            </View>

            {/* Central Scholarship */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Central Scholarship*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'centralScholarship')}
            </View>

            {/* ADHD Screening */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">ADHD Screening*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'adhdScreening')}
            </View>

            {/* Code Name of Scholarship */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Code Name of Scholarship*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.scholarshipCodeName}
                onChangeText={(text) => handleAdditionalDetails3Change('scholarshipCodeName', text)}
              />
            </View>

            {/* Extracurricular Activity */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Extracurricular Activity*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'extracurricularActivity')}
            </View>

            {/* State Scholarship */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">State Scholarship*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'stateScholarship')}
            </View>

            {/* Other Scholarship */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Other Scholarship*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'otherScholarship')}
            </View>

            {/* Mentorship */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Mentorship*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'mentorship')}
            </View>

            {/* Scholarship Amount */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Scholarship Amount*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.scholarshipAmount}
                onChangeText={(text) => handleAdditionalDetails3Change('scholarshipAmount', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Facilities Provided to Student CWSN */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Facilities Provided to Student CWSN*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.facilitiesProvidedCWSN}
                onChangeText={(text) => handleAdditionalDetails3Change('facilitiesProvidedCWSN', text)}
              />
            </View>

            {/* Competitors Participation Olympics */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Competitors Participation Olympics*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'olympicsParticipation')}
            </View>

            {/* Learning Disability Screening */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Learning Disability Screening*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'learningDisabilityScreening')}
            </View>

            {/* Participation in NCC/HSB */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Participation in NCC/HSB*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'nccParticipation')}
            </View>

            {/* Learning Disability Type */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Learning Disability Type*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.learningDisabilityType}
                onChangeText={(text) => handleAdditionalDetails3Change('learningDisabilityType', text)}
              />
            </View>

            {/* Digital Device Capability */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Digital Device Capability*</Text>
              {renderRadioButtons(additionalDetails3, handleAdditionalDetails3Change, 'digitalDeviceCapability')}
            </View>

            {/* Height */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Height*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.height}
                onChangeText={(text) => handleAdditionalDetails3Change('height', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Weight */}
            <View className="mb-5">
              <Text className="text-sm text-gray-600 mb-2 font-medium">Weight*</Text>
              <TextInput
                className="p-3 border border-gray-300 rounded-lg text-base bg-white text-gray-800"
                value={additionalDetails3.weight}
                onChangeText={(text) => handleAdditionalDetails3Change('weight', text)}
                keyboardType="numeric"
              />
            </View>

            {/* Final Save Button */}
            <TouchableOpacity onPress={handleAdditionalDetails3Save} className="mt-8 mb-10">
              <LinearGradient
                colors={['#007AFF', '#5AC8FA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="p-4 rounded-xl items-center justify-center"
              >
                <Text className="text-white text-base font-semibold">Save & Finish</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}