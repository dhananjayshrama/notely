import { useEffect } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNotes } from '@/notes-context';
import { useProfile } from '@/profile-context';
import NoteCard from '@/components/NoteCard';
import GlassTabBar from '@/components/GlassTabBar';

export default function HomeScreen() {
  const router = useRouter();
  const { notes, loaded } = useNotes();
  const { name, loaded: profileLoaded } = useProfile();

  useEffect(() => {
    if (profileLoaded && !name) router.replace('/welcome');
  }, [profileLoaded, name]);

  if (!loaded || !profileLoaded || !name) {
    return <View style={styles.loading}><ActivityIndicator color="#65765C" /></View>;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={notes.slice(0, 8)}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            {/* 1. Welcome back + user name */}
            <View style={styles.welcomeRow}>
              <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.name}>{name}</Text>
              </View>
              <View style={styles.logoMark}><Text style={styles.logoText}>N</Text></View>
            </View>

            {/* 2. Create new note + other options */}
            <View style={styles.quickRow}>
              <Pressable style={styles.addCard} onPress={() => router.push('/note/new')}>
                <Text style={styles.addSymbol}>＋</Text>
                <Text style={styles.addLabel}>New note</Text>
              </Pressable>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{notes.length}</Text>
                <Text style={styles.statLabel}>Total notes</Text>
              </View>
            </View>

            {/* 3. Your notes */}
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>Your thoughts</Text>
              <Pressable onPress={() => router.push('/all-notes')}><Text style={styles.seeAll}>See all  →</Text></Pressable>
            </View>
          </View>
        }
        renderItem={({ item, index }) => <NoteCard note={item} compact={index % 3 === 1} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>A little space for your thoughts</Text>
            <Text style={styles.emptyText}>Create your first note to get started.</Text>
            <Pressable style={styles.primaryButton} onPress={() => router.push('/note/new')}>
              <Text style={styles.primaryText}>Create a note</Text>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <View>
            {/* 4. About, always last */}
            <Pressable style={styles.aboutRow} onPress={() => router.push('/about')}>
              <Text style={styles.aboutIcon}>ⓘ</Text>
              <Text style={styles.aboutLabel}>About</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
            <View style={{ height: 110 }} />
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
      <GlassTabBar active="Home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F6F3EA' },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  welcomeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 14, marginBottom: 24 },
  greeting: { fontSize: 29, fontFamily: 'Georgia', color: '#22251F' },
  name: { fontSize: 29, fontFamily: 'Georgia', color: '#22251F' },
  logoMark: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#DDE5D5', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#C8D2C1' },
  logoText: { fontSize: 20, color: '#52634B', fontWeight: '700' },
  quickRow: { flexDirection: 'row', gap: 12, marginBottom: 26 },
  addCard: { flex: 1, padding: 16, borderRadius: 20, backgroundColor: 'rgba(220,230,214,0.68)', borderWidth: 1, borderColor: '#D5DFCE', justifyContent: 'center' },
  addSymbol: { fontSize: 24, color: '#52634B' },
  addLabel: { marginTop: 3, fontSize: 13, color: '#52634B', fontWeight: '600' },
  statCard: { flex: 1, padding: 16, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.62)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)' },
  statNumber: { fontSize: 25, color: '#30342D', fontWeight: '700' },
  statLabel: { marginTop: 3, fontSize: 12, color: '#85877F' },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#30342D' },
  seeAll: { color: '#697B60', fontSize: 13, fontWeight: '600' },
  columns: { gap: 12, alignItems: 'flex-start' },
  empty: { alignItems: 'center', padding: 26, marginTop: 20, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.6)' },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: '#34382F', textAlign: 'center' },
  emptyText: { color: '#85877F', marginTop: 8, textAlign: 'center' },
  primaryButton: { marginTop: 18, backgroundColor: '#30352E', borderRadius: 24, paddingHorizontal: 22, paddingVertical: 12 },
  primaryText: { color: '#fff', fontWeight: '600' },
  aboutRow: { marginTop: 14, minHeight: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.58)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)' },
  aboutIcon: { width: 30, fontSize: 19, color: '#687A60' },
  aboutLabel: { flex: 1, color: '#383C34', fontSize: 14, fontWeight: '600' },
  chevron: { color: '#85877F', fontSize: 23 },
});