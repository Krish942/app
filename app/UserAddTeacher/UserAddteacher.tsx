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
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const AddTeacherDetails = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    profilePhoto: '',
    teacherId: '',
    name: '',
    dateOfBirth: '',
    gender: '',
    contactNumber: '',
    email: '',
    aadharNumber: '',
    address: '',
    subjectTaught: '',
    gradeLevel: '',
    department: '',
    highestDegree: '',
    instituteName: '',
    graduationYear: '',
    emergencyContact: '',
    relationship: '',
    salary: '',
    // Step 3 fields
    nationalCode: '',
    socialCategory: '',
    staffCodeOfState: '',
    highestProfessionalQualification: '',
    marksAsAadharNumber: '',
    mathematics: '',
    science: '',
    english: '',
    socialScience: '',
    languageAsTerSchedule: '',
    // Step 4 fields
    typeOfDisability: '',
    natureOfAppointment: '',
    dateOfJoiningInService: '',
    dateOfJoiningInSchool: '',
    typeOfTeacher: '',
    appointmentForLevel: '',
    appointmentForSubject: '',
    mainSubjectTaught1: '',
    mainSubjectTaught2: '',
    teacherDeputation: '',
    // Step 5 fields
    guestTeacherDeputation: '',
    teachingStatus: '',
    computerTrained: '',
    trainedUnderSsaRte: '',
    trainingReceived: '',
    trainingNeeds: '',
    dayNonTeachingAssignment: '',
    language1: '',
    language2: '',
    language3: '',
    trainedInAdolescent: '',
    trainingInCyberSafety: '',
    trainingIdentificationSupport: '',
    cwsnAndSldQualified: '',
    teachingDigitalDevice: '',
    yearOfQualifying: ''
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

  const YesNoField = ({ label, value, onChange }) => (
    <View className="mb-4">
      <Text className="text-gray-800 text-sm font-medium mb-3">{label}</Text>
      <View className="flex-row">
        <TouchableOpacity 
          onPress={() => onChange('yes')}
          className={`flex-row items-center mr-6 ${value === 'yes' ? 'opacity-100' : 'opacity-60'}`}
        >
          <View className={`w-4 h-4 rounded-full border-2 mr-2 ${value === 'yes' ? 'bg-blue-500 border-blue-500' : 'border-gray-400'}`}>
            {value === 'yes' && <View className="w-2 h-2 bg-white rounded-full m-0.5" />}
          </View>
          <Text className="text-gray-700">Yes</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => onChange('no')}
          className={`flex-row items-center ${value === 'no' ? 'opacity-100' : 'opacity-60'}`}
        >
          <View className={`w-4 h-4 rounded-full border-2 mr-2 ${value === 'no' ? 'bg-blue-500 border-blue-500' : 'border-gray-400'}`}>
            {value === 'no' && <View className="w-2 h-2 bg-white rounded-full m-0.5" />}
          </View>
          <Text className="text-gray-700">No</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleNextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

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

        {/* Stepper */}
        <View className="flex-row items-center justify-center mb-4" style={{ marginLeft: -180 }}>
          {['1', '2', '3'].map((step, index) => {
            const stepNumber = parseInt(step);
            let isActive = false;
            
            if (currentStep === 1 && stepNumber === 1) isActive = true;
            if (currentStep === 2 && stepNumber === 1) isActive = true;
            if (currentStep === 3 && stepNumber === 2) isActive = true;
            if (currentStep === 4 && stepNumber === 2) isActive = true;
            if (currentStep === 5 && stepNumber === 3) isActive = true; // Step 5 shows step 3 as active
            
            return (
              <View key={index} className="flex-row items-center">
                <View
                  className={`w-8 h-8 rounded items-center justify-center ${isActive ? 'bg-blue-500' : 'bg-white border border-gray-300'}`}
                >
                  <Text className={`font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>
                    {step}
                  </Text>
                </View>
                {index < 2 && <View className="w-10 h-[1px] bg-gray-400" />}
              </View>
            );
          })}
        </View>

        {/* Step 1 */}
        {currentStep === 1 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add Teacher Details</Text>

            <View className="mb-4">
              <Text className="text-base text-gray-800 mb-2 font-medium">Profile Photo*</Text>
              <View className="flex-row border border-gray-300 rounded bg-white overflow-hidden">
                <TouchableOpacity className="bg-gray-100 px-4 py-2 flex-row items-center">
                  <Text className="text-sm text-gray-700">Choose File</Text>
                </TouchableOpacity>
                <View className="flex-1 px-4 justify-center">
                  <Text className="text-sm text-gray-500">
                    {formData.profilePhoto ? formData.profilePhoto.name : 'No file chosen'}
                  </Text>
                </View>
              </View>
            </View>

            <FormField label="Teacher ID" placeholder="Type here" value={formData.teacherId} onChangeText={(v) => handleInputChange('teacherId', v)} required />
            <FormField label="Name" placeholder="Type here" value={formData.name} onChangeText={(v) => handleInputChange('name', v)} required />
            <FormField label="Date of Birth" placeholder="MM/DD/YYYY" value={formData.dateOfBirth} onChangeText={(v) => handleInputChange('dateOfBirth', v)} required />
            <FormField label="Gender" placeholder="Type here" value={formData.gender} onChangeText={(v) => handleInputChange('gender', v)} required />
            <FormField label="Contact Number" placeholder="Type here" value={formData.contactNumber} onChangeText={(v) => handleInputChange('contactNumber', v)} keyboardType="phone-pad" required />
            <FormField label="Email" placeholder="Type here" value={formData.email} onChangeText={(v) => handleInputChange('email', v)} keyboardType="email-address" required />
            <FormField label="Aadhar Number" placeholder="Type here" value={formData.aadharNumber} onChangeText={(v) => handleInputChange('aadharNumber', v)} required />
            <FormField label="Address" placeholder="Type here" value={formData.address} onChangeText={(v) => handleInputChange('address', v)} required />
            <PickerField label="Subject Taught" selectedValue={formData.subjectTaught} onValueChange={(v) => handleInputChange('subjectTaught', v)} items={[
              { label: 'Mathematics', value: 'math' },
              { label: 'Science', value: 'science' },
              { label: 'English', value: 'english' }
            ]} required />

            <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 mt-6 mb-8">
              <Text className="text-white text-center text-base font-semibold">Save & Continue</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Step 2 */}
        {currentStep === 2 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add More Details</Text>
            <FormField label="Grade Level Taught" placeholder="Type here" value={formData.gradeLevel} onChangeText={(v) => handleInputChange('gradeLevel', v)} required />
            <PickerField label="Department" selectedValue={formData.department} onValueChange={(v) => handleInputChange('department', v)} items={[
              { label: 'Science', value: 'science' },
              { label: 'Arts', value: 'arts' },
              { label: 'Commerce', value: 'commerce' }
            ]} required />
            <PickerField label="Highest Degree Earned" selectedValue={formData.highestDegree} onValueChange={(v) => handleInputChange('highestDegree', v)} items={[
              { label: 'Bachelors', value: 'bachelors' },
              { label: 'Masters', value: 'masters' },
              { label: 'PhD', value: 'phd' }
            ]} required />
            <PickerField label="Institute Name" selectedValue={formData.instituteName} onValueChange={(v) => handleInputChange('instituteName', v)} items={[
              { label: 'Delhi University', value: 'du' },
              { label: 'Mumbai University', value: 'mu' }
            ]} required />
            <PickerField label="Year of Graduation" selectedValue={formData.graduationYear} onValueChange={(v) => handleInputChange('graduationYear', v)} items={[
              { label: '2020', value: '2020' },
              { label: '2021', value: '2021' },
              { label: '2022', value: '2022' }
            ]} required />
            <FormField label="Emergency Contact Number" placeholder="Type here" value={formData.emergencyContact} onChangeText={(v) => handleInputChange('emergencyContact', v)} keyboardType="phone-pad" required />
            <FormField label="Relationship" placeholder="Type here" value={formData.relationship} onChangeText={(v) => handleInputChange('relationship', v)} required />
            <FormField label="Salary" placeholder="Type here" value={formData.salary} onChangeText={(v) => handleInputChange('salary', v)} required />

            <View className="flex-row justify-between mt-6 mb-8">
              <TouchableOpacity onPress={handlePrevStep} className="bg-gray-400 rounded py-3 px-6">
                <Text className="text-white font-semibold">Back</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 px-6">
                <Text className="text-white font-semibold">Save & Continue</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Step 3 */}
        {currentStep === 3 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add More Details</Text>
            
            <FormField 
              label="National Code" 
              placeholder="Type here" 
              value={formData.nationalCode} 
              onChangeText={(v) => handleInputChange('nationalCode', v)} 
            />
            
            <PickerField 
              label="Social Category" 
              selectedValue={formData.socialCategory} 
              onValueChange={(v) => handleInputChange('socialCategory', v)} 
              items={[
                { label: 'General', value: 'general' },
                { label: 'OBC', value: 'obc' },
                { label: 'SC', value: 'sc' },
                { label: 'ST', value: 'st' }
              ]} 
            />
            
            <FormField 
              label="Staff Code of State" 
              placeholder="Type here" 
              value={formData.staffCodeOfState} 
              onChangeText={(v) => handleInputChange('staffCodeOfState', v)} 
            />
            
            <FormField 
              label="Highest Professional Qualification" 
              placeholder="Type here" 
              value={formData.highestProfessionalQualification} 
              onChangeText={(v) => handleInputChange('highestProfessionalQualification', v)} 
            />
            
            <FormField 
              label="Marks as Aadhar Number" 
              placeholder="Type here" 
              value={formData.marksAsAadharNumber} 
              onChangeText={(v) => handleInputChange('marksAsAadharNumber', v)} 
            />
            
            <FormField 
              label="Mathematics" 
              placeholder="Type here" 
              value={formData.mathematics} 
              onChangeText={(v) => handleInputChange('mathematics', v)} 
            />
            
            <FormField 
              label="Science" 
              placeholder="Type here" 
              value={formData.science} 
              onChangeText={(v) => handleInputChange('science', v)} 
            />
            
            <FormField 
              label="English" 
              placeholder="Type here" 
              value={formData.english} 
              onChangeText={(v) => handleInputChange('english', v)} 
            />
            
            <FormField 
              label="Social Science" 
              placeholder="Type here" 
              value={formData.socialScience} 
              onChangeText={(v) => handleInputChange('socialScience', v)} 
            />
            
            <FormField 
              label="Language As Ter Schedule" 
              placeholder="Type here" 
              value={formData.languageAsTerSchedule} 
              onChangeText={(v) => handleInputChange('languageAsTerSchedule', v)} 
            />

            <View className="flex-row justify-between mt-6 mb-8">
              <TouchableOpacity onPress={handlePrevStep} className="bg-gray-400 rounded py-3 px-6">
                <Text className="text-white font-semibold">Back</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 px-6">
                <Text className="text-white font-semibold">Save & Continue</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Step 4 */}
        {currentStep === 4 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add More Details</Text>
            
            <FormField 
              label="Type of Disability" 
              placeholder="Type here" 
              value={formData.typeOfDisability} 
              onChangeText={(v) => handleInputChange('typeOfDisability', v)} 
            />
            
            <FormField 
              label="Nature of Appointment" 
              placeholder="Type here" 
              value={formData.natureOfAppointment} 
              onChangeText={(v) => handleInputChange('natureOfAppointment', v)} 
            />
            
            <PickerField 
              label="Date of Joining in Service" 
              selectedValue={formData.dateOfJoiningInService} 
              onValueChange={(v) => handleInputChange('dateOfJoiningInService', v)} 
              items={[
                { label: 'MM/DD/YYY', value: 'mmddyyy' }
              ]} 
            />
            
            <PickerField 
              label="Date of Joining in School" 
              selectedValue={formData.dateOfJoiningInSchool} 
              onValueChange={(v) => handleInputChange('dateOfJoiningInSchool', v)} 
              items={[
                { label: 'MM/DD/YYY', value: 'mmddyyy' }
              ]} 
            />
            
            <FormField 
              label="Type of Teacher" 
              placeholder="Type here" 
              value={formData.typeOfTeacher} 
              onChangeText={(v) => handleInputChange('typeOfTeacher', v)} 
            />
            
            <FormField 
              label="Appointment for Level" 
              placeholder="Type here" 
              value={formData.appointmentForLevel} 
              onChangeText={(v) => handleInputChange('appointmentForLevel', v)} 
            />
            
            <FormField 
              label="Appointment for Subject" 
              placeholder="Type here" 
              value={formData.appointmentForSubject} 
              onChangeText={(v) => handleInputChange('appointmentForSubject', v)} 
            />
            
            <FormField 
              label="Main Subject Taught 1" 
              placeholder="Type here" 
              value={formData.mainSubjectTaught1} 
              onChangeText={(v) => handleInputChange('mainSubjectTaught1', v)} 
            />
            
            <FormField 
              label="Main Subject Taught 2" 
              placeholder="Type here" 
              value={formData.mainSubjectTaught2} 
              onChangeText={(v) => handleInputChange('mainSubjectTaught2', v)} 
            />
            
            <YesNoField 
              label="Teacher Deputation" 
              value={formData.teacherDeputation} 
              onChange={(value) => handleInputChange('teacherDeputation', value)} 
            />

            <View className="flex-row justify-between mt-6 mb-8">
              <TouchableOpacity onPress={handlePrevStep} className="bg-gray-400 rounded py-3 px-6">
                <Text className="text-white font-semibold">Back</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleNextStep} className="bg-blue-500 rounded py-3 px-6">
                <Text className="text-white font-semibold">Save & Continue</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Step 5 - Final Details Page */}
        {currentStep === 5 && (
          <>
            <Text className="text-lg font-semibold text-gray-900 mb-4">Add More Details</Text>
            
            <YesNoField 
              label="Guest Teacher Deputation" 
              value={formData.guestTeacherDeputation} 
              onChange={(value) => handleInputChange('guestTeacherDeputation', value)} 
            />

            <YesNoField 
              label="Teaching Status" 
              value={formData.teachingStatus} 
              onChange={(value) => handleInputChange('teachingStatus', value)} 
            />

            <YesNoField 
              label="Computer Trained" 
              value={formData.computerTrained} 
              onChange={(value) => handleInputChange('computerTrained', value)} 
            />

            <YesNoField 
              label="Trained Under SSA/RTE" 
              value={formData.trainedUnderSsaRte} 
              onChange={(value) => handleInputChange('trainedUnderSsaRte', value)} 
            />

            <YesNoField 
              label="Training Received" 
              value={formData.trainingReceived} 
              onChange={(value) => handleInputChange('trainingReceived', value)} 
            />

            <FormField 
              label="Training Needs" 
              placeholder="Type here" 
              value={formData.trainingNeeds} 
              onChangeText={(v) => handleInputChange('trainingNeeds', v)} 
            />

            <FormField 
              label="Day Non Teaching Assignment" 
              placeholder="Type here" 
              value={formData.dayNonTeachingAssignment} 
              onChangeText={(v) => handleInputChange('dayNonTeachingAssignment', v)} 
            />

            <FormField 
              label="Language 1" 
              placeholder="Type here" 
              value={formData.language1} 
              onChangeText={(v) => handleInputChange('language1', v)} 
            />

            <FormField 
              label="Language 2" 
              placeholder="Type here" 
              value={formData.language2} 
              onChangeText={(v) => handleInputChange('language2', v)} 
            />

            <FormField 
              label="Language 3" 
              placeholder="Type here" 
              value={formData.language3} 
              onChangeText={(v) => handleInputChange('language3', v)} 
            />

            <YesNoField 
              label="Trained in Adolescent Security" 
              value={formData.trainedInAdolescent} 
              onChange={(value) => handleInputChange('trainedInAdolescent', value)} 
            />

            <YesNoField 
              label="Training in Cyber Safety" 
              value={formData.trainingInCyberSafety} 
              onChange={(value) => handleInputChange('trainingInCyberSafety', value)} 
            />

            <YesNoField 
              label="Training Identification Support" 
              value={formData.trainingIdentificationSupport} 
              onChange={(value) => handleInputChange('trainingIdentificationSupport', value)} 
            />

            <YesNoField 
              label="CWSN and SLD Qualified" 
              value={formData.cwsnAndSldQualified} 
              onChange={(value) => handleInputChange('cwsnAndSldQualified', value)} 
            />

            <YesNoField 
              label="Teaching Digital Device" 
              value={formData.teachingDigitalDevice} 
              onChange={(value) => handleInputChange('teachingDigitalDevice', value)} 
            />

            <FormField 
              label="Year of Qualifying" 
              placeholder="Type here" 
              value={formData.yearOfQualifying} 
              onChangeText={(v) => handleInputChange('yearOfQualifying', v)} 
            />

            <TouchableOpacity onPress={handleSubmit} className="bg-blue-500 rounded py-3 mt-6 mb-8">
              <Text className="text-white text-center text-base font-semibold">Submit</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddTeacherDetails;