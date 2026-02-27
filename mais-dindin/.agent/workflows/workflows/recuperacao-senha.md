---
description: passos para o fluxo de recuperação de senha
---

# Workflow: Recuperação de Senha

## Quando usar

Antes de implementar o fluxo de "Esqueci minha senha".

## Passos

### 1. Carregar contexto

- Ler `rules/auth/estados-usuario.md`
- Ler `rules/auth/recuperacao-de-senha.md`

### 2. Solicitação de Reset

1. Exibir campo de e-mail na tela "Esqueci minha senha"
2. Ao submeter, verificar se o usuário é do tipo Google (sem senha)
   - Se sim: exibir mensagem orientando a usar "Entrar com Google"
   - Se não: prosseguir
3. Chamar `sendPasswordResetEmail` (Firebase Auth)
4. Exibir SEMPRE a mensagem genérica:
   "Se este e-mail estiver cadastrado, você receberá as instruções"
5. Aplicar cooldown de 60 segundos para reenvio

### 3. Após Reset bem-sucedido (no lado do app)

1. Firebase invalida automaticamente todas as sessões ativas
2. Redirecionar usuário para tela de Login
3. Atualizar estado do usuário para `ATIVO` no Firestore (se estava `BLOQUEADO`)
4. Exibir mensagem: "Senha redefinida com sucesso. Faça login para continuar."

### 4. Checklist antes de gerar código

- [ ] Usuários Google tratados separadamente (sem fluxo de senha)?
- [ ] Mensagem genérica implementada (não confirma existência do e-mail)?
- [ ] Cooldown de 60s no reenvio?
- [ ] Redirecionamento para Login após reset (não para Home)?
- [ ] Estado atualizado no Firestore após reset bem-sucedido?
