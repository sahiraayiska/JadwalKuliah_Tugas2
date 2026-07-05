import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Card from '../components/Card';
import { daftarMatkul } from '../data/data';

// HALAMAN A — Ringkasan Mata Kuliah
// Menggunakan .map() pada array statis (daftarMatkul)
// Setiap item menampilkan: nama matkul, kode, jumlah SKS, dosen pengampu
export default function RingkasanMatkul() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
      </View>

      <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {daftarMatkul.map((matkul) => (
          // key unik wajib ada di setiap item yang dirender oleh .map()
          <Card
            key={matkul.id}
            title={matkul.nama}
            subtitle={`${matkul.kode} · ${matkul.sks} SKS · ${matkul.dosen}`}
          />
        ))}
      </ScrollView>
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
});
