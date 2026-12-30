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
        headerTitleStyle: {
          alignItems: "center",
          textAlign: "center",
          fontSize: 30,
          color: "white",
        },
      }}
    >
      <Tabs.Screen
        name="chats"
        options={{
          // headerShown: true,
          headerStyle: {
            backgroundColor: "black",
          },
          headerTitleAlign: "center",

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
          title: "Notes",
          headerStyle: { backgroundColor: "black" },
          headerTitleAlign: "center",

          tabBarIcon: ({ color, size, focused }) => (
            <ClipboardPen
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="communities"
        options={{
          title: "Friends",
          tabBarIcon: ({ size, color, focused }) => (
            <UsersPlus
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarIcon: ({ color, size, focused }) => (
            <Phone
              size={size}
              color={color}
              strokeWidth={focused ? 2.5 : 1.75}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="[id]"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Settings
              color={color}
              size={size}
              strokeWidth={focused ? 2.5 : 1.75}
            />
          ),
        }}
      />
    </Tabs>
  );
}
