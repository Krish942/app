import React, { useEffect } from 'react';
import { View, Image, } from "react-native";
import { useRouter } from 'expo-router';


export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/Login");
    }, 2000);
  }, []);
  return (
    <View className="flex-1 justify-center items-center">
      <View className="flex-row items-center mb-6">
        <Image 
        source={require("../assets/images/Education_logo.png")}
        className="w-32 h-20" 
        />
      </View>
      {/* <Text className="text-2xl font-bold">Education</Text> */}
      {/* <Link href="/Login" className="">Login</Link> */}
    </View>
  
  );
}
