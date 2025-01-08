
import {Text, View } from "react-native";
import { Link } from 'expo-router';


export default function Index() {
  return (
    <View>
      <Text className="text-red-900">Hello</Text>

      <Link href="/Login">Login</Link>
    </View>
  
  );
}
