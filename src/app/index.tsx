import { router } from "expo-router";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
// import {Button} from "react",
export default function Index() {
  function routeChats() {
    router.push("/(tabs)/calls");
  }
  function routeHome() {
    router.push("/(tabs)/chats");
  }
  return (
    <View style={styles.container}>
      <Text>Index Page</Text>
      <Pressable style={styles.pressable} onPress={routeHome}>
        <Text>TO Tabs</Text>
      </Pressable>
      <Button title="hello" onPress={routeChats} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressable: {
    display: "flex",
    width: 100,
    height: 35,
    backgroundColor: "pink",
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
});
