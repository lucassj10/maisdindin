---
trigger: always_on
---

# Regras de Recuperação de Senha

## Escopo

- Aplica-se SOMENTE a usuários com cadastro manual (e-mail + senha)
- Usuários Google NÃO possuem senha no sistema — exibir mensagem orientando
  a acessar via "Entrar com Google"

## Fluxo

- Recuperação exclusivamente por e-mail (sem SMS no MVP)
- Usar o fluxo nativo do Firebase Auth (sendPasswordResetEmail)
- O link de reset expira em 30 minutos e é de uso único

## Comportamento Após Reset

- Após redefinir a senha com sucesso, TODAS as sessões ativas são invalidadas
- O usuário deve fazer login novamente com a nova senha
- Este comportamento é DIFERENTE da troca de senha nas configurações de perfil,
  onde a sessão atual é mantida

## Segurança

- A tela de "Esqueci minha senha" não deve confirmar se o e-mail existe no sistema
- Exibir sempre: "Se este e-mail estiver cadastrado, você receberá as instruções"
- Cooldown de 60 segundos para reenvio do e-mail de recuperação
