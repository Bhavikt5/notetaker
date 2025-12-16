import { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { router } from "expo-router";
import { useNotesStore } from "../src/store/useNotesStore";

export default function NewNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const { addNote } = useNotesStore();

  const handleSave = () => {
    addNote(title, content);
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
        placeholder="Write your note..."
        value={content}
        onChangeText={setContent}
        multiline
        style={{
          flex: 1,
          textAlignVertical: "top",
          fontSize: 16,
        }}
      />

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
