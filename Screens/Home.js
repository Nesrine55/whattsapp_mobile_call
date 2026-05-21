import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text, View } from "react-native";
import ListAccount from "./Home/ListAccount";
import Groupe from "./Home/Groupe";
import MyAccount from "./Home/MyAccount";

const Tab = createBottomTabNavigator();

export default function Home() {
  return (
    <Tab.Navigator screenOptions={{
  headerShown: false,
  tabBarStyle: {
    backgroundColor: "#111",
    height: 65,
    borderTopWidth: 0,
  },
  tabBarActiveTintColor: "#25D366",
  tabBarInactiveTintColor: "gray",
}}>
      <Tab.Screen name="ListAccount" component={ListAccount}>
        
      </Tab.Screen>
      <Tab.Screen name="Groupe" component={Groupe}>
        
      </Tab.Screen>
      <Tab.Screen name="MyAccount" component={MyAccount}>
        
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
