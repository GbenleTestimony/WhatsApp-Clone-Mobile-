import { ReactNode, useCallback, useState } from "react";
import { RefreshControl, ScrollView } from "react-native";

export default function ScrollContainer({ children }: { children: ReactNode }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // replace with your API call
      await new Promise((resolve) => setTimeout(resolve, 6000));
    } finally {
      setIsRefreshing(false);
    }
  }, []);
  return (
    <ScrollView
      // contentContainerStyle={{ padding: "0" }}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          colors={["#2563eb"]}
        />
      }
    >
      {children}
    </ScrollView>
  );
}
//scroll container should take in a id to know what specific things to getback from an api call
