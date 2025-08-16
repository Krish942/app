import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Image } from 'react-native';
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const subjects = [
    { srNo: 1, subject: 'Hindi', date: '2025-03-10' },
    { srNo: 2, subject: 'English', date: '2025-03-11' },
    { srNo: 3, subject: 'Math', date: '2025-03-12' },
    { srNo: 4, subject: 'Science', date: '2025-03-13' },
    { srNo: 5, subject: 'Social Science', date: '2025-03-14' },
];

const subjects_report = [
    { srNo: 1, subject: 'Hindi', marks: 100 },
    { srNo: 2, subject: 'English', marks: 30 },
    { srNo: 3, subject: 'Math', marks: 40 },
    { srNo: 4, subject: 'Science', marks: 20 },
    { srNo: 5, subject: 'Social Science', marks: 40 },
];

const Teacher_ra_details = () => {
    const router = useRouter();
    const [modalVisible, setModalVisible] = useState(false);
    const [modalShow, setModalShow] = useState(false);
    
    return (
        <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
            {/* Header Section */}
            <View style={{ backgroundColor: '#3b82f6' }}>
                <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    marginLeft: 24, 
                    paddingVertical: 12, 
                    justifyContent: 'space-between' 
                }}>
                    <Pressable onPress={() => router.replace('/teacher/Teacher_admit_report_card')}>
                        <FontAwesome5 name="chevron-left" size={18} color="#fff"/>
                    </Pressable>
                </View>
            </View>

            {/* Title Section */}
            <View style={{ backgroundColor: '#f3f4f6', paddingVertical: 16 }}>
                <Text style={{ 
                    fontSize: 20, 
                    fontWeight: '600', 
                    textAlign: 'center', 
                    color: '#000' 
                }}>
                    Admit/Report Card Details
                </Text>
            </View>

            {/* Content Section */}
            <View style={{ paddingHorizontal: 16, paddingVertical: 24 }}>
                {/* Admit Card Row */}
                <View style={{
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: '#e5e7eb',
                    borderRadius: 8,
                    padding: 16,
                    marginBottom: 16
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                            <View style={{ 
                                backgroundColor: '#dbeafe', 
                                borderRadius: 4, 
                                padding: 8, 
                                marginRight: 12 
                            }}>
                                <FontAwesome name="id-card" size={16} color="#3B82F6" />
                            </View>
                            <Text style={{ color: '#1f2937', fontWeight: '500', flex: 1 }}>Admit Card</Text>
                        </View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ flexDirection: 'row', marginLeft: 16 }}>
                                <Pressable 
                                    style={{
                                        width: 32,
                                        height: 32,
                                        backgroundColor: '#10b981',
                                        borderRadius: 4,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginRight: 4
                                    }}
                                    onPress={() => setModalVisible(true)}
                                >
                                    <MaterialIcons name="visibility" size={16} color="white" />
                                </Pressable>
                                <Pressable style={{
                                    width: 32,
                                    height: 32,
                                    backgroundColor: '#3b82f6',
                                    borderRadius: 4,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: 4
                                }}>
                                    <FontAwesome name="edit" size={16} color="#fff" />
                                </Pressable>
                                <Pressable style={{
                                    width: 32,
                                    height: 32,
                                    backgroundColor: '#ef4444',
                                    borderRadius: 4,
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FontAwesome name="trash" size={16} color="#fff" />
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Report Card Row */}
                <View style={{
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: '#e5e7eb',
                    borderRadius: 8,
                    padding: 16
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                            <View style={{ 
                                backgroundColor: '#dcfce7', 
                                borderRadius: 4, 
                                padding: 8, 
                                marginRight: 12 
                            }}>
                                <FontAwesome name="file-text" size={16} color="#10B981" />
                            </View>
                            <Text style={{ color: '#1f2937', fontWeight: '500', flex: 1 }}>Report Card</Text>
                        </View>
                        
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ flexDirection: 'row', marginLeft: 16 }}>
                                <Pressable 
                                    style={{
                                        width: 32,
                                        height: 32,
                                        backgroundColor: '#10b981',
                                        borderRadius: 4,
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginRight: 4
                                    }}
                                    onPress={() => setModalShow(true)}
                                >
                                    <MaterialIcons name="visibility" size={16} color="white" />
                                </Pressable>
                                <Pressable style={{
                                    width: 32,
                                    height: 32,
                                    backgroundColor: '#3b82f6',
                                    borderRadius: 4,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: 4
                                }}>
                                    <FontAwesome name="edit" size={16} color="#fff" />
                                </Pressable>
                                <Pressable style={{
                                    width: 32,
                                    height: 32,
                                    backgroundColor: '#ef4444',
                                    borderRadius: 4,
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <FontAwesome name="trash" size={16} color="#fff" />
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </View>
            </View>

            {/* Modal Admit Card screen */}
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <Pressable
                    onPress={() => setModalVisible(false)}
                    style={{ 
                        flex: 1, 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0,0,0,0.3)' 
                    }}
                >
                    <View
                        style={{
                            backgroundColor: 'white',
                            borderRadius: 8,
                            width: '95%',
                            maxWidth: 430,
                            maxHeight: '98%'
                        }}
                        onStartShouldSetResponder={() => true}
                    >
                        {/* Header with Gradient */}
                        <LinearGradient
                            colors={['#10b981', '#3b82f6']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                padding: 16,
                                borderTopLeftRadius: 8,
                                borderTopRightRadius: 8
                            }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>   
                                <View style={{
                                    width: 48,
                                    height: 48,
                                    backgroundColor: 'white',
                                    borderRadius: 24,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: 12,
                                    borderWidth: 2,
                                    borderColor: '#10b981'
                                }}>
                                    <FontAwesome5 name="graduation-cap" size={20} color="#10b981" />
                                </View>
                                <View>
                                    <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
                                        Admit Card
                                    </Text>
                                    <Text style={{ color: 'white', fontSize: 14, opacity: 0.9 }}>
                                        SWS COMPUTER INSTITUTE
                                    </Text>
                                </View>
                            </View>
                            <Pressable 
                                onPress={() => setModalVisible(false)}
                                style={{
                                    width: 32,
                                    height: 32,
                                    backgroundColor: '#3b82f6',
                                    borderRadius: 16,
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <FontAwesome name="times" size={16} color="#fff" />
                            </Pressable>
                        </LinearGradient>

                        {/* Admit Card Content */}
                        <ScrollView style={{ padding: 16 }}>
                            {/* Student Information */}
                            <View style={{ marginBottom: 16 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Examination Roll Number:</Text>
                                    <Text style={{ color: '#1f2937' }}>111297592505</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>School Name:</Text>
                                    <Text style={{ color: '#1f2937' }}>SWS COMPUTER INSTITUTE</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Session:</Text>
                                    <Text style={{ color: '#1f2937' }}>2025-26</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Examination:</Text>
                                    <Text style={{ color: '#1f2937' }}>Half yearly</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Student Name:</Text>
                                    <Text style={{ color: '#1f2937' }}>Karan Kumar</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Class:</Text>
                                    <Text style={{ color: '#1f2937' }}>1</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Start Date:</Text>
                                    <Text style={{ color: '#1f2937' }}>2025-03-10</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>End Date:</Text>
                                    <Text style={{ color: '#1f2937' }}>2025-03-15</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Exam Starting Time:</Text>
                                    <Text style={{ color: '#1f2937' }}>15:01</Text>
                                </View>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text style={{ color: '#1f2937', fontWeight: 'bold' }}>Exam Ending Time:</Text>
                                    <Text style={{ color: '#1f2937' }}>17:01</Text>
                                </View>
                            </View>

                            {/* Subject and Date Table */}
                            <View style={{ marginBottom: 16 }}>
                                <LinearGradient
                                    colors={['#10b981', '#3b82f6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={{
                                        flexDirection: 'row',
                                        borderTopLeftRadius: 8,
                                        borderTopRightRadius: 8
                                    }}
                                >
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center'
                                    }}>Sr.No</Text>
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center',
                                        borderLeftWidth: 1,
                                        borderLeftColor: 'rgba(255,255,255,0.3)'
                                    }}>Subject Name</Text>
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center',
                                        borderLeftWidth: 1,
                                        borderLeftColor: 'rgba(255,255,255,0.3)'
                                    }}>Date</Text>
                                </LinearGradient>
                                
                                {subjects.map((subject, index) => (
                                    <View key={subject.srNo} 
                                          style={{
                                              flexDirection: 'row',
                                              backgroundColor: index % 2 === 0 ? '#dbeafe' : 'white'
                                          }}>
                                        <Text style={{
                                            flex: 1,
                                            padding: 12,
                                            textAlign: 'center',
                                            borderRightWidth: 1,
                                            borderRightColor: '#e5e7eb'
                                        }}>{subject.srNo}.</Text>
                                        <Text style={{
                                            flex: 1,
                                            padding: 12,
                                            textAlign: 'center',
                                            borderRightWidth: 1,
                                            borderRightColor: '#e5e7eb'
                                        }}>{subject.subject}</Text>
                                        <Text style={{
                                            flex: 1,
                                            padding: 12,
                                            textAlign: 'center'
                                        }}>{subject.date}</Text>
                                    </View>
                                ))}
                            </View>
                        </ScrollView>

                        {/* Bottom Background Graphic */}
                        <View style={{ 
                            backgroundColor: '#f9fafb', 
                            borderBottomLeftRadius: 8,
                            borderBottomRightRadius: 8,
                            overflow: 'hidden' 
                        }}>
                            {/* <Image
                                source={require('../../assets/images/Admit_card_bottom.png')}
                                style={{ width: '100%', right: -20, bottom: -13.5 }}
                                resizeMode="contain"
                                fadeDuration={0}
                            /> */}
                        </View>
                    </View>
                </Pressable>
            </Modal>

            {/* Modal Report card screen */}
            <Modal
                visible={modalShow}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setModalShow(false)}
            >
                <Pressable
                    onPress={() => setModalShow(false)}
                    style={{
                        flex: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0,0,0,0.3)'
                    }}
                >
                    <View
                        style={{
                            backgroundColor: 'white',
                            borderRadius: 8,
                            width: '95%',
                            maxWidth: 430,
                            maxHeight: '98%'
                        }}
                        onStartShouldSetResponder={() => true}
                    >
                        {/* Header with Glass Effect */}
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            padding: 16,
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 8,
                            backgroundColor: 'rgba(59, 130, 246, 0.9)'
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{
                                    width: 48,
                                    height: 48,
                                    backgroundColor: 'white',
                                    borderRadius: 24,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginRight: 12
                                }}>
                                    <FontAwesome5 name="graduation-cap" size={20} color="#3b82f6" />
                                </View>
                                <View>
                                    <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
                                        SWS COMPUTER INSTITUTE
                                    </Text>
                                    <Text style={{ color: 'white', fontSize: 14, opacity: 0.9 }}>
                                        Lorem ipsum is a dummy or placeholder
                                    </Text>
                                </View>
                            </View>
                            <Pressable 
                                onPress={() => setModalShow(false)}
                                style={{ marginLeft: 'auto' }}
                            >
                                <FontAwesome name="times" size={20} color="#fff" />
                            </Pressable>
                        </View>

                        {/* Report Card Content */}
                        <ScrollView style={{ padding: 16 }}>
                            {/* Title */}
                            <Text style={{ 
                                fontSize: 24, 
                                fontWeight: 'bold', 
                                textAlign: 'center', 
                                marginBottom: 8 
                            }}>REPORT CARD</Text>
                            <View style={{ height: 1, backgroundColor: '#d1d5db', marginBottom: 16 }}></View>

                            {/* Student Information */}
                            <View style={{ flexDirection: 'row', marginBottom: 16 }}>
                                <View style={{ flex: 1, paddingHorizontal: 40, marginLeft: -35 }}>
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Examination Roll Number:</Text>
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Examination:</Text>                  
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Session:</Text>                  
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Class:</Text>
                                </View>
                                
                                <View style={{ flex: 1, marginLeft: 24 }}>
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Student Name:</Text>                  
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Date of Birth:</Text>                  
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Status:</Text>                  
                                    <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 4 }}>Percentage:</Text>
                                </View>
                            </View>

                            {/* Subject and Marks Table */}
                            <View style={{ marginBottom: 16 }}>
                                <LinearGradient
                                    colors={['#3b82f6', '#10b981']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={{
                                        flexDirection: 'row',
                                        borderTopLeftRadius: 8,
                                        borderTopRightRadius: 8
                                    }}
                                >
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center'
                                    }}>Sr.No</Text>
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center',
                                        borderLeftWidth: 1,
                                        borderLeftColor: 'rgba(255,255,255,0.3)'
                                    }}>Subject Name</Text>
                                    <Text style={{
                                        flex: 1,
                                        padding: 8,
                                        color: 'white',
                                        fontWeight: '600',
                                        textAlign: 'center',
                                        borderLeftWidth: 1,
                                        borderLeftColor: 'rgba(255,255,255,0.3)'
                                    }}>Marks</Text>
                                </LinearGradient>
                                
                                {subjects_report.map((subject, index) => (
                                    <View key={subject.srNo} 
                                          style={{
                                              flexDirection: 'row',
                                              backgroundColor: index % 2 === 0 ? '#dbeafe' : '#dcfce7',
                                              borderBottomWidth: 1,
                                              borderBottomColor: '#e5e7eb'
                                          }}>
                                        <Text style={{
                                            flex: 1,
                                            padding: 8,
                                            textAlign: 'center',
                                            borderRightWidth: 1,
                                            borderRightColor: '#e5e7eb'
                                        }}>{subject.srNo}</Text>
                                        <Text style={{
                                            flex: 1,
                                            padding: 8,
                                            textAlign: 'center',
                                            borderRightWidth: 1,
                                            borderRightColor: '#e5e7eb'
                                        }}>{subject.subject}</Text>
                                        <Text style={{
                                            flex: 1,
                                            padding: 8,
                                            textAlign: 'center'
                                        }}>{subject.marks}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Feedback & Remarks */}
                            <View style={{ marginBottom: 16 }}>
                                <View style={{
                                    backgroundColor: '#dbeafe',
                                    padding: 8,
                                    borderWidth: 1,
                                    borderColor: '#3b82f6',
                                    borderRadius: 8,
                                    minHeight: 60
                                }}>
                                    <Text style={{ color: '#374151', fontWeight: '600', marginBottom: 8 }}>
                                        Feedback & Remarks
                                    </Text>
                                </View>
                            </View>

                            {/* Grade Scale */}
                            <View style={{ marginBottom: 16 }}>
                                <View style={{
                                    backgroundColor: '#dbeafe',
                                    padding: 12,
                                    borderRadius: 8,
                                    borderWidth: 1,
                                    borderColor: '#3b82f6'
                                }}>
                                    <Text style={{ color: '#374151', fontWeight: '600', marginBottom: 8 }}>
                                        Grade scale
                                    </Text>
                                    <View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>90-100 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Excellent</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>70-90 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Good</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>50-70 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Average</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>35-50 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Below Average</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>35 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Pass</Text>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                            <Text style={{ color: '#374151' }}>0-35 :</Text>
                                            <Text style={{ color: '#374151', fontWeight: '600' }}>Fail</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
};

export default Teacher_ra_details;