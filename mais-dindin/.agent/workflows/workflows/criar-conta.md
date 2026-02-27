---
description: Guia central e passo a passo para criar o fluxo de registro e sincronia de UID no MaisDindin
---

O fluxo de Criação de Conta no aplicativo MaisDindin segue uma arquitetura rígida de sincronia entre o Autenticador (Firebase Auth) e o Banco de Dados (Firestore), garantindo a unicidade dos usuários.

## Passos para Execução:

1. **Estrutura de Estado (Zustand)**
   - Criar `store/authStore.ts`.
   - Implementar método `signUp` que receba e trafegue os parâmetros: Nome Completo, Apelido, Telefone, e-mail e Senha.

2. **Criação do UID (Firebase Sync)**
   - Consumir internalmente `createUserWithEmailAndPassword`.
   - Captar o `user.uid` retornado pela Promise.
   - Forçar o documento público do usuário no Firebase Database a ter exatamente essa ID via `setDoc(doc(db, 'users', uid), {...})`.

3. **Arquitetura Visual (Expo Router)**
   - Gerar `app/(auth)/_layout.tsx` ocultando os cabeçalhos padrão do OS para dar espaço a um visual imersivo.

4. **Interface de Cadastro (`app/(auth)/cadastro.tsx`)**
   - Aplicar os TextInputs com seus devidos teclados (teclado de email no input de email, type numérico no telefone).
   - O campo de apelido deve possuir a label de convite: "Como prefere ser chamado(a)?"
   - Senhas devem ser ofuscadas com botões toggle (olhinho) e possuírem verificação dupla (Senha vs Confirmação de Senha).
5. **Tratamento e UX**
   - Fornecer links claros de atalho para a rota de Login.
   - Tratar e converter erros da API de inglês para português (como "auth/email-already-in-use").
