import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* ВАЖНО: добавить tabs */}
      <Stack.Screen name="(tabs)" />

      <Stack.Screen 
        name="quest/[id]" 
        options={{ headerShown: true, title: 'Квест' }} 
      />

      <Stack.Screen 
        name="certificate/index" 
        options={{ headerShown: true, title: 'Сертификат' }} 
      />
    </Stack>
  );
}