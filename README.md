# WalletVR

Desafio Técnico - Aplicativo de **carteira virtual** desenvolvido em **React Native**, com arquitetura modular e integração com **JSON Server** para simular operações de cadastro e listagem de cartões.

---

## Tecnologias
- **React Native 0.81.4**
- **React Navigation v7**
- **Redux Toolkit**
- **Axios**
- **Reanimated**
- **Vector Icons**
- **JSON Server** (mock de API)
- **Jest + Detox** (testes unitários e E2E)

---

## Requisitos de Instalação

Antes de iniciar, verifique se você possui instalado:

- **Node.js ≥ 20**
- **Java JDK 17**
- **Android SDK 36** (para builds Android)
- **Gradle 8.14.3**
- **Yarn ou NPM**
- **Emulador Android** configurado (ou dispositivo físico)

---

## Instalação

```bash
# Clonar o repositório
git clone https://github.com/Fileroxx/VR_Wallet
cd VR_Wallet

# Instalar dependências
npm install

# Instalar o pod para IOS
cd ios
pod install
cd ..

```

---

## Execução do Projeto

### 1. Iniciar o servidor fake (JSON Server)
O servidor simula uma API REST local com os endpoints de cartões (`/cards`).

```bash
npm run server
```
Por padrão, ele roda em:  
`http://localhost:3001/cards`

---

### 2. Rodar o Metro Bundler (React Native)
```bash
npm start
```

### 3. Executar no Android
```bash
npm run android
```

### 4. Executar no iOS
```bash
npm run ios
```

---

## Testes

- **Unit Tests** (Jest)
  ```bash
  npm test
  ```

---

## APK
**Gerar APK Release do app**
```bash
npm run release
```

## 🗂 Estrutura de Pastas

```
src/
 ├─ components/        # Componentes globais (Button, Typography, Grid, etc.)
 ├─ core/
 │   ├─ theme/         # Cores, tokens e hooks de tema
 │   └─ utils/         # Funções e helpers reutilizáveis
 ├─ modules/
 │   └─ Wallet/        # Módulo principal da aplicação
 │       ├─ components/  # Componentes específicos (Card, ChooseCard, etc.)
 │       ├─ screens/     # Telas (Home, AddCard, CardList, Splash)
 │       ├─ store/       # Slice e thunks do Redux
 │       └─ types/       # Tipagens e modelos de dados
 ├─ navigation/        # Configurações de rotas e stacks
 ├─ store/             # Configuração global do Redux
 └─ assets/            # Ícones e SVGs transformados via react-native-svg-transformer

data/
 └─ db.json            # Base fake usada pelo JSON Server
```

---

## Configuração do Ambiente Android

- **build.gradle**
  ```gradle
  buildToolsVersion = "36.0.0"
  minSdkVersion = 24
  compileSdkVersion = 36
  targetSdkVersion = 36
  kotlinVersion = "2.1.20"
  ```

- **gradle-wrapper.properties**
  ```
  distributionUrl=https\://services.gradle.org/distributions/gradle-8.14.3-bin.zip
  ```

- **Java**
  ```
  JDK 17
  ```

---

## Scripts disponíveis

| Script | Descrição |
|--------|------------|
| `npm start` | Inicia o Metro Bundler |
| `npm run android` | Executa o app no emulador Android |
| `npm run ios` | Executa o app no simulador iOS |
| `npm run server` | Inicia o JSON Server (porta 3001) |
| `npm test` | Executa os testes unitários |
| `npm run build:e2e` | Compila o app para testes e2e |
| `npm run test:e2e` | Executa os testes e2e via Detox |
| `npm run release` | Gera o release (apk) da aplicação 
---
