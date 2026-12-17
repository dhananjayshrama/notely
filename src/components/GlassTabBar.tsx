import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Tab = 'Home' | 'Books' | 'All Notes' | 'About';

const tabs = [
  { label: 'Home', route: '/' },
  { label: 'Books', route: '/books' },
  { label: 'All Notes', route: '/all-notes' },
] as const;

let lastIndex = 0;

export default function GlassTabBar({ active }: { active: Tab }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [pillWidth, setPillWidth] = useState(0);

  const index = tabs.findIndex(t => t.label === active);
  const slide = useRef(new Animated.Value(lastIndex)).current;

  useEffect(() => {
    if (index < 0) return;
    lastIndex = index;
    Animated.spring(slide, { toValue: index, friction: 8, tension: 70, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [index]);

  const height = width < 360 ? 54 : 62;
  const fontSize = width < 360 ? 12 : 14;
  const tabWidth = Math.max(pillWidth - 14, 0) / tabs.length;
  const round = { borderRadius: height / 2 };

  return (
    <View pointerEvents="box-none" style={[styles.position, { bottom: Math.max(insets.bottom, 12) }]}>
      <View style={styles.row}>
        <BlurView
          intensity={50}
          tint="dark"
          onLayout={e => setPillWidth(e.nativeEvent.layout.width)}
          style={[styles.pill, round, { height }]}
        >
          {index >= 0 && pillWidth > 0 && (
            <Animated.View
              style={[styles.highlight, round, { width: tabWidth, transform: [{ translateX: Animated.multiply(slide, tabWidth) }] }]}
            />
          )}
          {tabs.map(tab => (
            <Pressable key={tab.label} onPress={() => router.navigate(tab.route)} style={styles.tab}>
              <Text numberOfLines={1} style={[styles.label, { fontSize }, active === tab.label && styles.activeLabel]}>
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </BlurView>

        <Pressable
          accessibilityLabel="About the app"
          onPress={() => router.navigate('/about')}
          style={[styles.chat, round, { width: height - 8, height: height - 8 }]}
        >
          <Ionicons name="chatbox" size={22} color="#1F211E" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  position: { position: 'absolute', left: 14, right: 14, alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', maxWidth: 420 },
  pill: { flex: 1, flexDirection: 'row', padding: 6, overflow: 'hidden', backgroundColor: 'rgba(30,31,29,0.82)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  highlight: { position: 'absolute', left: 6, top: 6, bottom: 6, backgroundColor: 'rgba(0,0,0,0.35)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.45)' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { color: 'rgba(255,255,255,0.7)', fontWeight: '500' },
  activeLabel: { color: '#fff', fontWeight: '700' },
  chat: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#F7F5EF', borderWidth: 1, borderColor: '#fff', elevation: 4 },
});