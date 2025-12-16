import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, TextInput, View } from "react-native";
import NoteCard from "../src/components/NoteCard";
import { useNotesStore } from "../src/store/useNotesStore";

export default function HomeScreen() {
  const { notes, loadNotes } = useNotesStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadNotes();
  }, []);

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        placeholder="Search notes..."
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 8,
          marginBottom: 10,
        }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => router.push(`/note/${item.id}`)}
          />
        )}
      />

      <Link
        href="/new"
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          backgroundColor: "black",
          padding: 20,
          borderRadius: 50,
        }}
      >
        <Ionicons name="add" size={24} color="white" />
      </Link>
    </View>
  );
}

