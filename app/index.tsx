import React, { useEffect } from 'react';
import { View, Image, } from "react-native";
import { useRouter } from 'expo-router';


export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/Student_welcome_Screen");
    }, 2000);
  }, []);
  return (
    <View className="flex-1 justify-center bg-white items-center">
        <Image 
        source={require("../assets/images/Education_logo.png")}
        className="w-70 h-20" 
        resizeMode="contain"
        fadeDuration={0}
        />
    </View>
  
  );
}
