import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Product } from '@/data/products';
import { Colors } from '@/constants/colors';
import { useApp } from '@/store/AppContext';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  return (
    <Pressable style={[styles.card, compact && styles.compact]} onPress={() => router.push({ pathname: '/product-details', params: { id: product.id } })}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" transition={200} />
        <View style={styles.discount}><Text style={styles.discountText}>{product.discount}% OFF</Text></View>
        <Pressable style={styles.heart} onPress={(event) => { event.stopPropagation(); toggleWishlist(product); }}>
          <Ionicons name={isWishlisted(product.id) ? 'heart' : 'heart-outline'} size={19} color={isWishlisted(product.id) ? Colors.error : Colors.primary} />
        </Pressable>
      </View>
      <View style={styles.body}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <View style={styles.rating}><Ionicons name="star" size={12} color={Colors.secondary} /><Text style={styles.ratingText}>{product.rating}</Text><Text style={styles.reviews}>({product.reviewCount})</Text></View>
        <View style={styles.priceRow}><Text style={styles.price}>₹{product.discountedPrice.toLocaleString('en-IN')}</Text><Text style={styles.original}>₹{product.originalPrice.toLocaleString('en-IN')}</Text></View>
        <Pressable style={styles.cartButton} onPress={(event) => { event.stopPropagation(); addToCart(product); }}>
          <Ionicons name="cart-outline" size={16} color="#fff" /><Text style={styles.cartText}>Add</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: Colors.card, borderRadius: 18, marginBottom: 14, overflow: 'hidden', shadowColor: '#1B365D', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  compact: { width: 176, marginRight: 12 },
  imageWrap: { height: 145, backgroundColor: '#EDF2F7' },
  image: { width: '100%', height: '100%' },
  discount: { position: 'absolute', left: 8, top: 8, backgroundColor: Colors.error, borderRadius: 7, paddingHorizontal: 7, paddingVertical: 4 },
  discountText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  heart: { position: 'absolute', right: 8, top: 8, width: 32, height: 32, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  body: { padding: 10 },
  brand: { color: Colors.muted, fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  name: { color: Colors.text, fontSize: 13, fontWeight: '700', lineHeight: 18, height: 36, marginTop: 3 },
  rating: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  ratingText: { color: Colors.text, fontSize: 11, fontWeight: '700', marginLeft: 3 },
  reviews: { color: Colors.muted, fontSize: 10, marginLeft: 3 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 7 },
  price: { color: Colors.primary, fontWeight: '800', fontSize: 15 },
  original: { color: Colors.muted, fontSize: 10, textDecorationLine: 'line-through', marginLeft: 5 },
  cartButton: { height: 34, borderRadius: 9, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 9 },
  cartText: { color: '#fff', fontSize: 12, fontWeight: '800' },
});
