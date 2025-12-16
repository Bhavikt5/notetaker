import { useLocalSearchParams, router } from "expo-router";
import { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { useNotesStore } from "../../src/store/useNotesStore";

export default function NoteDetails() {
  const { id } = useLocalSearchParams() as { id: string };
  const { notes, updateNote, deleteNote } = useNotesStore();

  const existing = notes.find((n) => n.id === id);

  const [title, setTitle] = useState(existing?.title || "");
  const [content, setContent] = useState(existing?.content || "");

  const handleSave = () => {
    updateNote(id, title, content);
    router.back();
  };

  const handleDelete = () => {
    deleteNote(id);
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{
          borderBottomWidth: 1,
          marginBottom: 20,
          fontSize: 20,
        }}
      />

      <TextInput
        placeholder="Write something..."
        value={content}
        onChangeText={setContent}
        multiline
        style={{
          flex: 1,
          textAlignVertical: "top",
          fontSize: 16,
        }}
      />

      <Button title="Update" onPress={handleSave} />

      <View style={{ marginTop: 10 }}>
        <Button title="Delete" color="red" onPress={handleDelete} />
      </View>
    </View>
  );
}
