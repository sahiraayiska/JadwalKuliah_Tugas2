import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import RingkasanMatkul from './screens/RingkasanMatkul';
import DaftarPertemuan from './screens/DaftarPertemuan';
import JadwalMingguan from './screens/JadwalMingguan';

// Daftar tab: setiap tab merepresentasikan satu halaman/teknik rendering
const TABS = [
  { key: 'ringkasan', label: 'Ringkasan', component: RingkasanMatkul },
  { key: 'pertemuan', label: 'Pertemuan', component: DaftarPertemuan },
  { key: 'jadwal', label: 'Jadwal', component: JadwalMingguan },
];

function MainApp() {
  const [activeTab, setActiveTab] = useState('ringkasan');
  // insets.bottom = tinggi area navigation bar/gesture bar HP (Android/iOS)
  const insets = useSafeAreaInsets();

  const ActiveComponent = TABS.find((tab) => tab.key === activeTab).component;

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        <ActiveComponent />
      </View>

      {/* Tab bar sederhana untuk berpindah antar 3 halaman.
          paddingBottom ditambah insets.bottom supaya tidak ketutup
          navigation bar / gesture bar HP. */}
      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.6}
            >
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F6F8',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E5E8EC',
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  tabLabelActive: {
    color: '#1F2937',
  },
});

