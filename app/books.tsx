import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoteCard from '@/components/NoteCard';
import GlassTabBar from '@/components/GlassTabBar';
import { useNotes } from '@/notes-context';

export default function BooksScreen() {
  const { notes } = useNotes();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>YOUR COLLECTION</Text><Text style={styles.title}>Books</Text><Text style={styles.sub}>A home for all the things you want to remember.</Text><View style={styles.book}><Text style={styles.bookSmall}>YOUR NOTEBOOK</Text><Text style={styles.bookTitle}>My Notes</Text><Text style={styles.bookCount}>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</Text></View><Text style={styles.section}>Inside your notebook</Text></View>}
        renderItem={({ item }) => <NoteCard note={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Your notebook is waiting for its first note.</Text>}
        ListFooterComponent={<View style={{ height: 110 }} />}
        showsVerticalScrollIndicator={false}
      />
      <GlassTabBar active="Books" />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  content: { padding: 20 },
  header: { marginTop: 12 },
  eyebrow: { color: '#7A896F', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
  title: { fontFamily: 'Georgia', fontSize: 36, color: '#252820', marginTop: 8 },
  sub: { color: '#85877F', fontSize: 14, lineHeight: 21, marginTop: 8 },
  book: { marginTop: 26, padding: 22, height: 155, borderRadius: 22, backgroundColor: '#DDE5D5', borderWidth: 1, borderColor: '#CFD9C8', justifyContent: 'center' },
  bookSmall: { color: '#687A60', fontSize: 10, letterSpacing: 2, fontWeight: '700' },
  bookTitle: { fontFamily: 'Georgia', fontSize: 29, color: '#30352E', marginTop: 8 },
  bookCount: { color: '#75816D', fontSize: 12, marginTop: 6 },
  section: { color: '#30352E', fontWeight: '700', fontSize: 17, marginTop: 26, marginBottom: 14 },
  empty: { color: '#85877F', paddingVertical: 24, textAlign: 'center' },
});
