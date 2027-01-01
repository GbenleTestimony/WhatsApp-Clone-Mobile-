import { StyleSheet, Text, TextInput, View } from "react-native";
export default function LoginPage() {
  return (
    <>
      <View style={styles.pagecontainer}>
        <View>
          <Text style={styles.headerstyle}>Login</Text>
        </View>
        <View style={styles.loginmenu}>
          <TextInput style={styles.textinput} placeholder="name"></TextInput>
          <TextInput
            style={styles.textinput}
            placeholder="password"
          ></TextInput>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  pagecontainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loginmenu: {
    width: 350,
    height: 350,
    borderColor: "black",
    borderWidth: 3,
    backgroundColor: "white",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-around",
  },
  headerstyle: {
    fontSize: 32,
    margin: 10,
  },
  textinput: {
    borderWidth: 3,
    borderColor: "black",
  },
});
