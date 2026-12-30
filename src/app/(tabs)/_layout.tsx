import { Tabs } from "expo-router";
import {
  ClipboardPen,
  House,
  Phone,
  Settings,
  UsersPlus,
} from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleStyle: { alignItems: "center", textAlign: "center" },
      }}
    >
      <Tabs.Screen
        name="chats"
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: "white",
          },
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontSize: 30,
            color: "black",
          },
          title: "Chats",
          tabBarIcon: ({ color, size, focused }) => (
            <House
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="updates"
        options={{
          title: "Updates",
          headerStyle: { backgroundColor: "black" },
          headerTitleAlign: "center",
          headerTitleStyle: { fontSize: 30, color: "white" },
          tabBarIcon: ({ color, size, focused }) => {
            <ClipboardPen
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />;
          },
        }}
      />
      <Tabs.Screen
        name="communities"
        options={{
          title: "Communities",
          tabBarIcon: ({ size, color, focused }) => {
            <UsersPlus
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />;
          },
        }}
      />
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarIcon: ({ color, size, focused }) => {
            <Phone size={size} color={color} strilw />;
          },
        }}
      />
      <Tabs.Screen
        name="[id]"
        options={{
          title: "You",
          tabBarIcon: ({ color, size, focused }) => {
            <Settings
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />;
          },
        }}
      />
    </Tabs>
  );
}
