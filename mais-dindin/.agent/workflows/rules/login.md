---
trigger: always_on
---

# Regras de Login e Sessão

## Métodos de Login

- E-mail + senha (Firebase Auth)
- Google OAuth (Firebase Auth + provider Google)
- Biometria/FaceID (desbloqueio de sessão ativa — não é login primário)

## Sessão

- A sessão é persistente: o usuário não precisa fazer login toda vez que abre o app
- Ao retornar ao app após ficar em background ou fechado, exigir desbloqueio via
  Biometria/FaceID antes de exibir qualquer dado financeiro
- Se o dispositivo não suportar biometria, solicitar a senha como fallback
- Ao trocar de conta ou fazer logout explícito, encerrar sessão completamente

## Bloqueio por Tentativas

- Bloquear conta após 5 tentativas de login falhas consecutivas
- O contador zera após login bem-sucedido
- Mensagem de erro deve ser sempre genérica: "E-mails ou senha inválidos"
  (não especificar se foi e-mail ou senha incorretos)
- Usuário bloqueado deve ser direcionado ao fluxo de recuperação de senha

## 2FA

- Não implementado no MVP
- A arquitetura deve permitir adição futura de 2FA via SMS ou TOTP (ex: Google Authenticator)
- Ao implementar, o passo de 2FA ocorre APÓS validação de e-mail + senha

## Tokens e Segurança

- Gerenciado pelo Firebase Auth (tokens JWT automáticos)
- Refresh Token persistido de forma segura via expo-secure-store
- Ao resetar senha via recuperação, TODAS as sessões ativas são invalidadas (Firebase revoga tokens)
- Ao trocar senha nas configurações de perfil, a sessão atual é MANTIDA
