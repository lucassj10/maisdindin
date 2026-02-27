# 📋 Roadmap – MaisDindin MVP

App de controle financeiro para Gen Z e Millennials, desenvolvido em **Expo (React Native)** com backend **Firebase** (Auth, Firestore, Storage). Monetização **freemium**.

---

## 🛠️ 1. Preparação do Ambiente

- [x ] Instalar dependências globais: `Node.js`, `npm/yarn`, `Expo CLI`, `EAS CLI`
- [x ] Clonar o repositório do GitHub
- [x ] Inicializar projeto Expo: `npx create-expo-app@latest ./` com template TypeScript
- [x ] Configurar **ESLint + Prettier** no projeto
- [x ] Criar arquivo `.env` e `.env.example` para variáveis de ambiente

---

## 🔥 2. Configuração do Firebase

- [x ] Instalar SDK do Firebase: `firebase` / `@react-native-firebase/app`
- [x ] Criar arquivo `firebaseConfig.ts` com as credenciais do projeto
- [x ] Configurar **Firebase Auth** (e-mail/senha + Google Sign-In)
- [x ] Configurar **Firestore** com as regras de segurança
- [x ] Testar conexão com o emulador Firebase (opcional, mas recomendado)

---

## 🗂️ 3. Arquitetura e Estrutura do Projeto (Expo Router)

- [ ] Definir estrutura de pastas na raiz (Padrão Expo):
  ```text
  /
  ├── app/          ← Rotas e telas (Expo Router)
  ├── components/   ← Componentes reutilizáveis
  ├── hooks/        ← Custom hooks (ex: useAuth)
  ├── services/     ← Lógica de backend e integrações (Firebase)
  ├── store/        ← Gerenciamento de estado global (Zustand)
  └── types/        ← Tipagens TypeScript globais
  ```
- [ ] Instalar e configurar gerenciador de estado: **Zustand**
- [ ] Definir biblioteca de estilização (NativeWind, Tamagui ou StyleSheet nativo)

---

## 🔐 4. Autenticação

- [ ] Tela de **Login** (e-mail + senha)
- [ ] Tela de **Cadastro**
- [ ] Tela de **Recuperação de senha**
- [ ] Sessão persistente (usuário continua logado ao reabrir o app)
- [ ] Proteção de rotas (redirecionar não autenticados)
- [ ] Criar documento do usuário no Firestore ao cadastrar

---

## 🏠 5. Home – Balanço do Mês

- [ ] Seletor de mês (mês atual como padrão)
- [ ] **Gráfico de pizza** com total de entradas vs. saídas
  - Biblioteca sugerida: `react-native-gifted-charts` ou `victory-native`
- [ ] **Gráfico de barras** por categoria (toggle entre entradas/saídas)
- [ ] Exibir saldo total do mês (entradas − saídas)
- [ ] Loading state e estado vazio (sem transações)

---

## 💸 6. Transações

- [ ] Listagem de transações do mês selecionado
- [ ] Tela/modal de **adicionar transação**:
  - Tipo: Entrada ou Saída
  - Valor
  - Categoria
  - Data
  - Descrição (opcional)
- [ ] **Editar** transação existente
- [ ] **Excluir** transação
- [ ] Integração com Firestore: `/users/{userId}/transacoes`

---

## 🏷️ 7. Categorias

- [ ] Carregar **categorias padrão** do Firestore (`/categorias`)
- [ ] Listar categorias personalizadas do usuário
- [ ] Tela/modal para **criar categoria personalizada**
- [ ] Ícone e cor para cada categoria

---

## 👤 8. Perfil do Usuário

- [ ] Tela de perfil com nome e e-mail
- [ ] Editar nome
- [ ] Botão de **logout**
- [ ] Opção de **excluir conta**

---

## 🎨 9. UI/UX & Design System

- [ ] Definir paleta de cores (moderno, dark mode opcional)
- [ ] Tipografia consistente
- [ ] Componentes reutilizáveis: `Button`, `Input`, `Card`, `CategoryBadge`
- [ ] Animações e transições suaves

---

## 🚀 10. Build & Publicação (MVP)

- [ ] Configurar **EAS Build** (`eas build --platform all`)
- [ ] Gerar build de **preview** para testes internos (TestFlight / Google Play Internal)
- [ ] Configurar ícone e splash screen
- [ ] Preencher `app.json`: nome, slug, bundle ID
- [ ] Submeter para revisão nas lojas (App Store + Google Play)

---

## 💡 Pós-MVP – Backlog Freemium

- [ ] **Proteção de Acesso:** Exigir FaceID / Biometria ao abrir o app
- [ ] **Metas financeiras** (`/users/{userId}/metas`)
- [ ] Upload de foto de perfil
- [ ] Conteúdo educacional (`/conteudo_educacional`)
- [ ] Plano Premium: relatórios avançados, exportar CSV, múltiplas contas
- [ ] Notificações push (lembretes de registro)
- [ ] Transações recorrentes

---

> 💡 **Ordem sugerida:** Ambiente → Firebase → Arquitetura → Auth → Transações → Home → Categorias → Perfil → Build
