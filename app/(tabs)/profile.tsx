import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { halls } from '../../constants/data';
import { useProgressStore } from '../../store/progressStore';

export default function ProfileScreen() {
  const { completedHalls, resetProgress, getCompletedCount } = useProgressStore();

  const totalHalls = halls.length;
  const progress = totalHalls > 0 ? Math.round((getCompletedCount() / totalHalls) * 100) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient
        colors={['#111827', '#1f2937', '#2b1f14']}
        style={styles.header}
      >
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={34} color="#d8b15a" />
        </View>

        <Text style={styles.title}>Профиль посетителя</Text>
        <Text style={styles.subtitle}>Ваш музейный путь и достижения</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completedHalls.length}</Text>
            <Text style={styles.statLabel}>залов пройдено</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>{progress}%</Text>
            <Text style={styles.statLabel}>прогресс</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Статус</Text>
        <View style={styles.statusCard}>
          <MaterialIcons name="verified" size={24} color="#c8a75a" />
          <View style={styles.statusTextBlock}>
            <Text style={styles.statusTitle}>Исследователь музея</Text>
            <Text style={styles.statusText}>
              Продолжайте проходить залы и открывайте новые экспозиции.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Пройденные залы</Text>

        {completedHalls.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Пока ни один зал не пройден</Text>
          </View>
        ) : (
          completedHalls.map((id) => {
            const hall = halls.find((h) => h.id === id);

            return (
              <View key={id} style={styles.hallRow}>
                <MaterialIcons name="check-circle" size={22} color="#27ae60" />
                <Text style={styles.hallText}>{hall?.title}</Text>
              </View>
            );
          })
        )}
      </View>

      <Pressable onPress={resetProgress} style={styles.resetButton}>
        <Text style={styles.resetButtonText}>Сбросить прогресс</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3ede3',
  },
  content: {
    paddingBottom: 28,
  },
  header: {
    paddingTop: 64,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 18,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#fff7e8',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#e8dcc7',
    fontSize: 15,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  statValue: {
    color: '#fff7e8',
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    color: '#e8dcc7',
    fontSize: 12,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  sectionTitle: {
    color: '#20160e',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  statusCard: {
    backgroundColor: '#fffaf2',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#eadfcd',
  },
  statusTextBlock: {
    flex: 1,
  },
  statusTitle: {
    color: '#20160e',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  statusText: {
    color: '#64594d',
    fontSize: 14,
    lineHeight: 20,
  },
  emptyCard: {
    backgroundColor: '#fffaf2',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#eadfcd',
  },
  emptyText: {
    color: '#8a7d6e',
    fontSize: 14,
  },
  hallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffaf2',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    gap: 10,
    borderWidth: 1,
    borderColor: '#eadfcd',
  },
  hallText: {
    color: '#20160e',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  resetButton: {
    marginHorizontal: 16,
    marginTop: 4,
    backgroundColor: '#2b1f14',
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff7e8',
    fontWeight: '800',
    fontSize: 15,
  },
});