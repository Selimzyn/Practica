import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { halls } from '../../constants/data';
import { questions } from '../../constants/questions';
import { useProgressStore } from '../../store/progressStore';

export default function QuestScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const router = useRouter();
  const { completeHall, isHallCompleted } = useProgressStore();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const hall = halls.find((h) => h.id === id);
  const hallQuestions = useMemo(() => questions.filter((q) => q.hallId === id), [id]);
  const currentQuestion = hallQuestions[currentQuestionIndex];
  const isCompleted = id ? isHallCompleted(id) : false;

  useEffect(() => {
    if (isCompleted) {
      Alert.alert('Уже пройдено', 'Вы уже успешно прошли этот зал!', [
        { text: 'На главную', onPress: () => router.push('/(tabs)') },
      ]);
    }
  }, [isCompleted, router]);

  if (!hall) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Зал не найден</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Назад</Text>
        </Pressable>
      </View>
    );
  }

  if (hallQuestions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Вопросы для этого зала не найдены</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Назад</Text>
        </Pressable>
      </View>
    );
  }

  if (isCompleted) {
    return (
      <View style={styles.center}>
        <Ionicons name="trophy-outline" size={72} color="#c8a75a" />
        <Text style={styles.completedTitle}>Зал пройден!</Text>
        <Text style={styles.completedText}>Вы успешно прошли «{hall.title}»</Text>
        <Pressable style={styles.homeButton} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.homeButtonText}>На главную</Text>
        </Pressable>
      </View>
    );
  }

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
      Alert.alert('Верно!', 'Отличная работа!');
    } else {
      Alert.alert('Неверно', `Правильный ответ: ${currentQuestion.correctAnswer}`);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 < hallQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      const percentage = Math.round((score / hallQuestions.length) * 100);
      if (id) completeHall(id);

      Alert.alert(
        'Поздравляем!',
        `Вы прошли «${hall.title}»!\n\nПравильных ответов: ${score} из ${hallQuestions.length}\nРезультат: ${percentage}%`,
        [{ text: 'На главную', onPress: () => router.push('/(tabs)') }]
      );
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <LinearGradient colors={['#111827', '#2b1f14']} style={styles.header}>
        <Text style={styles.hallName}>{hall.title}</Text>
        <Text style={styles.progress}>
          Вопрос {currentQuestionIndex + 1} из {hallQuestions.length}
        </Text>
        <Text style={styles.score}>⭐ Счет: {score}</Text>
      </LinearGradient>

      <View style={styles.card}>
        <Text style={styles.question}>{currentQuestion.text}</Text>
      </View>

      <View style={styles.options}>
        {currentQuestion.options.map((option, index) => {
          let optionStyle = styles.option;
          let optionTextStyle = styles.optionText;

          if (isAnswered) {
            if (option === currentQuestion.correctAnswer) {
              optionStyle = { ...styles.option, ...styles.correctOption };
              optionTextStyle = { ...styles.optionText, ...styles.correctOptionText };
            } else if (option === selectedAnswer) {
              optionStyle = { ...styles.option, ...styles.wrongOption };
              optionTextStyle = { ...styles.optionText, ...styles.wrongOptionText };
            }
          }

          return (
            <Pressable
              key={index}
              style={({ pressed }) => [
                optionStyle,
                pressed && !isAnswered && { opacity: 0.92, transform: [{ scale: 0.99 }] },
              ]}
              onPress={() => handleAnswer(option)}
              disabled={isAnswered}
            >
              <Text style={optionTextStyle}>
                {String.fromCharCode(65 + index)}. {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {isAnswered && (
        <Pressable style={styles.nextButton} onPress={nextQuestion}>
          <Text style={styles.nextButtonText}>
            {currentQuestionIndex + 1 === hallQuestions.length
              ? 'Завершить квест'
              : 'Следующий вопрос'}
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3ede3' },
  header: {
    paddingTop: 64,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 18,
  },
  hallName: { color: '#fff7e8', fontSize: 25, fontWeight: '900', marginBottom: 8 },
  progress: { color: '#e8dcc7', fontSize: 14, marginBottom: 4 },
  score: { color: '#f7d77a', fontSize: 14, fontWeight: '800' },
  card: {
    backgroundColor: '#fffaf2',
    marginHorizontal: 16,
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#eadfcd',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
    marginBottom: 16,
  },
  question: { fontSize: 18, fontWeight: '800', lineHeight: 27, color: '#20160e' },
  options: { paddingHorizontal: 16, gap: 12 },
  option: {
    backgroundColor: '#fffaf2',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#eadfcd',
  },
  optionText: { fontSize: 15, color: '#333' },
  correctOption: { backgroundColor: '#2ecc71', borderColor: '#27ae60' },
  correctOptionText: { color: '#fff', fontWeight: '800' },
  wrongOption: { backgroundColor: '#e74c3c', borderColor: '#c0392b' },
  wrongOptionText: { color: '#fff', fontWeight: '800' },
  nextButton: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: '#c8a75a',
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: 'center',
  },
  nextButtonText: { color: '#241a08', fontSize: 16, fontWeight: '900' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f3ede3' },
  errorText: { fontSize: 18, color: '#c0392b', marginBottom: 14, textAlign: 'center' },
  completedTitle: { fontSize: 24, color: '#20160e', fontWeight: '900', marginTop: 14 },
  completedText: { fontSize: 15, color: '#64594d', textAlign: 'center', marginTop: 8, marginBottom: 20 },
  homeButton: {
    backgroundColor: '#2b1f14',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
  },
  homeButtonText: { color: '#fff7e8', fontWeight: '900' },
  backButton: {
    backgroundColor: '#2b1f14',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
  },
  backButtonText: { color: '#fff7e8', fontWeight: '900' },
});