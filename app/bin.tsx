import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { confirmAction } from '@/confirm';
import { useNotes } from '@/notes-context';
import type { Note } from '@/types';

export default function BinScreen() {
  const router = useRouter();
  const { deletedNotes, restoreNote, permanentlyDeleteNote, emptyBin } = useNotes();

  function confirmDelete(note: Note) {
    confirmAction(
      'Delete permanently?',
      'This note cannot be recovered.',
      'Delete',
      () => permanentlyDeleteNote(note.id),
    );
  }

  function confirmEmpty() {
    confirmAction(
      'Empty Bin?',
      'Permanently delete all notes in the Bin?',
      'Empty Bin',
      emptyBin,
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>RECENTLY REMOVED</Text>
        <Text style={styles.title}>Deleted Notes</Text>
        {deletedNotes.length > 0 && (
          <Pressable onPress={confirmEmpty}>
            <Text style={styles.emptyBin}>Empty Bin</Text>
          </Pressable>
        )}
      </View>
      <FlatList
        data={deletedNotes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable onPress={() => router.push(`/note/${item.id}`)}>
              <Text style={styles.noteTitle}>{item.title || 'Untitled'}</Text>
              <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
            </Pressable>
            <View style={styles.actions}>
              <Pressable onPress={() => restoreNote(item.id)}>
                <Text style={styles.restore}>Restore</Text>
              </Pressable>
              <Pressable onPress={() => confirmDelete(item)}>
                <Text style={styles.delete}>Delete forever</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.binIcon}>⌫</Text>
            <Text style={styles.emptyTitle}>Your Bin is empty</Text>
            <Text style={styles.body}>Deleted notes will appear here.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  header: { padding: 22, paddingTop: 18 },
  eyebrow: { color: '#7A896F', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
  title: { fontFamily: 'Georgia', fontSize: 34, color: '#252820', marginTop: 8 },
  emptyBin: { color: '#A45C50', marginTop: 12, fontWeight: '600' },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  card: { padding: 17, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.7)', borderWidth: 1, borderColor: '#fff', marginBottom: 12 },
  noteTitle: { color: '#30352E', fontSize: 16, fontWeight: '700' },
  body: { color: '#85877F', fontSize: 13, marginTop: 6 },
  actions: { flexDirection: 'row', gap: 22, marginTop: 16 },
  restore: { color: '#607653', fontWeight: '700' },
  delete: { color: '#B15D54', fontWeight: '600' },
  empty: { alignItems: 'center', padding: 35, marginTop: 50 },
  binIcon: { fontSize: 42, color: '#A4AD9B' },
  emptyTitle: { color: '#30352E', fontSize: 18, fontWeight: '700', marginTop: 12 },
});