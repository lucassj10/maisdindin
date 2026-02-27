import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/services/firebase/firebaseConfig';
import { useAuthStore } from '@/store/authStore';

export default function CadastroScreen() {
  const router = useRouter();
  const { setUser, setLoading, isLoading } = useAuthStore();

  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');

  const handleCadastro = async () => {
    // 1. Validação básica vazia
    if (!nome || !apelido || !telefone || !email || !senha || !confirmaSenha) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos para criar sua conta.');
      return;
    }

    // 2. Validação simples de senhas
    if (senha !== confirmaSenha) {
      Alert.alert('Atenção', 'As senhas digitadas não coincidem. Verifique e tente novamente.');
      return;
    }

    setLoading(true);

    try {
      // 3. Cria o usuário focado apenas no Auth (Gera UID seguro no Firebase)
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // 4. Prepara o objeto de dados que vai para o Banco de Dados (Firestore)
      const userData = {
        uid: user.uid,
        nome,
        apelido,
        telefone,
        email,
        createdAt: serverTimestamp(),
      };

      // 5. Salva na Coleção users usando OBRIGATORIAMENTE o mesmo UID do auth
      await setDoc(doc(db, 'users', user.uid), userData);

      // 6. Atualiza estado deslogado local e manda para as rotas autenticadas (Tabs)
      setUser(userData as any);
      router.replace('/(tabs)');
      
    } catch (error: any) {
      // Tratamento genérico inicial de erro em português
      console.error("Cadastro erro:", error);
      let errorMessage = 'Ocorreu um erro ao criar sua conta. Tente novamente mais tarde.';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este e-mail já está cadastrado em nossa base.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'A senha informada é muito fraca. Tente uma senha com 6 ou mais caracteres.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'O e-mail digitado não é válido.';
      }

      Alert.alert('Erro no Cadastro', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Crie sua Conta</Text>
        <Text style={styles.subtitle}>E comece a simplificar sua vida financeira com o MaisDindin!</Text>
        
        <Text style={styles.label}>Nome Completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: João da Silva"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Como prefere ser chamado(a)?</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Jojo"
          value={apelido}
          onChangeText={setApelido}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
          style={styles.input}
          placeholder="(11) 99999-9999"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="seu@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={styles.row}>
          <View style={styles.halfInputContainer}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder="******"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>
          <View style={styles.halfInputContainer}>
            <Text style={styles.label}>Confirmação</Text>
            <TextInput
              style={styles.input}
              placeholder="******"
              value={confirmaSenha}
              onChangeText={setConfirmaSenha}
              secureTextEntry
            />
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCadastro} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Criar Conta</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
          <Text style={styles.linkText}>Já tem uma conta? Entrar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
    lineHeight: 22,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fafafa',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputContainer: {
    width: '48%',
  },
  button: {
    backgroundColor: '#10b981', // Verde Esmeralda
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  linkText: {
    color: '#10b981',
    textAlign: 'center',
    marginTop: 24,
    fontSize: 16,
    fontWeight: '600',
  },
});
