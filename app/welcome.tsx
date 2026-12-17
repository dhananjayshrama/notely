import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.art}>
        <View style={styles.paper}><Text style={styles.paperMark}>N</Text><View style={styles.line}/><View style={styles.lineShort}/><View style={styles.line}/></View>
        <View style={styles.dot}/>
      </View>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>A QUIET PLACE FOR YOUR THOUGHTS</Text>
        <Text style={styles.title}>Make room for{'\n'}your thoughts.</Text>
        <Text style={styles.subtitle}>A simple, calm space to write down the things that matter.</Text>
        <Pressable style={styles.button} onPress={() => router.push('/setup-name')}>
          <Text style={styles.buttonText}>Get started  →</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA', padding: 26, justifyContent: 'space-between' },
  art: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  paper: { width: 190, height: 240, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.72)', borderWidth: 1, borderColor: '#E8E3D9', padding: 25, transform: [{ rotate: '-7deg' }], shadowColor: '#7B806F', shadowOpacity: 0.12, shadowRadius: 25, elevation: 4 },
  paperMark: { color: '#718268', fontSize: 48, fontFamily: 'Georgia', marginBottom: 24 },
  line: { height: 7, borderRadius: 5, backgroundColor: '#E8E8DF', marginBottom: 12 },
  lineShort: { height: 7, width: '65%', borderRadius: 5, backgroundColor: '#E8E8DF', marginBottom: 12 },
  dot: { position: 'absolute', width: 58, height: 58, borderRadius: 29, backgroundColor: '#DCE5D5', right: '18%', bottom: '22%' },
  copy: { paddingBottom: 28 },
  eyebrow: { color: '#7A896F', fontSize: 10, letterSpacing: 2, fontWeight: '700', marginBottom: 16 },
  title: { fontSize: 39, lineHeight: 46, color: '#252820', fontFamily: 'Georgia' },
  subtitle: { fontSize: 15, lineHeight: 23, color: '#85877F', marginTop: 14, maxWidth: 290 },
  button: { marginTop: 30, backgroundColor: '#30352E', borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
