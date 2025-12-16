import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerTitleAlign: "center", headerTintColor: "#333333" }} />
      
    </GestureHandlerRootView>

    //  <GestureHandlerRootView style={{ flex: 1 }}>
    //   <Stack
    //     screenOptions={{
    //       header: () => <CustomHeader />,
    //       headerTitleAlign: "center",
    //     }}
    //   />
    // </GestureHandlerRootView>
  );
}
