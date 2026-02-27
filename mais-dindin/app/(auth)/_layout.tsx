import { Stack, Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';

export default function AuthLayout() {
  const { user } = useAuthStore();

  // Se o usuário já estiver logado, redireciona ele para a Home das Tabs
  if (user) {
    return <Redirect href="/(tabs)" />;
  }

  // Oculta o cabeçalho padrão nas telas de auth (Login e Cadastro terão cabeçalho customizado)
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="cadastro" />
      {/* <Stack.Screen name="index" /> <- Será a tela de login no futuro */}
    </Stack>
  );
}
