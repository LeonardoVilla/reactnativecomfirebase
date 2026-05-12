# App My

## Sobre o projeto

Este projeto e um aplicativo mobile/web criado com Expo e React Native para demonstrar um fluxo simples de autenticacao com Firebase.

Atualmente o app possui:

- tela inicial de login
- criacao de conta com e-mail e senha
- autenticacao com Firebase Authentication
- persistencia basica dos usuarios no Cloud Firestore
- tela de consulta para listar usuarios cadastrados
- botao de logoff na tela de consulta
- exibicao de toast para erros de login e cadastro

## Como o projeto foi criado

O projeto foi iniciado com o Expo usando a estrutura baseada em rotas do Expo Router.

Base utilizada:

- `create-expo-app`
- `expo-router`
- template com pasta `app/` e navegacao por arquivos

Ponto de entrada principal:

- `expo-router/entry`

## Stack utilizada

As principais tecnologias usadas no projeto sao:

- `Expo 54`
- `React 19`
- `React Native 0.81`
- `TypeScript`
- `Expo Router`
- `Firebase Authentication`
- `Cloud Firestore`
- `react-native-toast-message`

## O que foi usado no projeto

### Navegacao

- `expo-router`: roteamento baseado em arquivos
- `@react-navigation/native`: base da navegacao
- `@react-navigation/bottom-tabs`: navegacao por abas

### Interface e recursos do Expo

- `expo`: base do projeto
- `expo-status-bar`: controle da status bar
- `expo-image`: renderizacao de imagens
- `expo-haptics`: feedback haptico
- `expo-font`: carregamento de fontes
- `expo-linking`: suporte a links
- `expo-web-browser`: recursos para navegador
- `expo-symbols`: simbolos e icones

### Firebase

- `firebase`: integracao com Authentication e Firestore

### Feedback visual

- `react-native-toast-message`: exibicao de mensagens toast para erros de autenticacao

### Qualidade e desenvolvimento

- `typescript`: tipagem estatica
- `eslint`
- `eslint-config-expo`

## Estrutura principal

Arquivos e pastas mais importantes:

- `app/_layout.tsx`: layout raiz da navegacao
- `app/login.tsx`: tela inicial de login
- `app/consulta.tsx`: tela que lista usuarios cadastrados e permite sair
- `app/(tabs)/`: abas secundarias do projeto
- `lib/firebase.js`: configuracao do Firebase
- `components/`: componentes reutilizaveis
- `hooks/`: hooks utilitarios
- `constants/`: constantes do projeto

## Requisitos para executar

Antes de rodar o projeto, voce precisa ter instalado:

- `Node.js`
- `npm`
- `Expo CLI` via `npx expo`

Tambem e necessario configurar um projeto no Firebase com:

- Authentication habilitado com provedor `E-mail/senha`
- Cloud Firestore criado
- credenciais corretas no arquivo `lib/firebase.js`

## Como instalar e executar

### 1. Instalar as dependencias

```bash
npm install
```

### 2. Rodar o projeto

```bash
npm start
```

### 3. Rodar em ambiente especifico

Web:

```bash
npm run web
```

Android:

```bash
npm run android
```

iOS:

```bash
npm run ios
```

### 4. Validar o projeto

```bash
npm run lint
```

## Fluxo atual do aplicativo

O comportamento atual do app e:

1. o aplicativo abre na tela de login
2. o usuario pode entrar com e-mail e senha
3. se nao tiver conta, pode criar uma nova conta
4. ao autenticar com sucesso, o usuario e redirecionado para a tela de consulta
5. a tela de consulta carrega os usuarios do Firestore
6. o usuario pode usar o botao `Sair` para encerrar a sessao

## Dependencias instaladas manualmente

Estas bibliotecas foram adicionadas manualmente ao projeto durante o desenvolvimento:

- `firebase`
  - Comando: `npm install firebase`
  - Motivo: autenticar usuarios com e-mail e senha e salvar/consultar dados no Cloud Firestore.

- `react-native-toast-message`
  - Comando: `npm install react-native-toast-message`
  - Motivo: exibir mensagens toast de erro na tela de login, como falha de autenticacao ou e-mail ja cadastrado.

## Observacoes importantes

- a tela inicial do app e a tela de login
- a consulta depende do Firestore estar criado no Firebase
- a autenticacao depende do provedor `E-mail/senha` estar habilitado no Firebase Console
- os erros de login e cadastro sao exibidos com toast

## Scripts disponiveis

- `npm start`: inicia o projeto com Expo
- `npm run web`: inicia no navegador
- `npm run android`: inicia no Android
- `npm run ios`: inicia no iOS
- `npm run lint`: valida o codigo com ESLint
- `npm run reset-project`: reseta a base criada pelo template
