import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoteCard from '@/components/NoteCard';
import GlassTabBar from '@/components/GlassTabBar';
import { useNotes } from '@/notes-context';

export default function AllNotesScreen() {
  const { notes } = useNotes();
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => notes.filter(n => `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase())), [notes, query]);
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>YOUR THOUGHTS</Text><Text style={styles.title}>All Notes</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search your notes..." placeholderTextColor="#9A9A91" style={styles.search}/><Text style={styles.count}>{filtered.length} {filtered.length === 1 ? 'note' : 'notes'}</Text></View>}
        renderItem={({ item, index }) => <NoteCard note={item} compact={index % 3 === 1} />}
        ListEmptyComponent={<Text style={styles.empty}>{query ? 'No notes match your search.' : 'No notes yet. Create your first note from Home.'}</Text>}
        ListFooterComponent={<View style={{ height: 110 }} />}
        showsVerticalScrollIndicator={false}
      />
      <GlassTabBar active="All Notes" />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  content: { padding: 20 },
  header: { marginTop: 12, marginBottom: 18 },
  eyebrow: { color: '#7A896F', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
  title: { fontFamily: 'Georgia', fontSize: 36, color: '#252820', marginTop: 8 },
  search: { marginTop: 20, borderRadius: 22, paddingHorizontal: 17, paddingVertical: 13, backgroundColor: 'rgba(255,255,255,0.68)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', color: '#30352E' },
  count: { color: '#85877F', fontSize: 12, marginTop: 15 },
  columns: { gap: 12, alignItems: 'flex-start' },
  empty: { color: '#85877F', textAlign: 'center', padding: 24 },
});
