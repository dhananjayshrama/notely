import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNotes } from '@/notes-context';
import { confirmAction } from '@/confirm';

export default function NoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { loaded, getNote, getDeletedNote, addNote, updateNote, deleteNote, restoreNote, permanentlyDeleteNote } = useNotes();

  const isNew = id === 'new';
  const activeNote = isNew ? undefined : getNote(id);
  const deletedNote = isNew ? undefined : getDeletedNote(id);
  const existing = activeNote ?? deletedNote;
  const isDeleted = !activeNote && !!deletedNote; // this note is inside the bin

  const [title, setTitle] = useState(existing?.title ?? '');
  const [body, setBody] = useState(existing?.body ?? '');

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  // Runs only when the screen opens: if the note does not exist anywhere, go home
  useEffect(() => {
    if (loaded && !isNew && !existing) router.replace('/');
  }, [loaded]);

  function handleSave() {
    if (title.trim() || body.trim()) {
      if (isNew) addNote(title.trim(), body.trim());
      else updateNote(id, title.trim(), body.trim());
    }
    goBack();
  }

  function handleDelete() {
    confirmAction(
      'Move to Bin?',
      'You can restore this note later from the Bin.',
      'Move to Bin',
      () => {
        deleteNote(id);
        goBack();
      },
    );
  }

  function handleRestore() {
    restoreNote(id);
    goBack();
  }

  function handleDeleteForever() {
    confirmAction(
      'Delete permanently?',
      'This note cannot be recovered.',
      'Delete',
      () => {
        permanentlyDeleteNote(id);
        goBack();
      },
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.top}>
          <Pressable onPress={goBack}><Text style={styles.back}>‹  Back</Text></Pressable>
          {isDeleted ? (
            <Pressable style={styles.save} onPress={handleRestore}><Text style={styles.saveText}>Restore</Text></Pressable>
          ) : (
            <Pressable style={styles.save} onPress={handleSave}><Text style={styles.saveText}>Save</Text></Pressable>
          )}
        </View>

        {isDeleted && <Text style={styles.binNotice}>This note is in the Bin. Restore it to edit.</Text>}

        <Text style={styles.label}>NOTE TITLE</Text>
        <TextInput
          style={styles.titleInput}
          value={title}
          onChangeText={setTitle}
          editable={!isDeleted}
          placeholder="Give your note a title..."
          placeholderTextColor="#A4A49A"
        />
        <View style={styles.divider} />
        <Text style={styles.label}>YOUR THOUGHTS</Text>
        <TextInput
          style={styles.bodyInput}
          value={body}
          onChangeText={setBody}
          editable={!isDeleted}
          placeholder="Start writing..."
          placeholderTextColor="#A4A49A"
          multiline
          textAlignVertical="top"
        />

        {isDeleted && (
          <Pressable style={styles.delete} onPress={handleDeleteForever}>
            <Text style={styles.deleteText}>Delete forever</Text>
          </Pressable>
        )}
        {!isNew && !isDeleted && (
          <Pressable style={styles.delete} onPress={handleDelete}>
            <Text style={styles.deleteText}>Move to Bin</Text>
          </Pressable>
        )}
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
  binNotice: { color: '#A45C50', fontSize: 13, marginBottom: 18 },
  label: { color: '#87917F', letterSpacing: 2, fontSize: 10, fontWeight: '700', marginBottom: 12 },
  titleInput: { fontFamily: 'Georgia', fontSize: 27, color: '#30352E', paddingVertical: 8 },
  divider: { height: 1, backgroundColor: '#E4E1D8', marginVertical: 22 },
  bodyInput: { flex: 1, fontSize: 16, lineHeight: 25, color: '#45483F', paddingTop: 4 },
  delete: { alignSelf: 'flex-start', paddingVertical: 12 },
  deleteText: { color: '#B15D54', fontWeight: '600' },
});