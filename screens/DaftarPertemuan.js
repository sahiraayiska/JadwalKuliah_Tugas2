import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Card from '../components/Card';
import { daftarPertemuan } from '../data/data';

// HALAMAN B — Daftar Pertemuan
// Menggunakan FlatList dengan keempat props wajib:
// keyExtractor, ItemSeparatorComponent, ListHeaderComponent, ListEmptyComponent

export default function DaftarPertemuan() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      </View>

      <FlatList
        data={daftarPertemuan}
        // 1. keyExtractor — menghasilkan key unik per item pertemuan
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            title={`${item.matkul} — Pertemuan ${item.pertemuanKe}`}
            subtitle={`${item.topik} · ${item.tanggal}`}
          />
        )}
        // 2. ItemSeparatorComponent — pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // 3. ListHeaderComponent — judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
            <Text style={styles.listHeaderSubtitle}>
              Total {daftarPertemuan.length} pertemuan · Semester Ganjil
            </Text>
          </View>
        )}
        // 4. ListEmptyComponent — tampilan jika data pertemuan kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E8EC',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  listHeaderTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  listHeaderSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E8EC',
    marginHorizontal: 16,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
});
