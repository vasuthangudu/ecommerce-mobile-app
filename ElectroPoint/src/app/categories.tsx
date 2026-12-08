import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { categories } from '@/data/products';
import { BottomTabs } from '@/components/BottomTabs';

export default function CategoriesScreen() {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => categories.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())), [search]);
  const openCategory = (name: string) => router.push({ pathname: '/products', params: { category: name } });
  return (
    <View style={styles.page}>
      <View style={styles.header}><Text style={styles.headerTitle}>Categories</Text></View>
      <View style={styles.searchWrap}><Ionicons name="search" size={19} color={Colors.muted} /><TextInput value={search} onChangeText={setSearch} placeholder="Search categories" placeholderTextColor="#94A3B8" style={styles.search} /></View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable style={styles.featured} onPress={() => openCategory('Lighting')}><View><Text style={styles.featureEyebrow}>FEATURED CATEGORY</Text><Text style={styles.featureTitle}>Smart Lighting</Text><Text style={styles.featureText}>Save up to 30%</Text></View><Ionicons name="bulb" size={78} color="rgba(245,158,11,0.7)" /></Pressable>
        <View style={styles.grid}>{filtered.map((category) => <Pressable key={category.name} style={styles.card} onPress={() => openCategory(category.name)}><View style={styles.iconWrap}><Ionicons name={category.icon as any} size={26} color={Colors.primary} /></View><Text style={styles.name}>{category.name}</Text><Text style={styles.count}>{category.count} products</Text></Pressable>)}</View>
        {filtered.length === 0 && <View style={styles.empty}><Ionicons name="search-outline" size={42} color={Colors.muted} /><Text style={styles.emptyText}>No categories found</Text></View>}
      </ScrollView>
      <BottomTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, header: { backgroundColor: '#fff', paddingTop: 48, paddingHorizontal: 18, paddingBottom: 14 }, headerTitle: { color: Colors.text, fontSize: 22, fontWeight: '800' },
  searchWrap: { height: 50, marginHorizontal: 16, marginTop: 12, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, gap: 8 }, search: { flex: 1, color: Colors.text },
  scroll: { padding: 16, paddingBottom: 96 }, featured: { height: 132, borderRadius: 18, backgroundColor: Colors.primary, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  featureEyebrow: { color: Colors.secondary, fontSize: 9, fontWeight: '900' }, featureTitle: { color: '#fff', fontSize: 21, fontWeight: '800', marginTop: 5 }, featureText: { color: '#CBD5E1', fontSize: 12, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, card: { width: '48%', height: 142, backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#EEF2F7' },
  iconWrap: { width: 58, height: 58, borderRadius: 17, backgroundColor: '#EDF3F8', alignItems: 'center', justifyContent: 'center', marginBottom: 9 }, name: { color: Colors.text, fontSize: 13, fontWeight: '800', textAlign: 'center' }, count: { color: Colors.muted, fontSize: 11, marginTop: 3 },
  empty: { alignItems: 'center', paddingTop: 60 }, emptyText: { color: Colors.muted, marginTop: 10 },
});
