import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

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
            height: 100,
          },
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontSize: 30,
            color: "black",
          },
          title: "Chats",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color as string}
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
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color as string}
            />;
          },
        }}
      />
      <Tabs.Screen name="communities" options={{ title: "Communities" }} />
      <Tabs.Screen name="calls" options={{ title: "Calls" }} />
      <Tabs.Screen name="[id]" options={{ title: "You" }} />
    </Tabs>
  );
}
