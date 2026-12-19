import { StyleSheet, Text, View } from "react-native";
// import {motion} from ""
export default function Chats() {
  return (
    <>
      <View style={styles.container}>
        <Text>Chats here</Text>
        <svg
          width="200"
          height="196"
          viewBox="0 0 200 196"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="Demo App Logo 2">
            <rect
              id="whiteBig"
              x="0.5"
              y="0.5"
              width="199"
              height="195"
              rx="10"
              fill="white"
              stroke="black"
            />
            <rect
              id="black1"
              x="0.5"
              y="0.5"
              width="100"
              height="100"
              rx="10"
              fill="black"
              stroke="white"
            />
            <rect
              id="black2"
              x="99.5"
              y="95.5"
              width="100"
              height="100"
              rx="10"
              fill="black"
              stroke="white"
            />
            <rect
              id="white1"
              x="49.5"
              y="50.5"
              width="100"
              height="100"
              rx="10"
              fill="white"
              stroke="black"
            />
          </g>
        </svg>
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
