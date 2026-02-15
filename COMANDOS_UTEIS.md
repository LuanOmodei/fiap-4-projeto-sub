# 🔧 Comandos Úteis - Vehicle Manager App

Referência rápida de comandos para desenvolvimento e manutenção do projeto.

---

## 📦 Gerenciamento de Dependências

```bash
# Instalar todas as dependências
npm install

# Instalar dependência específica
npm install nome-do-pacote

# Instalar dependência de desenvolvimento
npm install --save-dev nome-do-pacote

# Remover dependência
npm uninstall nome-do-pacote

# Atualizar dependências
npm update

# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades (automaticamente)
npm audit fix

# Limpar cache do npm
npm cache clean --force
```

---

## 🚀 Execução do Projeto

```bash
# Iniciar JSON Server (porta 3000)
npm run server

# Iniciar JSON Server em porta customizada
npx json-server --watch db.json --port 3001

# Iniciar Expo (com cache)
npm start

# Iniciar Expo (limpar cache)
npx expo start -c

# Executar no Android
npm run android

# Executar no iOS (Mac apenas)
npm run ios

# Executar no navegador
npm run web
```

---

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm test -- --watch

# Executar testes com cobertura
npm test -- --coverage

# Executar teste específico
npm test -- validation.test.js

# Executar testes verbosos
npm test -- --verbose
```

---

## 🔍 Debug e Desenvolvimento

```bash
# Abrir DevTools no Expo
# (No app físico: sacudir o dispositivo e selecionar "Debug Remote JS")

# Ver logs do Metro Bundler
# (Automaticamente exibidos no terminal ao executar npm start)

# Inspecionar elemento
# (No app: sacudir e selecionar "Toggle Element Inspector")

# Recarregar app
# (No app: sacudir e selecionar "Reload")
# Ou pressionar 'r' no terminal do Expo

# Limpar cache do Expo
npx expo start -c

# Resetar completamente o projeto
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Expo CLI

```bash
# Verificar status do Expo
npx expo whoami

# Login no Expo
npx expo login

# Logout do Expo
npx expo logout

# Ver configurações do projeto
npx expo config

# Atualizar Expo CLI
npm install -g expo-cli

# Publicar app no Expo (para compartilhar)
npx expo publish

# Build APK (Android)
npx eas build --platform android

# Build para iOS (requer conta Apple Developer)
npx eas build --platform ios
```

---

## 🗃️ JSON Server

```bash
# Iniciar JSON Server básico
npx json-server --watch db.json

# Iniciar em porta específica
npx json-server --watch db.json --port 3001

# Permitir acesso de qualquer IP (importante para dispositivos físicos)
npx json-server --watch db.json --host 0.0.0.0

# Com delay (simular latência de rede)
npx json-server --watch db.json --delay 1000

# Ver rotas disponíveis
# Acessar: http://localhost:3000
```

---

## 📊 Análise de Código

```bash
# Verificar erros de sintaxe (se ESLint estiver configurado)
npm run lint

# Formatar código (se Prettier estiver configurado)
npm run format

# Verificar tamanho do bundle
npx expo-cli customize:web
```

---

## 🔧 Git (Versionamento)

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Commit
git commit -m "Mensagem do commit"

# Ver status
git status

# Ver histórico
git log

# Criar branch
git checkout -b nome-da-branch

# Mudar de branch
git checkout nome-da-branch

# Push para GitHub
git remote add origin URL-DO-REPOSITORIO
git branch -M main
git push -u origin main

# Pull (atualizar)
git pull origin main

# Ver diferenças
git diff

# Desfazer alterações não commitadas
git checkout -- .

# Ver branches
git branch
```

---

## 🛠️ Troubleshooting

```bash
# Resetar completamente o projeto
rm -rf node_modules
rm package-lock.json
npm install

# Limpar cache do Metro Bundler
npx react-native start --reset-cache

# Limpar cache do Expo
npx expo start -c

# Reinstalar dependências forçadamente
npm ci

# Verificar versão do Node
node -v

# Verificar versão do npm
npm -v

# Verificar versão do Expo
npx expo --version

# Listar processos na porta 3000 (se JSON Server não iniciar)
# Windows:
netstat -ano | findstr :3000
# Mac/Linux:
lsof -i :3000

# Matar processo na porta 3000
# Windows:
taskkill /PID <PID> /F
# Mac/Linux:
kill -9 <PID>
```

---

## 📝 Scripts Personalizados (package.json)

```json
{
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "server": "json-server --watch db.json --port 3000 --host 0.0.0.0",
    "test": "jest"
  }
}
```

Para adicionar novos scripts, edite o arquivo `package.json` na seção `"scripts"`.

---

## 🌐 Rede e Conexão

```bash
# Descobrir IP local
# Windows:
ipconfig
# Mac/Linux:
ifconfig
# ou
ip addr show

# Testar conexão com JSON Server
# Windows:
curl http://localhost:3000/vehicles
# Mac/Linux:
curl http://localhost:3000/vehicles

# Ping para testar conectividade
ping 192.168.1.100
```

---

## 📦 Dados do JSON Server

```bash
# Fazer backup do db.json
cp db.json db.backup.json

# Restaurar backup
cp db.backup.json db.json

# Resetar dados para exemplo inicial
cat > db.json << 'EOF'
{
  "vehicles": [
    {
      "id": 1,
      "placa": "ABC1234",
      "marca": "Toyota",
      "modelo": "Corolla",
      "ano": 2020,
      "cor": "Prata"
    }
  ]
}
EOF

# Ver conteúdo do db.json
cat db.json

# Editar db.json (abre no editor padrão)
# Mac:
open db.json
# Linux:
nano db.json
# Windows:
notepad db.json
```

---

## 🔄 Atualização de Pacotes

```bash
# Verificar pacotes desatualizados
npm outdated

# Atualizar pacote específico
npm update nome-do-pacote

# Atualizar para versão específica
npm install nome-do-pacote@versao

# Atualizar Expo SDK (com cuidado!)
npx expo upgrade

# Verificar compatibilidade de pacotes
npx expo-cli doctor
```

---

## 📱 Dispositivos e Emuladores

```bash
# Listar dispositivos Android conectados
adb devices

# Recarregar app no Android
adb shell input text "RR"

# Abrir menu dev no Android
adb shell input keyevent 82

# Limpar dados do app no Android
adb shell pm clear host.exp.exponent

# Listar simuladores iOS (Mac)
xcrun simctl list devices

# Abrir simulador iOS específico (Mac)
xcrun simctl boot "iPhone 14"
```

---

## 💾 Instalação de Ferramentas Globais

```bash
# Instalar Expo CLI globalmente (opcional)
npm install -g expo-cli

# Instalar EAS CLI (para builds)
npm install -g eas-cli

# Instalar React Native CLI
npm install -g react-native-cli

# Verificar instalação global
npm list -g --depth=0
```

---

## 📊 Performance e Análise

```bash
# Analisar tamanho do bundle
npx expo-cli customize:web

# Verificar performance do app
# (Use React DevTools ou Flipper)

# Profile do app
# (No menu dev do app: "Start Performance Monitor")
```

---

## 🎨 Desenvolvimento

```bash
# Abrir projeto no VS Code
code .

# Instalar extensões recomendadas VS Code:
# - ES7+ React/Redux/React-Native snippets
# - React Native Tools
# - Prettier
# - ESLint
```

---

## 📚 Documentação e Ajuda

```bash
# Ajuda do npm
npm help

# Ajuda do Expo
npx expo --help

# Ajuda de comando específico
npm help install
npx expo start --help

# Documentação online:
# - React Native: https://reactnative.dev
# - Expo: https://docs.expo.dev
# - React Navigation: https://reactnavigation.org
# - Axios: https://axios-http.com
```

---

## 🚨 Comandos de Emergência

```bash
# Se NADA funcionar, tente isto (na ordem):

# 1. Limpar tudo
rm -rf node_modules package-lock.json

# 2. Reinstalar
npm install

# 3. Limpar cache
npx expo start -c

# 4. Se ainda não funcionar
npm cache clean --force
rm -rf node_modules package-lock.json .expo
npm install
npx expo start -c

# 5. Última tentativa: verificar versão do Node
node -v
# Se for muito antiga (< 16), atualize o Node.js
```

---

## 📖 Referências Rápidas

### Endpoints da API (JSON Server)

```
GET    /vehicles       # Listar todos
GET    /vehicles/1     # Buscar por ID
POST   /vehicles       # Criar
PUT    /vehicles/1     # Atualizar
DELETE /vehicles/1     # Deletar
GET    /vehicles?marca=Toyota  # Filtrar
```

### Estrutura de Dados (Vehicle)

```json
{
  "id": 1,
  "placa": "ABC1234",
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2020,
  "cor": "Prata"
}
```

---

**Dica:** Salve este arquivo nos seus favoritos para referência rápida! 🔖
