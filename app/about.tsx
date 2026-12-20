import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlassTabBar from '@/components/GlassTabBar';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>A LITTLE ABOUT</Text>
        <Text style={styles.title}>About</Text>
        <View style={styles.appCard}>
          <View style={styles.logo}><Text style={styles.logoText}>N</Text></View>
          <Text style={styles.appName}>Notely</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
          <Text style={styles.developer}>Developed by Dhananjay Sharma</Text>
        </View>
        <Pressable style={styles.row} onPress={() => router.push('/bin')}>
          <Text style={styles.rowIcon}>⌫</Text><Text style={styles.rowLabel}>Deleted Notes</Text><Text style={styles.chevron}>›</Text>
        </Pressable>
        <View style={styles.row}><Text style={styles.rowIcon}>ⓘ</Text><Text style={styles.rowLabel}>App Version</Text><Text style={styles.rowValue}>v2.0.0</Text></View>
        <View style={styles.row}><Text style={styles.rowIcon}>⌘</Text><Text style={styles.rowLabel}>Developer</Text><Text style={styles.rowValue}>Dhananjay Sharma</Text></View>
        <Text style={styles.footer}>Made with care using Expo and React Native DHANANJAY SHARMA SOFTWARE ENGINEER</Text>
      </View>
      <GlassTabBar active="About" />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA' },
  content: { flex: 1, padding: 22 },
  eyebrow: { color: '#7A896F', letterSpacing: 2, fontSize: 10, fontWeight: '700', marginTop: 12 },
  title: { fontFamily: 'Georgia', fontSize: 36, color: '#252820', marginTop: 8, marginBottom: 22 },
  appCard: { alignItems: 'center', padding: 24, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.66)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.95)', marginBottom: 20 },
  logo: { width: 58, height: 58, borderRadius: 18, backgroundColor: '#DDE5D5', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontFamily: 'Georgia', fontSize: 34, color: '#52634B' },
  appName: { fontFamily: 'Georgia', fontSize: 24, color: '#30352E', marginTop: 12 },
  version: { color: '#85877F', fontSize: 13, marginTop: 5 },
  developer: { color: '#73776D', fontSize: 12, marginTop: 8 },
  row: { minHeight: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.58)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)', marginBottom: 9 },
  rowIcon: { width: 30, fontSize: 19, color: '#687A60' },
  rowLabel: { flex: 1, color: '#383C34', fontSize: 14, fontWeight: '600' },
  rowValue: { color: '#85877F', fontSize: 12 },
  chevron: { color: '#85877F', fontSize: 23 },
  footer: { textAlign: 'center', color: '#A0A096', fontSize: 11, marginTop: 22 },
});