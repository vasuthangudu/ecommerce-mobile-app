import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/colors';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { BottomTabs } from '@/components/BottomTabs';

export default function ProductsScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('Popular');
  const [filterOpen, setFilterOpen] = useState(false);
  const [brand, setBrand] = useState('All');

  const filtered = useMemo(() => {
    let result = products.filter((item) => (!params.category || item.category === params.category) && item.name.toLowerCase().includes(search.toLowerCase()) && (brand === 'All' || item.brand === brand));
    if (sort === 'Price: Low to High') result = [...result].sort((a, b) => a.discountedPrice - b.discountedPrice);
    if (sort === 'Price: High to Low') result = [...result].sort((a, b) => b.discountedPrice - a.discountedPrice);
    if (sort === 'Highest Rated') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [params.category, search, brand, sort]);

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={21} color={Colors.primary} /></Pressable>
        <View style={styles.titleWrap}><Text style={styles.title}>{params.category || 'All Products'}</Text><Text style={styles.count}>{filtered.length} products</Text></View>
        <Pressable style={styles.headerIcon}><Ionicons name="heart-outline" size={21} color={Colors.primary} /></Pressable>
      </View>
      <View style={styles.searchWrap}><Ionicons name="search" size={19} color={Colors.muted} /><TextInput value={search} onChangeText={setSearch} placeholder="Search products" placeholderTextColor="#94A3B8" style={styles.search} /></View>
      <View style={styles.toolbar}>
        <Pressable style={styles.tool} onPress={() => setFilterOpen(true)}><Ionicons name="options-outline" size={17} color={Colors.primary} /><Text style={styles.toolText}>Filter</Text></Pressable>
        <View style={styles.divider} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sorts}>{['Popular', 'Newest', 'Price: Low to High', 'Price: High to Low', 'Highest Rated'].map((item) => <Pressable key={item} style={[styles.sortChip, sort === item && styles.sortActive]} onPress={() => setSort(item)}><Text style={[styles.sortText, sort === item && styles.sortTextActive]}>{item}</Text></Pressable>)}</ScrollView>
      </View>
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        {filtered.length === 0 && <View style={styles.empty}><Ionicons name="cube-outline" size={46} color={Colors.muted} /><Text style={styles.emptyText}>No matching products</Text></View>}
      </ScrollView>
      <BottomTabs />
      <Modal transparent visible={filterOpen} animationType="fade" onRequestClose={() => setFilterOpen(false)}>
        <Pressable style={styles.overlay} onPress={() => setFilterOpen(false)}><Pressable style={styles.sheet} onPress={() => undefined}>
          <View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>Filters</Text>
          <Text style={styles.filterLabel}>Brand</Text>
          <View style={styles.brandRow}>{['All', 'Havells', 'Philips', 'Anchor', 'Polycab', 'Bosch'].map((item) => <Pressable key={item} style={[styles.brandChip, brand === item && styles.brandActive]} onPress={() => setBrand(item)}><Text style={[styles.brandText, brand === item && styles.brandTextActive]}>{item}</Text></Pressable>)}</View>
          <Text style={styles.filterLabel}>Availability</Text><Pressable style={styles.checkRow}><View style={[styles.checkbox, { backgroundColor: Colors.primary }]}><Ionicons name="checkmark" size={12} color="#fff" /></View><Text style={styles.checkText}>In stock only</Text></Pressable>
          <Pressable style={styles.apply} onPress={() => setFilterOpen(false)}><Text style={styles.applyText}>Apply Filters</Text></Pressable>
        </Pressable></Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, header: { height: 108, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 44, flexDirection: 'row', alignItems: 'center' }, back: { width: 38, height: 38, borderRadius: 11, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }, titleWrap: { flex: 1, alignItems: 'center' }, title: { color: Colors.text, fontSize: 18, fontWeight: '800' }, count: { color: Colors.muted, fontSize: 11, marginTop: 2 }, headerIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  searchWrap: { height: 48, marginHorizontal: 16, marginTop: 10, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 7 }, search: { flex: 1, color: Colors.text },
  toolbar: { height: 58, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }, tool: { height: 36, flexDirection: 'row', alignItems: 'center', gap: 5 }, toolText: { color: Colors.primary, fontWeight: '800', fontSize: 12 }, divider: { width: 1, height: 24, backgroundColor: Colors.border, marginHorizontal: 10 }, sorts: { alignItems: 'center', gap: 7 }, sortChip: { height: 32, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', paddingHorizontal: 11 }, sortActive: { backgroundColor: Colors.primary, borderColor: Colors.primary }, sortText: { color: Colors.muted, fontSize: 11 }, sortTextActive: { color: '#fff', fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 96 }, empty: { width: '100%', alignItems: 'center', paddingTop: 80 }, emptyText: { color: Colors.muted, marginTop: 8 },
  overlay: { flex: 1, backgroundColor: 'rgba(23,43,77,0.35)', justifyContent: 'flex-end' }, sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 35 }, sheetHandle: { width: 44, height: 4, borderRadius: 2, backgroundColor: '#CBD5E1', alignSelf: 'center', marginBottom: 14 }, sheetTitle: { color: Colors.text, fontSize: 20, fontWeight: '800' },
  filterLabel: { color: Colors.text, fontSize: 13, fontWeight: '800', marginTop: 18, marginBottom: 9 }, brandRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, brandChip: { height: 34, borderRadius: 17, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', paddingHorizontal: 12 }, brandActive: { backgroundColor: Colors.primary, borderColor: Colors.primary }, brandText: { color: Colors.muted, fontSize: 12 }, brandTextActive: { color: '#fff', fontWeight: '700' },
  checkRow: { flexDirection: 'row', alignItems: 'center' }, checkbox: { width: 18, height: 18, borderRadius: 5, alignItems: 'center', justifyContent: 'center', marginRight: 8 }, checkText: { color: Colors.text, fontSize: 13 }, apply: { height: 52, borderRadius: 13, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 24 }, applyText: { color: '#fff', fontWeight: '800' },
});
