import { TouchableOpacity, Text } from "react-native";

export default function NoteCard({ note, onPress }: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        padding: 16,
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        marginBottom: 10,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{note.title}</Text>
      <Text numberOfLines={2} style={{ marginTop: 6, color: "#555" }}>
        {note.content}
      </Text>
    </TouchableOpacity>
  );
}
