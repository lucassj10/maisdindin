---
description: Guia central e passo a passo para criar o fluxo de login de usuários no app MaisDindin
---

O fluxo de Login no aplicativo MaisDindin é responsável por autenticar o usuário via Firebase Auth, buscar seus dados consolidados no Firestore e persistir essa sessão no estado global (Zustand).

## Passos para Execução:

1. **Atualização do Estado (Zustand)**
   - O `store/authStore.ts` já possui a estrutura, mas precisaremos garantir que durante o login, os dados completos do Firestore (apelido, telefone, etc.) sejam injetados na store, já que o Firebase Auth retorna apenas o básico (uid, email).

2. **Interface de Login (`app/(auth)/login.tsx`)**
   - Deve conter os campos:
     - **E-mail** (teclado `email-address`, `autoCapitalize="none"`)
     - **Senha** (`secureTextEntry`)
   - Botão primário para "Entrar".
   - Link secundário: "Esqueceu a senha?".
   - Link terciário (ou no rodapé): "Ainda não tem conta? Cadastre-se".

3. **Integração de Autenticação (Firebase)**
   - Utilizar o método `signInWithEmailAndPassword(auth, email, senha)` do Firebase.
   - Após sucesso, extrair o `user.uid`.
   - Executar uma busca `getDoc(doc(db, 'users', uid))` para trazer nome, apelido e telefone.
   - Salvar tudo no Zustand chamando `setUser(userData)`.

4. **Tratamento e UX**
   - Atrelar uma flag `isLoading` no botão para feedbacks visuais.
   - Capturar erros comuns de login:
     - `auth/user-not-found` -> "Usuário não encontrado."
     - `auth/wrong-password` -> "Senha incorreta."
     - `auth/invalid-credential` -> "Credenciais inválidas."
   - Após o sucesso, redirecionar o usuário para a interface protegida com `router.replace('/(tabs)')`.
