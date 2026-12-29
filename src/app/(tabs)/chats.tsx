import GSwitch from "@/components/genericswitch";
import ScrollContainer from "@/components/scrollcontainer";
import { StyleSheet, Text, View } from "react-native";
// import { GlobalContext } from "@/contexts/context";
import GlobalProvider from "@/contexts/context";
import { useGlobalContext } from "@/customhooks/gcontexthook";

export default function Chats() {
  type data = {
    id: string;
    title: string;
  };
  const Data: data[] = [
    { id: "1", title: "one" },
    { id: "2", title: "two" },
    { id: "3", title: "three" },
    { id: "4", title: "four" },
    { id: "5", title: "five" },
  ];
  const { theme, toggleTheme } = useGlobalContext();
  return (
    <>
      <GlobalProvider>
        <View style={styles.container}>
          <ScrollContainer>
            <Text>hello</Text>
            {Data.map((data) => (
              <Text key={data.id}>{data.title}</Text>
            ))}
          </ScrollContainer>
          <GSwitch onToggle={toggleTheme} value={theme} tag={"App Theme"} />
        </View>
      </GlobalProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "green",
  },
  listview: {
    backgroundColor: "red",
    width: "100%",
    height: 50,
    // margin: 10,
    borderBlockColor: "black",
  },
});
//pass ids to the scrollcontainer to keep refresh efficient
// GSwitch should also take props to toggle stuff
