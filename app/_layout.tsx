import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { NotesProvider } from '@/notes-context';
import { ProfileProvider } from '@/profile-context';


export default function RootLayout() {
  return (
    <ProfileProvider>
      <NotesProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F6F3EA' } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="welcome" />
          <Stack.Screen name="setup-name" />
          <Stack.Screen name="books" />
          <Stack.Screen name="all-notes" />
          <Stack.Screen name="about" />
          <Stack.Screen name="bin" />
          <Stack.Screen name="note/[id]" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        </Stack>
      </NotesProvider>
    </ProfileProvider>
  );
}
