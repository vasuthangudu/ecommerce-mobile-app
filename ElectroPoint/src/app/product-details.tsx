import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/colors';
import { products } from '@/data/products';
import { useApp } from '@/store/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const product = useMemo(() => products.find((item) => item.id === id) || products[0], [id]);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useApp();
  return (
    <View style={styles.page}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: product.images[imageIndex] || product.image }} style={styles.image} contentFit="cover" transition={200} />
          <Pressable style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={21} color={Colors.primary} /></Pressable>
          <Pressable style={styles.wish} onPress={() => toggleWishlist(product)}><Ionicons name={isWishlisted(product.id) ? 'heart' : 'heart-outline'} size={22} color={isWishlisted(product.id) ? Colors.error : Colors.primary} /></Pressable>
          <View style={styles.pages}>{product.images.map((_, index) => <View key={index} style={[styles.pageDot, index === imageIndex && styles.pageActive]} />)}</View>
          {product.images.length > 1 && <Pressable style={styles.next} onPress={() => setImageIndex((imageIndex + 1) % product.images.length)}><Ionicons name="chevron-forward" size={20} color={Colors.primary} /></Pressable>}
        </View>
        <View style={styles.details}>
          <Text style={styles.brand}>{product.brand}</Text><Text style={styles.name}>{product.name}</Text>
          <View style={styles.ratingRow}><View style={styles.rating}><Ionicons name="star" size={13} color="#fff" /><Text style={styles.ratingText}>{product.rating}</Text></View><Text style={styles.reviews}>{product.reviewCount} verified reviews</Text></View>
          <View style={styles.priceRow}><Text style={styles.price}>₹{product.discountedPrice.toLocaleString('en-IN')}</Text><Text style={styles.original}>₹{product.originalPrice.toLocaleString('en-IN')}</Text><View style={styles.discount}><Text style={styles.discountText}>{product.discount}% OFF</Text></View></View>
          <View style={styles.stockRow}><View style={styles.stockDot} /><Text style={styles.stockText}>{product.stockStatus}</Text></View>
          <Text style={styles.sectionTitle}>Description</Text><Text style={styles.description}>{product.description}</Text>
          <Text style={styles.sectionTitle}>Specifications</Text><View style={styles.specCard}>{Object.entries(product.specifications).map(([key, value]) => <View key={key} style={styles.specRow}><Text style={styles.specKey}>{key}</Text><Text style={styles.specValue}>{value}</Text></View>)}</View>
          <View style={styles.variantRow}><Text style={styles.sectionTitle}>Quantity</Text><View style={styles.quantity}><Pressable style={styles.qtyButton} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Ionicons name="remove" size={17} color={Colors.primary} /></Pressable><Text style={styles.qtyText}>{quantity}</Text><Pressable style={styles.qtyButton} onPress={() => setQuantity(quantity + 1)}><Ionicons name="add" size={17} color={Colors.primary} /></Pressable></View></View>
          <View style={styles.infoCard}><View style={styles.infoIcon}><Ionicons name="cube-outline" size={20} color={Colors.primary} /></View><View style={styles.infoCopy}><Text style={styles.infoTitle}>Delivery in 2-3 days</Text><Text style={styles.infoText}>Free delivery on orders above ₹499</Text></View></View>
          <View style={styles.infoCard}><View style={styles.infoIcon}><Ionicons name="shield-checkmark-outline" size={20} color={Colors.primary} /></View><View style={styles.infoCopy}><Text style={styles.infoTitle}>Warranty protected</Text><Text style={styles.infoText}>Easy replacement and support</Text></View></View>
          <Text style={styles.sectionTitle}>Customer Reviews</Text><View style={styles.reviewCard}><View style={styles.reviewHeader}><View style={styles.avatar}><Text style={styles.avatarText}>AS</Text></View><View><Text style={styles.reviewName}>Amit Sharma</Text><View style={styles.stars}>{[1,2,3,4,5].map((star) => <Ionicons key={star} name="star" size={11} color={Colors.secondary} />)}</View></View></View><Text style={styles.reviewText}>Excellent quality and very fast delivery. The product works exactly as described.</Text></View>
          <Text style={styles.sectionTitle}>Related Products</Text><ScrollView horizontal showsHorizontalScrollIndicator={false}>{products.filter((item) => item.category === product.category && item.id !== product.id).concat(products.filter((item) => item.category !== product.category)).slice(0, 5).map((item) => <ProductCard key={item.id} product={item} compact />)}</ScrollView>
        </View>
      </ScrollView>
      <View style={styles.bottom}><Pressable style={styles.cartAction} onPress={() => { for (let i = 0; i < quantity; i++) addToCart(product); }}><Text style={styles.cartActionText}>Add to Cart</Text></Pressable><Pressable style={styles.buyAction} onPress={() => { for (let i = 0; i < quantity; i++) addToCart(product); router.push('/cart'); }}><Text style={styles.buyActionText}>Buy Now</Text></Pressable></View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff' }, scroll: { paddingBottom: 94 }, imageWrap: { height: 340, backgroundColor: '#EDF2F7' }, image: { width: '100%', height: '100%' },
  back: { position: 'absolute', left: 16, top: 48, width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }, wish: { position: 'absolute', right: 16, top: 48, width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  pages: { position: 'absolute', bottom: 14, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 5 }, pageDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.7)' }, pageActive: { width: 20, backgroundColor: Colors.secondary }, next: { position: 'absolute', right: 14, bottom: 72, width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  details: { padding: 18 }, brand: { color: Colors.muted, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' }, name: { color: Colors.text, fontSize: 21, fontWeight: '800', lineHeight: 28, marginTop: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 }, rating: { height: 25, borderRadius: 7, backgroundColor: Colors.success, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8 }, ratingText: { color: '#fff', fontSize: 12, fontWeight: '800' }, reviews: { color: Colors.muted, fontSize: 12, marginLeft: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 }, price: { color: Colors.primary, fontSize: 24, fontWeight: '900' }, original: { color: Colors.muted, fontSize: 13, textDecorationLine: 'line-through', marginLeft: 8 }, discount: { backgroundColor: '#DCFCE7', borderRadius: 7, paddingHorizontal: 7, paddingVertical: 4, marginLeft: 8 }, discountText: { color: Colors.success, fontSize: 11, fontWeight: '800' },
  stockRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 }, stockDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.success, marginRight: 6 }, stockText: { color: Colors.success, fontSize: 12, fontWeight: '700' },
  sectionTitle: { color: Colors.text, fontSize: 16, fontWeight: '800', marginTop: 20, marginBottom: 9 }, description: { color: Colors.muted, fontSize: 13, lineHeight: 21 }, specCard: { backgroundColor: Colors.background, borderRadius: 13, overflow: 'hidden' }, specRow: { height: 44, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EDF2F7', paddingHorizontal: 12 }, specKey: { width: '42%', color: Colors.muted, fontSize: 12 }, specValue: { flex: 1, color: Colors.text, fontSize: 12, fontWeight: '700' },
  variantRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, quantity: { height: 38, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.background, borderRadius: 10, marginTop: 12 }, qtyButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' }, qtyText: { width: 34, textAlign: 'center', color: Colors.text, fontWeight: '800' },
  infoCard: { height: 66, marginTop: 12, borderRadius: 12, backgroundColor: Colors.background, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }, infoIcon: { width: 38, height: 38, borderRadius: 10, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }, infoCopy: { marginLeft: 10 }, infoTitle: { color: Colors.text, fontSize: 12, fontWeight: '800' }, infoText: { color: Colors.muted, fontSize: 11, marginTop: 3 },
  reviewCard: { backgroundColor: Colors.background, borderRadius: 13, padding: 12 }, reviewHeader: { flexDirection: 'row', alignItems: 'center' }, avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 9 }, avatarText: { color: '#fff', fontSize: 11, fontWeight: '800' }, reviewName: { color: Colors.text, fontSize: 12, fontWeight: '800' }, stars: { flexDirection: 'row', marginTop: 3 }, reviewText: { color: Colors.muted, fontSize: 12, lineHeight: 18, marginTop: 9 },
  bottom: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 78, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 10 }, cartAction: { flex: 1, height: 50, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }, cartActionText: { color: Colors.primary, fontWeight: '800' }, buyAction: { flex: 1, height: 50, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }, buyActionText: { color: '#fff', fontWeight: '800' },
});
