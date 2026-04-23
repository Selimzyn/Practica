import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { halls } from '../../constants/data';
import { useProgressStore } from '../../store/progressStore';

export default function HomeScreen() {
  const router = useRouter();
  const { isHallCompleted, getCompletedCount } = useProgressStore();

  const totalHalls = halls.length;
  const completedCount = getCompletedCount();
  const progress = totalHalls > 0 ? completedCount / totalHalls : 0;

  const renderHallCard = ({ item }: { item: any }) => {
    const completed = isHallCompleted(item.id);

    return (
      <Pressable
        onPress={() => router.push(`/quest/${item.id}`)}
        style={({ pressed }) => [
          styles.cardWrap,
          pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
        ]}
      >
        <View style={[styles.card, completed && styles.cardCompleted]}>
          <View style={styles.cardTopRow}>
            <View style={[styles.iconCircle, completed && styles.iconCircleCompleted]}>
              <Ionicons
                name={completed ? 'checkmark-done' : 'library-outline'}
                size={24}
                color={completed ? '#8a6a21' : '#c8a75a'}
              />
            </View>

            <View style={[styles.badge, completed ? styles.badgeDone : styles.badgeOpen]}>
              <Text style={styles.badgeText}>
                {completed ? 'Пройден' : 'Открыт'}
              </Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardDescription}>{item.description}</Text>

          <View style={styles.cardBottomRow}>
            <Text style={styles.cardStatus}>
              {completed ? 'Вы уже исследовали этот зал' : 'Нажмите, чтобы начать'}
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#8a8a8a" />
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={halls}
      keyExtractor={(item) => item.id}
      renderItem={renderHallCard}
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <LinearGradient
          colors={['#111827', '#1f2937', '#2b1f14']}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.kicker}>Музейный квест</Text>
              <Text style={styles.title}>Путешествие по залам</Text>
            </View>

            <View style={styles.museumMark}>
              <Ionicons name="business-outline" size={22} color="#fff4d6" />
            </View>
          </View>

          <Text style={styles.subtitle}>
            Исследуйте экспозиции, отвечайте на вопросы и открывайте новые залы.
          </Text>

          <View style={styles.progressBlock}>
            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Прогресс</Text>
              <Text style={styles.progressValue}>
                {completedCount} / {totalHalls}
              </Text>
            </View>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            </View>
          </View>
        </LinearGradient>
      }
      ListFooterComponent={
        <View style={styles.footer}>
          <Pressable
            onPress={() => router.push('/certificate')}
            style={({ pressed }) => [
              styles.certificateButton,
              pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] },
            ]}
          >
            <LinearGradient
              colors={['#d8b15a', '#b8892e']}
              style={styles.certificateGradient}
            >
              <Ionicons name="medal-outline" size={20} color="#241a08" />
              <Text style={styles.certificateText}>Открыть сертификат</Text>
            </LinearGradient>
          </Pressable>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f3ede3',
    paddingBottom: 28,
  },
  header: {
    paddingTop: 64,
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 18,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  kicker: {
    color: '#d8b15a',
    fontSize: 13,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#fff7e8',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
    maxWidth: 260,
  },
  subtitle: {
    color: '#e8dcc7',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },
  museumMark: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBlock: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    color: '#f7e8c3',
    fontSize: 13,
  },
  progressValue: {
    color: '#fff7e8',
    fontSize: 13,
    fontWeight: '700',
  },
  progressBar: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#d8b15a',
  },
  cardWrap: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#fffaf2',
    borderRadius: 22,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
    borderWidth: 1,
    borderColor: '#eadfcd',
  },
  cardCompleted: {
    borderColor: '#d8b15a',
    backgroundColor: '#fff7e7',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#f4ead6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleCompleted: {
    backgroundColor: '#f5e5b8',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeDone: {
    backgroundColor: '#efe0b8',
  },
  badgeOpen: {
    backgroundColor: '#e9edf3',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5a4a2a',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#20160e',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: '#64594d',
    marginBottom: 16,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardStatus: {
    fontSize: 13,
    color: '#8a7d6e',
    flex: 1,
    paddingRight: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  certificateButton: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  certificateGradient: {
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  certificateText: {
    color: '#241a08',
    fontWeight: '800',
    fontSize: 15,
  },
});