import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNotes } from '@/notes-context';

// Shows on top of the Home page when the bin has notes. Tap to open the bin.
export default function BinBanner() {
  const { deletedNotes } = useNotes();
  if (deletedNotes.length === 0) return null;

  const latest = deletedNotes[0];
  const count = deletedNotes.length;

  return (
    <Link href="/bin" asChild>
      <Pressable style={styles.banner}>
        <View style={styles.icon}>
          <Ionicons name="trash-outline" size={18} color="#9A4A3C" />
        </View>
        <View style={styles.text}>
          <Text style={styles.title}>{count} deleted {count === 1 ? 'note' : 'notes'}</Text>
          <Text style={styles.sub} numberOfLines={1}>Latest: {latest.title || 'Untitled'}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#9A9B91" />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  banner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.95)', marginBottom: 14 },
  icon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F6E4E0' },
  text: { flex: 1 },
  title: { color: '#30352E', fontSize: 14, fontWeight: '700' },
  sub: { color: '#85877F', fontSize: 12, marginTop: 2 },
});