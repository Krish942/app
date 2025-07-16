import { Drawer } from "expo-router/drawer";
import "../global.css";
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import * as Font from 'expo-font';
import { useEffect, useState } from 'react';
import SideBar from "./SideBar"; // agar custom sidebar hai
// import Exam from "./Exam";

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

     useEffect(() => {
       Font.loadAsync({
         'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
      'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
         // aur bhi weights chahiye toh yahan add karo
       }).then(() => setFontsLoaded(true));
     }, []);

     if (!fontsLoaded) return null; // 
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: '65%',
          backgroundColor: 'white',
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
        },
        overlayColor: 'rgba(128,128,128,0.3)',
      }}
      drawerContent={(props: DrawerContentComponentProps) => <SideBar {...props} />} // optional, for custom sidebar
    >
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
      {/* Baaki screens bhi add karo */}
    </Drawer>
  );
}