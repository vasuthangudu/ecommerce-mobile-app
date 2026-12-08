import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useApp } from '@/store/AppContext';
import { BottomTabs } from '@/components/BottomTabs';

export default function CartScreen() {
  const { cart, cartCount, subtotal, removeFromCart, updateQuantity, couponDiscount, setCouponDiscount } = useApp();
  const [coupon, setCoupon] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const delivery = subtotal >= 499 ? 0 : 49;
  const total = subtotal - couponDiscount + delivery;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'VOLTORA10') {
      setCouponDiscount(Math.round(subtotal * 0.1));
      setCouponMessage('VOLTORA10 applied successfully');
    } else if (coupon.toUpperCase() === 'FREESHIP') {
      setCouponDiscount(delivery);
      setCouponMessage('Free delivery coupon applied');
    } else {
      setCouponDiscount(0);
      setCouponMessage('Invalid coupon code');
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.header}><Pressable style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={21} color={Colors.primary} /></Pressable><View><Text style={styles.title}>Shopping Cart</Text><Text style={styles.count}>{cartCount} items</Text></View></View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {cart.map((item) => (
          <View key={item.product.id} style={styles.item}>
            <Image source={{ uri: item.product.image }} style={styles.image} contentFit="cover" />
            <View style={styles.itemCopy}><Text style={styles.brand}>{item.product.brand}</Text><Text numberOfLines={2} style={styles.name}>{item.product.name}</Text><Text style={styles.price}>₹{item.product.discountedPrice.toLocaleString('en-IN')}</Text><Pressable style={styles.save} onPress={() => Alert.alert('Saved for later', 'This item will stay in your cart demo.')}><Ionicons name="bookmark-outline" size={13} color={Colors.primary} /><Text style={styles.saveText}>Save for later</Text></Pressable></View>
            <View style={styles.itemActions}><Pressable style={styles.remove} onPress={() => removeFromCart(item.product.id)}><Ionicons name="close" size={17} color={Colors.muted} /></Pressable><View style={styles.quantity}><Pressable style={styles.qtyButton} onPress={() => updateQuantity(item.product.id, item.quantity - 1)}><Ionicons name="remove" size={15} color={Colors.primary} /></Pressable><Text style={styles.qtyText}>{item.quantity}</Text><Pressable style={styles.qtyButton} onPress={() => updateQuantity(item.product.id, item.quantity + 1)}><Ionicons name="add" size={15} color={Colors.primary} /></Pressable></View></View>
          </View>
        ))}
        {cart.length === 0 ? <View style={styles.empty}><View style={styles.emptyIcon}><Ionicons name="cart-outline" size={44} color={Colors.muted} /></View><Text style={styles.emptyTitle}>Your cart is empty</Text><Pressable style={styles.shop} onPress={() => router.replace('/home')}><Text style={styles.shopText}>Start Shopping</Text></Pressable></View> : (
          <>
            <View style={styles.coupon}><Ionicons name="pricetag-outline" size={19} color={Colors.primary} /><TextInput value={coupon} onChangeText={setCoupon} placeholder="Coupon code" placeholderTextColor="#94A3B8" style={styles.couponInput} autoCapitalize="characters" /><Pressable style={styles.apply} onPress={applyCoupon}><Text style={styles.applyText}>Apply</Text></Pressable></View>
            {couponMessage ? <Text style={[styles.couponMessage, couponMessage.startsWith('Invalid') ? { color: Colors.error } : { color: Colors.success }]}>{couponMessage}</Text> : null}
            <View style={styles.summary}><Text style={styles.summaryTitle}>Price Details</Text><View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>₹{subtotal.toLocaleString('en-IN')}</Text></View><View style={styles.summaryRow}><Text style={styles.summaryLabel}>Discount</Text><Text style={[styles.summaryValue, { color: Colors.success }]}>-₹{couponDiscount.toLocaleString('en-IN')}</Text></View><View style={styles.summaryRow}><Text style={styles.summaryLabel}>Delivery charge</Text><Text style={[styles.summaryValue, delivery === 0 && { color: Colors.success }]}>{delivery === 0 ? 'FREE' : `₹${delivery}`}</Text></View><View style={styles.totalRow}><Text style={styles.totalLabel}>Total Amount</Text><Text style={styles.totalValue}>₹{total.toLocaleString('en-IN')}</Text></View></View>
          </>
        )}
      </ScrollView>
      {cart.length > 0 && <View style={styles.checkoutBar}><View><Text style={styles.checkoutLabel}>Total</Text><Text style={styles.checkoutTotal}>₹{total.toLocaleString('en-IN')}</Text></View><Pressable style={styles.checkout} onPress={() => Alert.alert('Demo Checkout', 'No payment gateway is connected.')}><Text style={styles.checkoutText}>Proceed to Checkout</Text></Pressable></View>}
      <BottomTabs />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, header: { height: 108, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 44, flexDirection: 'row', alignItems: 'center' }, back: { width: 38, height: 38, borderRadius: 11, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, title: { color: Colors.text, fontSize: 20, fontWeight: '800' }, count: { color: Colors.muted, fontSize: 11, marginTop: 2 },
  scroll: { padding: 16, paddingBottom: 170 }, item: { height: 150, backgroundColor: '#fff', borderRadius: 15, marginBottom: 12, flexDirection: 'row', padding: 9, borderWidth: 1, borderColor: '#EEF2F7' }, image: { width: 112, height: 132, borderRadius: 10, backgroundColor: '#EDF2F7' }, itemCopy: { flex: 1, paddingHorizontal: 10 }, brand: { color: Colors.muted, fontSize: 9, fontWeight: '800', textTransform: 'uppercase' }, name: { color: Colors.text, fontSize: 12, fontWeight: '800', lineHeight: 17, marginTop: 3 }, price: { color: Colors.primary, fontSize: 15, fontWeight: '900', marginTop: 6 }, save: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 9 }, saveText: { color: Colors.primary, fontSize: 10, fontWeight: '700' },
  itemActions: { justifyContent: 'space-between', alignItems: 'flex-end' }, remove: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' }, quantity: { height: 34, width: 94, borderRadius: 9, backgroundColor: Colors.background, flexDirection: 'row', alignItems: 'center' }, qtyButton: { width: 30, height: 34, alignItems: 'center', justifyContent: 'center' }, qtyText: { width: 34, textAlign: 'center', color: Colors.text, fontWeight: '800', fontSize: 12 },
  coupon: { height: 54, borderRadius: 13, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginTop: 4 }, couponInput: { flex: 1, color: Colors.text, marginHorizontal: 8 }, apply: { height: 34, borderRadius: 8, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 }, applyText: { color: '#fff', fontSize: 11, fontWeight: '800' }, couponMessage: { fontSize: 11, marginTop: 7, marginLeft: 4 },
  summary: { backgroundColor: '#fff', borderRadius: 15, padding: 16, marginTop: 14 }, summaryTitle: { color: Colors.text, fontSize: 16, fontWeight: '800', marginBottom: 10 }, summaryRow: { height: 34, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, summaryLabel: { color: Colors.muted, fontSize: 13 }, summaryValue: { color: Colors.text, fontSize: 13, fontWeight: '700' }, totalRow: { height: 48, borderTopWidth: 1, borderTopColor: Colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }, totalLabel: { color: Colors.text, fontSize: 15, fontWeight: '800' }, totalValue: { color: Colors.primary, fontSize: 19, fontWeight: '900' },
  checkoutBar: { position: 'absolute', bottom: 74, left: 0, right: 0, height: 76, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: Colors.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, zIndex: 10 }, checkoutLabel: { color: Colors.muted, fontSize: 10 }, checkoutTotal: { color: Colors.primary, fontSize: 18, fontWeight: '900' }, checkout: { height: 48, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 }, checkoutText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  empty: { alignItems: 'center', paddingTop: 130 }, emptyIcon: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#EDF2F7', alignItems: 'center', justifyContent: 'center' }, emptyTitle: { color: Colors.text, fontSize: 18, fontWeight: '800', marginTop: 18 }, shop: { height: 48, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, marginTop: 18 }, shopText: { color: '#fff', fontWeight: '800' },
});
