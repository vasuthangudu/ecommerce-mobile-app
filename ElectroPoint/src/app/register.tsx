import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';

export default function RegisterScreen() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');

  const submit = () => {
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.mobile.length < 10) {
      setError('Please complete all details with a valid email and mobile number.');
      return;
    }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (!terms) { setError('Please accept the Terms and Conditions.'); return; }
    setError('');
    router.replace('/login');
  };

  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Pressable style={styles.back} onPress={() => router.back()}><Ionicons name="arrow-back" size={22} color={Colors.primary} /></Pressable>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join VOLTORA and start shopping</Text>
      {[
        ['name', 'Full Name', 'person-outline', 'Enter your full name'],
        ['email', 'Email Address', 'mail-outline', 'you@example.com'],
        ['mobile', 'Mobile Number', 'call-outline', '+91 98765 43210'],
        ['password', 'Password', 'lock-closed-outline', 'Create a password'],
        ['confirm', 'Confirm Password', 'shield-checkmark-outline', 'Repeat your password'],
      ].map(([key, label, icon, placeholder]) => (
        <View style={styles.field} key={key}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.inputWrap}>
            <Ionicons name={icon as any} size={19} color={Colors.muted} />
            <TextInput value={form[key as keyof typeof form]} onChangeText={(value) => set(key as keyof typeof form, value)} placeholder={placeholder} placeholderTextColor="#A0AEC0" secureTextEntry={(key === 'password' || key === 'confirm') && !show} style={styles.input} keyboardType={key === 'mobile' ? 'phone-pad' : key === 'email' ? 'email-address' : 'default'} autoCapitalize="none" />
            {(key === 'password' || key === 'confirm') && <Pressable onPress={() => setShow(!show)}><Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.muted} /></Pressable>}
          </View>
        </View>
      ))}
      <Pressable style={styles.terms} onPress={() => setTerms(!terms)}>
        <View style={[styles.checkbox, terms && styles.checked]}>{terms && <Ionicons name="checkmark" size={13} color="#fff" />}</View>
        <Text style={styles.termText}>I agree to the <Text style={styles.link}>Terms & Conditions</Text></Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.primary} onPress={submit}><Text style={styles.primaryText}>Create Account</Text></Pressable>
      <Pressable style={styles.loginRow} onPress={() => router.replace('/login')}><Text style={styles.termText}>Already have an account? </Text><Text style={styles.link}>Login</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, content: { padding: 24, paddingTop: 50, paddingBottom: 100 },
  back: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 22 },
  title: { color: Colors.text, fontSize: 28, fontWeight: '800' }, subtitle: { color: Colors.muted, marginTop: 6, marginBottom: 24 },
  field: { marginBottom: 14 }, label: { color: Colors.text, fontSize: 13, fontWeight: '700', marginBottom: 7 },
  inputWrap: { height: 52, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, gap: 8 },
  input: { flex: 1, color: Colors.text, fontSize: 14 },
  terms: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 10 },
  checkbox: { width: 18, height: 18, borderRadius: 5, borderWidth: 1.5, borderColor: '#B7C1CE', marginRight: 8, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: Colors.primary, borderColor: Colors.primary }, termText: { color: Colors.muted, fontSize: 13 }, link: { color: Colors.primary, fontWeight: '800' },
  error: { color: Colors.error, fontSize: 12, marginBottom: 10 }, primary: { height: 56, borderRadius: 14, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' }, loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 22 },
});
