import { Tabs } from "expo-router";
export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="chats" options={{ headerShown: false }} />
      <Tabs.Screen name="updates" />
      <Tabs.Screen name="communities" />
      <Tabs.Screen name="calls" />
      <Tabs.Screen name="[id]" />
    </Tabs>
  );
}
