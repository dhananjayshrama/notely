import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfile } from '@/profile-context';

export default function SetupNameScreen() {
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const { saveName } = useProfile();
  const router = useRouter();

  async function continueToApp() {
    const clean = name.trim();
    if (!clean) return Alert.alert('Your name', 'Please enter your name to continue.');
    setSaving(true);
    await saveName(clean);
    setSaving(false);
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <Pressable onPress={() => router.back()}><Text style={styles.back}>‹  Back</Text></Pressable>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>JUST ONE THING</Text>
        <Text style={styles.title}>What should{'\n'}we call you?</Text>
        <Text style={styles.subtitle}>We'll use your name to make your notes space feel like yours.</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Enter your name" placeholderTextColor="#A5A59D" style={styles.input} autoCapitalize="words" returnKeyType="done" onSubmitEditing={continueToApp} />
        <Pressable style={styles.button} onPress={continueToApp} disabled={saving}>
          <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Continue  →'}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F3EA', padding: 24 },
  back: { color: '#6C7864', fontSize: 15, paddingVertical: 8 },
  content: { flex: 1, justifyContent: 'center' },
  eyebrow: { color: '#7A896F', fontSize: 10, letterSpacing: 2, fontWeight: '700', marginBottom: 16 },
  title: { fontSize: 38, lineHeight: 46, color: '#252820', fontFamily: 'Georgia' },
  subtitle: { color: '#85877F', fontSize: 15, lineHeight: 23, marginTop: 14, marginBottom: 34 },
  input: { borderBottomWidth: 1, borderBottomColor: '#C9CFC1', paddingVertical: 14, fontSize: 18, color: '#30352E' },
  button: { marginTop: 32, backgroundColor: '#30352E', borderRadius: 30, paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
});
