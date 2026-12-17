import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const NAME_KEY = 'notesapp:user-name';
interface ProfileContextValue { name: string; loaded: boolean; saveName: (name: string) => Promise<void>; }
const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(NAME_KEY)
      .then(value => { if (value) setName(value); })
      .catch(error => console.warn('Could not load profile:', error))
      .finally(() => setLoaded(true));
  }, []);

  async function saveName(value: string) {
    const clean = value.trim();
    await AsyncStorage.setItem(NAME_KEY, clean);
    setName(clean);
  }

  return <ProfileContext.Provider value={{ name, loaded, saveName }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('useProfile must be used within ProfileProvider');
  return context;
}
