import { Text, TouchableOpacity, View } from "react-native";

export default function CustomHeader() {
  return (
    <View
      style={{
        height: 80,
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: "white",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: "#eee",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "600" }}>My Header</Text>

      <TouchableOpacity>
        <Text style={{ fontSize: 14 }}>Button</Text>
      </TouchableOpacity>
    </View>
  );
}
