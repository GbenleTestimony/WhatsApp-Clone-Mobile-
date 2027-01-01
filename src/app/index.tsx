import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";
import LoginPage from "./(auth)/login";
import Chats from "./(tabs)/chats";
// import {Button} from "react",

export default function Index() {
  function routeAuth() {
    router.push("/login");
  }
  function routeHome() {
    router.replace("/chats");
  }
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    // <View style={styles.container}>
    //   {/* <Text>Index Page</Text> */}
    //   <Image source={require("@/assets/images/demo-app-logo.png")} />
    //   <Pressable style={styles.pressable} onPress={routeHome}>
    //     <Text style={styles.buttonText}>Continue</Text>
    //   </Pressable>
    //   {/* <Button title="Continue" style={styles.button} onPress={routeChats} /> */}
    // </View>
    isLoggedIn ? <Chats /> : <LoginPage />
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
// This page should be a load up animation that redirects based on user login in status
// If the user is signed in, proceed to login in user to tabs page, else, to a tab page that displays optins for signup and signin
