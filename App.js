import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
 
import Auth from "./Screens/Auth";
import Home from "./Screens/Home";
import Register from "./Screens/Register";
 import Chat from "./Screens/Home/Chat";
const Stack = createNativeStackNavigator();
 
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Auth" component={Auth}></Stack.Screen>
        <Stack.Screen name="Register" component={Register}></Stack.Screen>
        <Stack.Screen name="Home" component={Home}></Stack.Screen>
        <Stack.Screen
    name="Chat"
    component={Chat}
    options={{ headerShown: false }}
  />
      </Stack.Navigator>
    </NavigationContainer>
  );
}