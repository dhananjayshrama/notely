import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNotes } from '@/notes-context';

export default function NoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getNote, addNote, updateNote, deleteNote } = useNotes();
  const isNew = id === 'new';
  const existing = isNew ? undefined : getNote(id);
  const [title, setTitle] = useState(existing?.title ?? '');
  const [body, setBody] = useState(existing?.body ?? '');

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  // Runs only when the screen opens, not after deleting
  useEffect(() => {
    if (!isNew && !existing) router.replace('/');
  }, []);

  function handleSave() {
    if (title.trim() || body.trim()) {
      if (isNew) addNote(title.trim(), body.trim());
      else updateNote(id, title.trim(), body.trim());
    }
    goBack();
  }

  function moveToBin() {
    deleteNote(id);
    goBack();
  }

  function handleDelete() {
    const message = 'You can restore this note later from About → Deleted Notes.';
    if (Platform.OS === 'web') {
      if (window.confirm(message)) moveToBin();
      return;
    }
    Alert.alert('Move to Bin?', message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Move to Bin', style: 'destructive', onPress: moveToBin },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.top}>
          <Pressable onPress={goBack}><Text style={styles.back}>‹  Back</Text></Pressable>
          <Pressable style={styles.save} onPress={handleSave}><Text style={styles.saveText}>Save</Text></Pressable>
        </View>
        <Text style={styles.label}>NOTE TITLE</Text>
        <TextInput style={styles.titleInput} value={title} onChangeText={setTitle} placeholder="Give your note a title..." placeholderTextColor="#A4A49A" />
        <View style={styles.divider}/>
        <Text style={styles.label}>YOUR THOUGHTS</Text>
        <TextInput style={styles.bodyInput} value={body} onChangeText={setBody} placeholder="Start writing..." placeholderTextColor="#A4A49A" multiline textAlignVertical="top" />
        {!isNew && <Pressable style={styles.delete} onPress={handleDelete}><Text style={styles.deleteText}>Move to Bin</Text></Pressable>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  container: { flex: 1, padding: 22 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 35 },
  back: { color: '#687A60', fontSize: 15 },
  save: { backgroundColor: '#30352E', paddingHorizontal: 22, paddingVertical: 10, borderRadius: 22 },
  saveText: { color: '#fff', fontWeight: '600' },
  label: { color: '#87917F', letterSpacing: 2, fontSize: 10, fontWeight: '700', marginBottom: 12 },
  titleInput: { fontFamily: 'Georgia', fontSize: 27, color: '#30352E', paddingVertical: 8 },
  divider: { height: 1, backgroundColor: '#E4E1D8', marginVertical: 22 },
  bodyInput: { flex: 1, fontSize: 16, lineHeight: 25, color: '#45483F', paddingTop: 4 },
  delete: { alignSelf: 'flex-start', paddingVertical: 12 },
  deleteText: { color: '#B15D54', fontWeight: '600' },
});