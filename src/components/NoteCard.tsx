import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNotes } from '@/notes-context';
import type { Note } from '@/types';

export default function NoteCard({ note, compact = false }: { note: Note; compact?: boolean }) {
  const { deleteNote } = useNotes();
  const date = new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  return (
    <Link href={`/note/${note.id}`} asChild>
      <Pressable style={StyleSheet.flatten([styles.card, compact && styles.compact])}>
        <View style={styles.metaRow}>
          <Text style={styles.date}>{date}</Text>
          <Pressable
            accessibilityLabel="Move note to bin"
            hitSlop={10}
            onPress={() => deleteNote(note.id)}
            style={styles.deleteButton}
          >
            <Ionicons name="trash-outline" size={15} color="#9A4A3C" />
          </Pressable>
        </View>
        <Text style={styles.title} numberOfLines={3}>{note.title || 'Untitled'}</Text>
        <Text style={styles.body} numberOfLines={compact ? 3 : 4}>{note.body || 'No additional text'}</Text>
        <View style={styles.tag}><Text style={styles.tagText}>Note</Text></View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, padding: 14, minHeight: 172, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.95)', marginBottom: 12, shadowColor: '#7D806F', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  compact: { minHeight: 145 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 },
  date: { color: '#9A9B91', fontSize: 10 },
  deleteButton: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F6E4E0' },
  title: { color: '#30352E', fontSize: 15, lineHeight: 19, fontWeight: '700' },
  body: { color: '#85877F', fontSize: 11, lineHeight: 16, marginTop: 7, flex: 1 },
  tag: { alignSelf: 'flex-start', backgroundColor: '#EEF1E9', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 4, marginTop: 10 },
  tagText: { color: '#74816C', fontSize: 9 },
});