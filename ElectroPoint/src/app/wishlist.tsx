import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useApp } from '@/store/AppContext';
import { BottomTabs } from '@/components/BottomTabs';

export default function WishlistScreen() {
  const { wishlist, toggleWishlist, addToCart } = useApp();
  return (
    <View style={styles.page}>
      <View style={styles.header}><Text style={styles.title}>My Wishlist</Text><Text style={styles.count}>{wishlist.length} saved products</Text></View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {wishlist.map((product) => (
          <Pressable key={product.id} style={styles.card} onPress={() => router.push({ pathname: '/product-details', params: { id: product.id } })}>
            <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
            <View style={styles.copy}><Text style={styles.brand}>{product.brand}</Text><Text numberOfLines={2} style={styles.name}>{product.name}</Text><View style={styles.rating}><Ionicons name="star" size={12} color={Colors.secondary} /><Text style={styles.ratingText}>{product.rating}</Text></View><Text style={styles.price}>₹{product.discountedPrice.toLocaleString('en-IN')}</Text></View>
            <View style={styles.actions}><Pressable style={styles.remove} onPress={() => toggleWishlist(product)}><Ionicons name="heart" size={19} color={Colors.error} /></Pressable><Pressable style={styles.move} onPress={() => addToCart(product)}><Ionicons name="cart-outline" size={15} color="#fff" /><Text style={styles.moveText}>Move</Text></Pressable></View>
          </Pressable>
        ))}
        {wishlist.length === 0 && <View style={styles.empty}><View style={styles.emptyIcon}><Ionicons name="heart-outline" size={44} color={Colors.muted} /></View><Text style={styles.emptyTitle}>Your wishlist is empty</Text><Text style={styles.emptyText}>Save products you love for later</Text><Pressable style={styles.shop} onPress={() => router.replace('/home')}><Text style={styles.shopText}>Explore Products</Text></Pressable></View>}
      </ScrollView>
      <BottomTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, header: { backgroundColor: '#fff', height: 108, paddingTop: 48, paddingHorizontal: 18, justifyContent: 'center' }, title: { color: Colors.text, fontSize: 22, fontWeight: '800' }, count: { color: Colors.muted, fontSize: 12, marginTop: 3 },
  scroll: { padding: 16, paddingBottom: 96 }, card: { height: 124, backgroundColor: '#fff', borderRadius: 15, marginBottom: 12, flexDirection: 'row', alignItems: 'center', padding: 9, borderWidth: 1, borderColor: '#EEF2F7' },
  image: { width: 104, height: 106, borderRadius: 11, backgroundColor: '#EDF2F7' }, copy: { flex: 1, paddingHorizontal: 10 }, brand: { color: Colors.muted, fontSize: 10, fontWeight: '800', textTransform: 'uppercase' }, name: { color: Colors.text, fontSize: 13, fontWeight: '800', marginTop: 3, lineHeight: 18 },
  rating: { flexDirection: 'row', alignItems: 'center', marginTop: 5 }, ratingText: { color: Colors.text, fontSize: 11, marginLeft: 3, fontWeight: '700' }, price: { color: Colors.primary, fontSize: 15, fontWeight: '900', marginTop: 5 },
  actions: { alignItems: 'flex-end', justifyContent: 'space-between', height: 106 }, remove: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFF1F2', alignItems: 'center', justifyContent: 'center' }, move: { height: 32, borderRadius: 8, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 9, gap: 4 }, moveText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  empty: { alignItems: 'center', paddingTop: 120 }, emptyIcon: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#EDF2F7', alignItems: 'center', justifyContent: 'center' }, emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '800', marginTop: 18 }, emptyText: { color: Colors.muted, fontSize: 13, marginTop: 6 }, shop: { height: 48, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, marginTop: 18 }, shopText: { color: '#fff', fontWeight: '800' },
});
