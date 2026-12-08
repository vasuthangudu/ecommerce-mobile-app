import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useApp } from '@/store/AppContext';

export default function LoginScreen() {
  const { setUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const login = () => {
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address';
    if (password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    if (Object.keys(next).length) return;
    setUser({ name: 'Arjun Sharma', email });
    router.replace('/home');
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.logoRow}><View style={styles.logo}><Ionicons name="flash" size={30} color={Colors.secondary} /></View><Text style={styles.brand}>VOLTORA</Text></View>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to power your next project</Text>
      <View style={styles.field}>
        <Text style={styles.label}>Email Address</Text>
        <View style={[styles.inputWrap, errors.email && styles.inputError]}><Ionicons name="mail-outline" size={19} color={Colors.muted} /><TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#A0AEC0" style={styles.input} keyboardType="email-address" autoCapitalize="none" /></View>
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <View style={[styles.inputWrap, errors.password && styles.inputError]}><Ionicons name="lock-closed-outline" size={19} color={Colors.muted} /><TextInput value={password} onChangeText={setPassword} placeholder="Enter your password" placeholderTextColor="#A0AEC0" style={styles.input} secureTextEntry={!show} /><Pressable onPress={() => setShow(!show)}><Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.muted} /></Pressable></View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      </View>
      <View style={styles.options}><Pressable style={styles.remember} onPress={() => setRemember(!remember)}><View style={[styles.checkbox, remember && styles.checked]}>{remember && <Ionicons name="checkmark" size={13} color="#fff" />}</View><Text style={styles.optionText}>Remember me</Text></Pressable><Pressable onPress={() => Alert.alert('Password reset', 'A reset link will be sent in the connected app.')}><Text style={styles.link}>Forgot Password?</Text></Pressable></View>
      <Pressable style={styles.primary} onPress={login}><Text style={styles.primaryText}>Login</Text></Pressable>
      <Pressable style={styles.guest} onPress={() => router.replace('/home')}><Text style={styles.guestText}>Continue as Guest</Text></Pressable>
      <View style={styles.divider}><View style={styles.line} /><Text style={styles.dividerText}>or continue with</Text><View style={styles.line} /></View>
      <View style={styles.socialRow}><Pressable style={styles.social}><Ionicons name="logo-google" size={21} color={Colors.text} /></Pressable><Pressable style={styles.social}><Ionicons name="logo-facebook" size={21} color="#1877F2" /></Pressable><Pressable style={styles.social}><Ionicons name="logo-apple" size={22} color={Colors.text} /></Pressable></View>
      <Pressable style={styles.registerRow} onPress={() => router.push('/register')}><Text style={styles.optionText}>New to VOLTORA? </Text><Text style={styles.link}>Create Account</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 70, paddingBottom: 100 },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 34 },
  logo: { width: 48, height: 48, borderRadius: 14, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  brand: { color: Colors.primary, fontWeight: '900', fontSize: 22, letterSpacing: 3, marginLeft: 10 },
  title: { color: Colors.text, fontSize: 30, fontWeight: '800' },
  subtitle: { color: Colors.muted, marginTop: 6, marginBottom: 28 },
  field: { marginBottom: 17 },
  label: { color: Colors.text, fontSize: 13, fontWeight: '700', marginBottom: 8 },
  inputWrap: { height: 54, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 9 },
  inputError: { borderColor: Colors.error },
  input: { flex: 1, color: Colors.text, fontSize: 14 },
  error: { color: Colors.error, fontSize: 11, marginTop: 5 },
  options: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  remember: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: 18, height: 18, borderRadius: 5, borderWidth: 1.5, borderColor: '#B7C1CE', marginRight: 8, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  optionText: { color: Colors.muted, fontSize: 13 },
  link: { color: Colors.primary, fontWeight: '800', fontSize: 13 },
  primary: { height: 56, borderRadius: 14, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  guest: { height: 50, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  guestText: { color: Colors.primary, fontWeight: '700' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  line: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { color: Colors.muted, fontSize: 12, marginHorizontal: 12 },
  socialRow: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  social: { width: 58, height: 48, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  registerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});
