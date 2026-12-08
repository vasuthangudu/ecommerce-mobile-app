import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/store/AppContext';
import { Colors } from '@/constants/colors';

const tabs = [
  { label: 'Home', route: '/home', icon: 'home-outline', active: 'home' },
  { label: 'Categories', route: '/categories', icon: 'grid-outline', active: 'grid' },
  { label: 'Wishlist', route: '/wishlist', icon: 'heart-outline', active: 'heart' },
  { label: 'Cart', route: '/cart', icon: 'cart-outline', active: 'cart' },
  { label: 'Profile', route: '/profile', icon: 'person-outline', active: 'person' },
] as const;

export function BottomTabs() {
  const pathname = usePathname();
  const { cartCount } = useApp();
  return (
    <View style={styles.wrap}>
      {tabs.map((tab) => {
        const active = pathname === tab.route;
        return (
          <Pressable key={tab.route} style={styles.tab} onPress={() => router.replace(tab.route)}>
            <View>
              <Ionicons name={(active ? tab.active : tab.icon) as any} size={23} color={active ? Colors.secondary : Colors.muted} />
              {tab.label === 'Cart' && cartCount > 0 && (
                <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>
              )}
            </View>
            <Text style={[styles.label, active && styles.active]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 74, flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#EEF2F7', paddingBottom: 8, paddingTop: 7, zIndex: 20 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11, color: Colors.muted, marginTop: 3 },
  active: { color: Colors.primary, fontWeight: '700' },
  badge: { position: 'absolute', right: -10, top: -7, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: Colors.error, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
});
