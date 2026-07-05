import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import Card from '../components/Card';
import { jadwalMingguan } from '../data/data';

// HALAMAN C — Jadwal per Hari
// Menggunakan SectionList, dikelompokkan berdasarkan hari.
// Header setiap seksi (nama hari) dibuat dengan gaya yang jelas berbeda dari item.
export default function JadwalMingguan() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
      </View>

      <Text style={styles.sectionLabel}>Jadwal Kuliah Mingguan</Text>

      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            title={item.matkul}
            subtitle={`${item.ruangan} · ${item.jam}`}
          />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        stickySectionHeadersEnabled={false}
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
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
  },
  // Gaya header seksi (nama hari) dibuat kontras: background gelap + huruf putih tebal
  // agar jelas berbeda secara visual dari item biasa (Card berwarna putih).
  sectionHeader: {
    backgroundColor: '#1F2937',
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 6,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
});
