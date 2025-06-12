import { Stack } from "expo-router";
import { FontAwesome, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
export default function RootLayout() {
  return (
    
      Stack({
        
        initialRouteName: "index",
        screenOptions: {
          headerShown: false,
        },
      })
    )
}