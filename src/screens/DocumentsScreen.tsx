import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

type DocumentItem = {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
};

const DocumentsScreen = () => {
  const navigation = useNavigation();
  const [filter, setFilter] = useState<'all' | 'certificates' | 'receipts'>('all');

  const documents: DocumentItem[] = [
    { id: '1', name: 'Birth Certificate - BC20250805.pdf', type: 'certificate', date: '2025-08-05', size: '245 KB' },
    { id: '2', name: 'Marriage Cert. - MC20250730.pdf', type: 'certificate', date: '2025-07-30', size: '198 KB' },
    { id: '3', name: 'Traffic Fine Receipt - TF-2024-002.pdf', type: 'receipt', date: '2025-07-20', size: '76 KB' },
  ];

  const filtered = documents.filter(d =>
    filter === 'all' ? true : filter === 'certificates' ? d.type === 'certificate' : d.type === 'receipt'
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Documents" />

        {/* Filters */}
        <View style={styles.filterRow}>
          {[
            { key: 'all', label: 'All' },
            { key: 'certificates', label: 'Certificates' },
            { key: 'receipts', label: 'Receipts' },
          ].map(item => (
            <TouchableOpacity
              key={item.key}
              style={[styles.filterChip, filter === (item.key as any) && styles.filterChipActive]}
              onPress={() => setFilter(item.key as any)}
            >
              <Text style={[styles.filterText, filter === (item.key as any) && styles.filterTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* List */}
        <View style={styles.list}>
          {filtered.map(doc => (
            <View key={doc.id} style={styles.item}>
              <View style={styles.itemIcon}><Text style={styles.itemIconText}>📄</Text></View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{doc.name}</Text>
                <Text style={styles.itemMeta}>{doc.date} • {doc.size}</Text>
              </View>
              <View style={styles.itemActions}>
                <TouchableOpacity style={styles.actionButton}><Text style={styles.actionText}>View</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.primary]}><Text style={[styles.actionText, styles.primaryText]}>Download</Text></TouchableOpacity>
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
  filterRow: { flexDirection: 'row', gap: 8, margin: 16 },
  filterChip: { borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12, backgroundColor: '#FFFFFF' },
  filterChipActive: { backgroundColor: '#000000', borderColor: '#000000' },
  filterText: { fontSize: 12, color: '#000000' },
  filterTextActive: { color: '#FFFFFF' },
  list: { backgroundColor: '#FFFFFF', marginHorizontal: 16, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#D9D9D9' },
  item: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#D9D9D9' },
  itemIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  itemIconText: { fontSize: 18 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '600', color: '#000000', marginBottom: 4 },
  itemMeta: { fontSize: 12, color: '#666666' },
  itemActions: { flexDirection: 'row', gap: 8 },
  actionButton: { borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#FFFFFF' },
  actionText: { fontSize: 12, color: '#000000' },
  primary: { backgroundColor: '#000000', borderColor: '#000000' },
  primaryText: { color: '#FFFFFF' },
});

export default DocumentsScreen;

