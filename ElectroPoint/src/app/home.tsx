import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { categories, products } from '@/data/products';
import { useApp } from '@/store/AppContext';
import { ProductCard } from '@/components/ProductCard';
import { BottomTabs } from '@/components/BottomTabs';

export default function HomeScreen() {
  const { cartCount } = useApp();
  const [search, setSearch] = useState('');
  const [seconds, setSeconds] = useState(5 * 3600 + 42 * 60 + 18);
  useEffect(() => { const timer = setInterval(() => setSeconds((value) => value > 0 ? value - 1 : 5 * 3600), 1000); return () => clearInterval(timer); }, []);
  const time = `${String(Math.floor(seconds / 3600)).padStart(2, '0')}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  const openCategory = (name: string) => router.push({ pathname: '/products', params: { category: name } });
  return (
    <View style={styles.page}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View><Text style={styles.brand}>VOLTORA</Text><Pressable style={styles.location}><Ionicons name="location" size={13} color={Colors.secondary} /><Text style={styles.locationText}>Deliver to Bengaluru 560001</Text><Ionicons name="chevron-down" size={13} color="#fff" /></Pressable></View>
          <View style={styles.headerActions}><Pressable style={styles.headerIcon}><Ionicons name="notifications-outline" size={21} color="#fff" /></Pressable><Pressable style={styles.headerIcon} onPress={() => router.push('/cart')}><Ionicons name="cart-outline" size={22} color="#fff" />{cartCount > 0 && <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{cartCount}</Text></View>}</Pressable></View>
        </View>
        <View style={styles.searchWrap}><Ionicons name="search" size={20} color={Colors.muted} /><TextInput value={search} onChangeText={setSearch} placeholder="Search fans, lights, wires..." placeholderTextColor="#94A3B8" style={styles.search} /><Pressable><Ionicons name="options-outline" size={20} color={Colors.primary} /></Pressable></View>
        {search.length > 0 && <View style={styles.suggestions}>{products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())).slice(0, 4).map((item) => <Pressable key={item.id} style={styles.suggestion} onPress={() => router.push({ pathname: '/product-details', params: { id: item.id } })}><Ionicons name="search" size={14} color={Colors.muted} /><Text style={styles.suggestionText}>{item.name}</Text></Pressable>)}</View>}
        <View style={styles.banner}><View style={styles.bannerCopy}><Text style={styles.bannerEyebrow}>MONSOON SPECIAL</Text><Text style={styles.bannerTitle}>Up to 40% off</Text><Text style={styles.bannerText}>on electrical essentials</Text><Pressable style={styles.shopButton} onPress={() => router.push('/products')}><Text style={styles.shopText}>Shop Now</Text><Ionicons name="arrow-forward" size={14} color={Colors.primary} /></Pressable></View><Ionicons name="flash" size={92} color="rgba(255,255,255,0.13)" /></View>
        <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>Shop by Category</Text><Pressable onPress={() => router.push('/categories')}><Text style={styles.seeAll}>See All</Text></Pressable></View>
        <View style={styles.categoryGrid}>{categories.map((category) => <Pressable key={category.name} style={styles.category} onPress={() => openCategory(category.name)}><View style={styles.categoryIcon}><Ionicons name={category.icon as any} size={22} color={Colors.primary} /></View><Text numberOfLines={2} style={styles.categoryName}>{category.name}</Text></Pressable>)}</View>
        <View style={styles.sectionTitleRow}><View><Text style={styles.sectionTitle}>Flash Deals</Text><Text style={styles.timer}>{time}</Text></View><Pressable onPress={() => router.push('/products')}><Text style={styles.seeAll}>View All</Text></Pressable></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>{products.slice(0, 5).map((product) => <ProductCard key={product.id} product={product} compact />)}</ScrollView>
        {[
          ['Best Sellers', products.slice(0, 4)],
          ['New Arrivals', products.slice(4, 8)],
          ['Recommended for You', products.slice(2, 7)],
          ['Recently Viewed', products.slice(6, 10)],
        ].map(([title, items]) => (
          <View key={title as string}>
            <View style={styles.sectionTitleRow}><Text style={styles.sectionTitle}>{title as string}</Text><Pressable><Text style={styles.seeAll}>See All</Text></Pressable></View>
            <View style={styles.productGrid}>{(items as typeof products).map((product) => <ProductCard key={product.id} product={product} />)}</View>
          </View>
        ))}
      </ScrollView>
      <BottomTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, scroll: { paddingBottom: 96 },
  header: { backgroundColor: Colors.primary, paddingTop: 48, paddingHorizontal: 18, paddingBottom: 38, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: '#fff', fontWeight: '900', fontSize: 19, letterSpacing: 3 }, location: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 7 }, locationText: { color: '#DCE5F0', fontSize: 11 },
  headerActions: { flexDirection: 'row', gap: 8 }, headerIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.10)', alignItems: 'center', justifyContent: 'center' },
  cartBadge: { position: 'absolute', right: -3, top: -3, backgroundColor: Colors.error, width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }, cartBadgeText: { color: '#fff', fontSize: 8, fontWeight: '800' },
  searchWrap: { height: 54, marginHorizontal: 16, marginTop: -23, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#EEF2F7', alignItems: 'center', flexDirection: 'row', paddingHorizontal: 14, gap: 8, zIndex: 5, shadowColor: '#172B4D', shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  search: { flex: 1, color: Colors.text, fontSize: 14 }, suggestions: { marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 12, marginTop: 6, padding: 8 }, suggestion: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 9 }, suggestionText: { color: Colors.text, fontSize: 12 },
  banner: { height: 168, marginHorizontal: 16, marginTop: 16, borderRadius: 20, backgroundColor: Colors.primary, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22 },
  bannerCopy: { zIndex: 2 }, bannerEyebrow: { color: Colors.secondary, fontSize: 10, fontWeight: '900', letterSpacing: 1 }, bannerTitle: { color: '#fff', fontSize: 26, fontWeight: '900', marginTop: 5 }, bannerText: { color: '#CBD5E1', fontSize: 13 },
  shopButton: { width: 108, height: 36, borderRadius: 9, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 12 }, shopText: { color: Colors.primary, fontWeight: '800', fontSize: 12 },
  sectionTitleRow: { marginHorizontal: 16, marginTop: 22, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }, sectionTitle: { color: Colors.text, fontSize: 18, fontWeight: '800' }, seeAll: { color: Colors.primary, fontSize: 12, fontWeight: '800' }, timer: { color: Colors.error, fontSize: 11, fontWeight: '800', marginTop: 3 },
  categoryGrid: { marginHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, category: { width: '23%', alignItems: 'center', marginBottom: 14 }, categoryIcon: { width: 58, height: 58, borderRadius: 18, backgroundColor: '#E9EFF6', alignItems: 'center', justifyContent: 'center' }, categoryName: { color: Colors.text, fontSize: 10, textAlign: 'center', marginTop: 6, height: 28, fontWeight: '700' },
  carousel: { paddingLeft: 16, paddingRight: 4 }, productGrid: { marginHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
