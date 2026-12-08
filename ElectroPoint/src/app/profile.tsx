import React, { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/colors';
import { useApp } from '@/store/AppContext';
import { BottomTabs } from '@/components/BottomTabs';

export default function ProfileScreen() {
  const { profile, setProfile, setUser, user } = useApp();
  const [editOpen, setEditOpen] = useState(false);
  const [draft, setDraft] = useState(profile);
  const sections = [
    ['cube-outline', 'My Orders', 'Track and manage orders'],
    ['location-outline', 'My Addresses', '2 saved addresses'],
    ['heart-outline', 'Wishlist', 'View saved products'],
    ['notifications-outline', 'Notifications', 'Offers and updates'],
  ];

  const openSection = (label: string) => {
    if (label === 'Wishlist') router.push('/wishlist');
    else Alert.alert(label, `${label} information is available in this frontend demo.`);
  };
  const saveProfile = () => { setProfile(draft); setEditOpen(false); };
  const logout = () => { setUser(null); router.replace('/login'); };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}><Text style={styles.headerTitle}>Profile</Text><Pressable style={styles.notification}><Ionicons name="notifications-outline" size={21} color={Colors.primary} /></Pressable></View>
        <View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>{(user?.name || profile.name).split(' ').map((word) => word[0]).join('').slice(0, 2)}</Text></View><View style={styles.profileCopy}><Text style={styles.name}>{user?.name || profile.name}</Text><Text style={styles.detail}>{user?.email || profile.email}</Text><Text style={styles.detail}>{profile.mobile}</Text></View><Pressable style={styles.edit} onPress={() => { setDraft(profile); setEditOpen(true); }}><Ionicons name="create-outline" size={17} color={Colors.primary} /></Pressable></View>
        <View style={styles.section}>{sections.map(([icon, label, detail]) => <Pressable key={label} style={styles.row} onPress={() => openSection(label)}><View style={styles.rowIcon}><Ionicons name={icon as any} size={19} color={Colors.primary} /></View><View style={styles.rowCopy}><Text style={styles.rowTitle}>{label}</Text><Text style={styles.rowDetail}>{detail}</Text></View><Ionicons name="chevron-forward" size={17} color={Colors.muted} /></Pressable>)}</View>
        <View style={styles.section}>{[
          ['help-circle-outline', 'Help & Support'], ['information-circle-outline', 'About VOLTORA'], ['document-text-outline', 'Privacy Policy'], ['shield-checkmark-outline', 'Terms & Conditions'],
        ].map(([icon, label]) => <Pressable key={label} style={styles.row} onPress={() => Alert.alert(label, 'This local demo opens no external screen.')}><View style={styles.rowIcon}><Ionicons name={icon as any} size={19} color={Colors.primary} /></View><Text style={[styles.rowTitle, { flex: 1 }]}>{label}</Text><Ionicons name="chevron-forward" size={17} color={Colors.muted} /></Pressable>)}</View>
        <Pressable style={styles.logout} onPress={logout}><Ionicons name="log-out-outline" size={19} color={Colors.error} /><Text style={styles.logoutText}>Logout</Text></Pressable>
      </ScrollView>
      <BottomTabs />
      <Modal visible={editOpen} transparent animationType="fade" onRequestClose={() => setEditOpen(false)}><Pressable style={styles.overlay} onPress={() => setEditOpen(false)}><Pressable style={styles.sheet} onPress={() => undefined}><Text style={styles.sheetTitle}>Edit Profile</Text>{[
        ['name', 'Full Name'], ['email', 'Email Address'], ['mobile', 'Mobile Number'],
      ].map(([key, label]) => <View key={key} style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput value={draft[key as keyof typeof draft]} onChangeText={(value) => setDraft((current) => ({ ...current, [key]: value }))} style={styles.input} /></View>)}<Pressable style={styles.save} onPress={saveProfile}><Text style={styles.saveText}>Save Changes</Text></Pressable></Pressable></Pressable></Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: Colors.background }, scroll: { paddingBottom: 96 }, header: { height: 108, backgroundColor: '#fff', paddingTop: 48, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, headerTitle: { color: Colors.text, fontSize: 22, fontWeight: '800' }, notification: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' },
  profileCard: { marginHorizontal: 16, marginTop: 16, height: 112, borderRadius: 16, backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 }, avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }, avatarText: { color: Colors.primary, fontSize: 22, fontWeight: '900' }, profileCopy: { flex: 1, marginLeft: 12 }, name: { color: '#fff', fontSize: 17, fontWeight: '800' }, detail: { color: '#CBD5E1', fontSize: 11, marginTop: 4 }, edit: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  section: { marginHorizontal: 16, marginTop: 14, backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden' }, row: { height: 66, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' }, rowIcon: { width: 38, height: 38, borderRadius: 11, backgroundColor: '#EDF3F8', alignItems: 'center', justifyContent: 'center', marginRight: 10 }, rowCopy: { flex: 1 }, rowTitle: { color: Colors.text, fontSize: 13, fontWeight: '800' }, rowDetail: { color: Colors.muted, fontSize: 10, marginTop: 3 },
  logout: { height: 54, marginHorizontal: 16, marginTop: 14, borderRadius: 13, backgroundColor: '#FFF1F2', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 }, logoutText: { color: Colors.error, fontWeight: '800' },
  overlay: { flex: 1, backgroundColor: 'rgba(23,43,77,0.35)', justifyContent: 'center', padding: 20 }, sheet: { backgroundColor: '#fff', borderRadius: 20, padding: 18 }, sheetTitle: { color: Colors.text, fontSize: 20, fontWeight: '800', marginBottom: 12 }, field: { marginTop: 8 }, fieldLabel: { color: Colors.text, fontSize: 12, fontWeight: '700', marginBottom: 6 }, input: { height: 48, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 12, color: Colors.text }, save: { height: 50, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 18 }, saveText: { color: '#fff', fontWeight: '800' },
});
