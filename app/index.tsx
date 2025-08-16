
import {Text, View } from "react-native";
import { Link } from 'expo-router';
import HostelManagement from "./HostelManagement/HostelManagement";
import Enquiry from "./Enquiry/Enquiry";
import Configuration from "./Configuration/Configuration";
import AddClass from "./AddClass/AddClass";
export default function Index() {
  return (
    <View>
      <Text>

      {/* <HostelManagement/> */}
      {/* <Enquiry/> */}
      <Configuration/>
      {/* <AddClass/> */}
      {/* <Link href="/teacher/Teacher_addclass">Go to Teacher Add Class</Link> */}
      </Text>
    </View>
  
  );
}
