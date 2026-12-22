import { StyleSheet, Text, View } from "react-native";
// import {motion} from ""
export default function Chats() {
  return (
    <>
      <View style={styles.container}>
        <Text>Chats here</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
