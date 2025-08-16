import { Drawer } from "expo-router/drawer";
import "../global.css";
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import * as Font from 'expo-font';
import { useEffect, useState } from 'react';
import SideBar from "./SideBar"; // Student sidebar
import Teacher_sidebar from "./teacher/Teacher_sidebar"; // Teacher sidebar
import Admin_sidebar from "./admin/Admin_sidebar"; // Admin sidebar
import { usePathname } from 'expo-router';

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    Font.loadAsync({
      'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
      'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    }).then(() => setFontsLoaded(true));
  }, []);

  // Function to determine which sidebar to show
  const getSidebarComponent = (props: DrawerContentComponentProps) => {
  if (pathname.includes('/teacher/')) {
    return <Teacher_sidebar {...props} />;
  }
  if (pathname.includes('/admin/')) {
    return <Admin_sidebar {...props} />;
  }
  return <SideBar {...props} />; // Default student
};

  if (!fontsLoaded) return null;

  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: '85%',
          backgroundColor: 'white',
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
        },
        overlayColor: 'rgba(128,128,128,0.0)',
      }}
      drawerContent={(props: DrawerContentComponentProps) => getSidebarComponent(props)}
    >
      {/* Student Screens */}
      <Drawer.Screen name="index" options={{ title: "Home" }} />
      <Drawer.Screen name="Login" options={{ title: "Login" }} />
      <Drawer.Screen name="Home_Screen" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="NotificationScreen" options={{ title: "Notifications" }} />
      <Drawer.Screen name="Exam" options={{ title: "Exam" }} />
      <Drawer.Screen name="Results" options={{ title: "Results" }} />
      <Drawer.Screen name="Rank" options={{ title: "Rank" }} />
      <Drawer.Screen name="Configuration" options={{ title: "Configuration" }} />
      <Drawer.Screen name="Feedback" options={{ title: "Feedback" }} />
      <Drawer.Screen name="Student" options={{ title: "Student" }} />
      <Drawer.Screen name="Attendance" options={{ title: "Attendance" }} />
      <Drawer.Screen name="ClassSchedule" options={{ title: "Class Schedule" }} />
      <Drawer.Screen name="Assignments" options={{ title: "Assignments" }} />
      <Drawer.Screen name="HomeWork" options={{ title: "Home Work" }} />
      <Drawer.Screen name="Chats" options={{ title: "Chats" }} />
      <Drawer.Screen name="Resources" options={{ title: "Resources" }} />
      <Drawer.Screen name="AdmitCard" options={{ title: "Admit Card" }} />
      <Drawer.Screen name="ReportCard" options={{ title: "Report Card" }} />
      <Drawer.Screen name="Course" options={{ title: "Course" }} />
      
      {/* Teacher Screens */}
      <Drawer.Screen name="teacher/TeacherDashboard" options={{ title: "Teacher Dashboard" }} />
      <Drawer.Screen name="teacher/TeacherClasses" options={{ title: "My Classes" }} />
      <Drawer.Screen name="Add_Student" options={{ title: "Add Student" }} />
      <Drawer.Screen name="Edit_student" options={{ title: "Edit Student" }} />
      <Drawer.Screen name="Settings" options={{ title: "Settings" }} />
      
      {/* Teacher-specific screens */}
      <Drawer.Screen name="teacher/StudentAttendance" options={{ title: "Student Attendance" }} />
      <Drawer.Screen name="teacher/S_A_details" options={{ title: "Student Attendance Details" }} />
      <Drawer.Screen name="teacher/StudentDetails" options={{ title: "Student Details" }} />
      <Drawer.Screen name="teacher/Teacher_attendance" options={{ title: "My Attendance" }} />
      <Drawer.Screen name="teacher/Teacher_classschedule" options={{ title: "Class Schedule" }} />
      <Drawer.Screen name="teacher/Attendance" options={{ title: "Attendance" }} />
      <Drawer.Screen name="teacher/Assignments" options={{ title: "Assignments" }} />
      <Drawer.Screen name="teacher/Teacher_homework" options={{ title: "Home Work" }} />
      <Drawer.Screen name="teacher/Teacher_chats" options={{ title: "Chats" }} />
      <Drawer.Screen name="teacher/Resources" options={{ title: "Resources" }} />
      <Drawer.Screen name="teacher/AdmitCard" options={{ title: "Admit Card/Report Card" }} />
      <Drawer.Screen name="teacher/Exam" options={{ title: "Exam" }} />
      <Drawer.Screen name="teacher/Course" options={{ title: "Course" }} />
      <Drawer.Screen name="teacher/NotificationScreen" options={{ title: "Notifications" }} />
      
      {/* Admin Screens */}
      <Drawer.Screen name="admin/AdminDashboard" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="admin/Admin_Fees" options={{ title: "Fees" }} />
      <Drawer.Screen name="admin/Admin_Communication" options={{ title: "Admin Forgot Password" }} />
      <Drawer.Screen name="admin/Admin_Teacherattendance" options={{ title: "Admin Reset Password" }} />
      <Drawer.Screen name="admin/Admin_StaffAttendance" options={{ title: "Admin Set New Password" }} />
      <Drawer.Screen name="admin/Admin_Liveclass" options={{ title: "Admin OTP" }} />
      <Drawer.Screen name="admin/Admin_Payments" options={{ title: "Admin OTP" }} />
      <Drawer.Screen name="admin/Admin_Hostel_management" options={{ title: "Admin Student" }} />
      <Drawer.Screen name="admin/Admin_Enquiry" options={{ title: "Admin Student" }} />
      <Drawer.Screen name="admin/Admin_Configuration" options={{ title: "Admin Student" }} />

{/* 
      <Drawer.Screen name="Student_welcome_Screen" options={{ title: "Student Welcome" }} />
      <Drawer.Screen name="teacher/TeacherSplash" options={{ title: "Teacher Splash" }} />
      <Drawer.Screen name="teacher/TeacherLogin" options={{ title: "Teacher Login" }} />
      <Drawer.Screen name="teacher/Teacher_forgotPassword" options={{ title: "Teacher Forgot Password" }} />
      <Drawer.Screen name="teacher/TeacherOTP" options={{ title: "Teacher OTP" }} />
      <Drawer.Screen name="teacher/TeacherResetPassword" options={{ title: "Teacher Reset Password" }} />
      <Drawer.Screen name="teacher/Teacher_Reset_SuccessScreen" options={{ title: "Teacher Reset Success" }} /> */}
    </Drawer>
  );
}