---
trigger: always_on
---

# Regras de Criação de Conta

## Dados Obrigatórios

- Nome completo
- E-mail (único no sistema)
- Telefone (único no sistema)
- Apelido/nome de usuário (É como o usuário será chamado pelo App)
- Senha (somente para cadastro manual — não se aplica ao Google)

## Validações

- E-mail: formato válido + não pode ser descartável (ex: mailinator, tempmail)
- Telefone: formato E.164 (ex: +5521999999999)
- Apelido: Mínimo de 3 caractres
- Senha: mínimo 8 caracteres, ao menos 1 número e 1 letra maiúscula

## Verificação de E-mail

- Após cadastro manual, enviar link de verificação via Firebase Auth
- O link expira em 1 dia
- O usuário PODE acessar o app enquanto estiver no estado `CADASTRADO` por no máximo 1 dia
- Exibir aviso em todas as telas do app de "Verifique seu e-mail" com opção de reenvio (com cooldown de 60 segundos)

## Login via Google

- Usar Firebase Auth com provider Google (expo-auth-session ou @react-native-google-signin)
- Se for o primeiro acesso, criar documento do usuário no Firestore automaticamente
- Usuário Google entra diretamente no estado `ATIVO` (sem verificação de e-mail adicional)
- Campos nome e e-mail são preenchidos automaticamente via perfil Google
- Apelido e telefone devem ser solicitados em tela de complemento de cadastro após primeiro login Google

## Unicidade

- Verificar unicidade de e-mail, telefone e apelido antes de criar a conta
- Em caso de conflito, informar qual campo está duplicado (exceção à regra de mensagens genéricas,
  pois não há risco de segurança em cadastro)
