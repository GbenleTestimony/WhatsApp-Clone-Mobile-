import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
// import {Button} from "react",
export default function Index() {
  // function routeChats() {
  //   router.push("/calls");
  // }
  function routeHome() {
    router.replace("/chats");
  }
  return (
    <View style={styles.container}>
      {/* <Text>Index Page</Text> */}
      <Image source={require("@/assets/images/demo-app-logo.png")} />
      <Pressable style={styles.pressable} onPress={routeHome}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
      {/* <Button title="Continue" style={styles.button} onPress={routeChats} /> */}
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
    width: 150,
    height: 40,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
    borderRadius: 10,
    position: "fixed",
  },
  // button: {
  //   border,
  // },
  buttonText: {
    color: "white",
  },
});
