---
description: Passos para a criação do fluxo de Login
---

# Workflow: Login

## Quando usar

Antes de implementar telas ou funções de autenticação e controle de sessão.

## Passos

### 1. Carregar contexto

- Ler `rules/auth/estados-usuario.md`
- Ler `rules/auth/login.md`

### 2. Login Manual

1. Exibir formulário: E-mail + Senha
2. Chamar `signInWithEmailAndPassword` (Firebase Auth)
3. Verificar estado do usuário no Firestore:
   - `CADASTRADO` → bloquear acesso, exibir tela de verificação de e-mail
   - `BLOQUEADO` → redirecionar para recuperação de senha
   - `ATIVO` → prosseguir
4. Persistir sessão via expo-secure-store
5. Redirecionar para Home

### 3. Login via Google

1. Iniciar fluxo OAuth com provider Google
2. Autenticar no Firebase
3. Verificar estado no Firestore (seguir mesma lógica do login manual)
4. Se for primeiro acesso, redirecionar para complemento de cadastro como descrito em criar-conta.md

### 4. Desbloqueio por Biometria

1. Ao abrir o app com sessão ativa, NÃO exibir dados financeiros ainda
2. Solicitar autenticação biométrica via expo-local-authentication
3. Se aprovada: exibir app normalmente
4. Se recusada ou falhar 3x: solicitar senha como fallback
5. Se o dispositivo não suportar biometria: solicitar senha diretamente

### 5. Checklist antes de gerar código

- [ ] Estados do usuário verificados após login?
- [ ] Sessão persistida de forma segura (expo-secure-store)?
- [ ] Biometria implementada como desbloqueio (não como login primário)?
- [ ] Fallback para senha quando biometria falha?
- [ ] Mensagem de erro genérica ("Credenciais inválidas") em todos os casos de falha?
