import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const [items, setItems] = useState<NotificationItem[]>([
    { id: '1', title: 'Vehicle License', message: 'Your license has been renewed successfully.', date: 'Just now', read: false },
    { id: '2', title: 'DS Appointment', message: 'Appointment confirmed for 2025-08-12 10:00 AM.', date: '2h ago', read: false },
    { id: '3', title: 'Traffic Fines', message: 'Payment received for TF-2024-002.', date: '1d ago', read: true },
  ]);

  const markAllRead = () => {
    setItems(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Notifications" />
        <TouchableOpacity style={styles.markAllButton} onPress={markAllRead}><Text style={styles.markAll}>Mark all</Text></TouchableOpacity>

        <View style={styles.list}>
          {items.map(n => (
            <View key={n.id} style={[styles.item, !n.read && styles.itemUnread]}>
              <View style={styles.bullet}><Text style={styles.bulletText}>{n.read ? '•' : '●'}</Text></View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{n.title}</Text>
                <Text style={styles.itemMessage}>{n.message}</Text>
                <Text style={styles.itemDate}>{n.date}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { paddingBottom: 24 },
  markAllButton: { alignSelf: 'flex-end', marginRight: 16, marginBottom: 8 },
  markAll: { fontSize: 14, color: '#28A745', fontWeight: '500' },
  list: { backgroundColor: '#FFFFFF', margin: 16, borderRadius: 12, borderWidth: 1, borderColor: '#D9D9D9' },
  item: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#D9D9D9' },
  itemUnread: { backgroundColor: '#F8F8F8' },
  bullet: { width: 24, alignItems: 'center' },
  bulletText: { fontSize: 18, color: '#28A745' },
  itemInfo: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '600', color: '#000000', marginBottom: 4 },
  itemMessage: { fontSize: 13, color: '#333333', marginBottom: 6 },
  itemDate: { fontSize: 12, color: '#666666' },
});

export default NotificationsScreen;

