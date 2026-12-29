import ScrollContainer from "@/components/scrollcontainer";
import { StyleSheet, Text, View } from "react-native";
export default function Calls() {
  return (
    <>
      <ScrollContainer>
        <View>
          <Text>Hello</Text>
        </View>
      </ScrollContainer>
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
