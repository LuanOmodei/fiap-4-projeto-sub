# 📱 Instruções de Execução - Vehicle Manager App

## Guia Passo a Passo para Executar o Projeto

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 16 ou superior) - [Download](https://nodejs.org/)
- **npm** (vem com Node.js)
- **Git** (para clonar o repositório)

---

## 📥 1. Obter o Projeto

### Se o projeto estiver no GitHub:

```bash
git clone <URL-DO-REPOSITORIO>
cd VehicleManagerApp
```

### Se você recebeu o projeto em arquivo ZIP:

1. Extraia o arquivo ZIP
2. Abra o terminal/prompt de comando
3. Navegue até a pasta do projeto:

```bash
cd caminho/para/VehicleManagerApp
```

---

## 📦 2. Instalar Dependências

No terminal, dentro da pasta do projeto, execute:

```bash
npm install
```

⏱️ **Tempo estimado:** 2-5 minutos (dependendo da sua conexão)

Você verá muitas mensagens no terminal. Aguarde até ver algo como:
```
added 791 packages in 2m
```

---

## 🖥️ 3. Iniciar o JSON Server (Backend Simulado)

O JSON Server simula uma API REST para o aplicativo.

**ABRA UM NOVO TERMINAL** (deixe este rodando) e execute:

```bash
npm run server
```

✅ Quando ver a mensagem abaixo, o servidor está pronto:

```
JSON Server started on PORT :3000
```

**🚨 IMPORTANTE**: NÃO feche este terminal! Deixe-o rodando durante todo o uso do app.

---

## 📱 4. Executar o Aplicativo

### Opção A: Dispositivo Físico (Recomendado para melhor experiência)

#### Passo 1: Instalar Expo Go

- **Android**: [Expo Go na Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS**: [Expo Go na App Store](https://apps.apple.com/app/expo-go/id982107779)

#### Passo 2: Configurar IP Local

**⚠️ ATENÇÃO**: Se você for usar dispositivo físico, precisa configurar o IP!

1. Descubra o IP do seu computador:

   **Windows:**
   ```bash
   ipconfig
   ```
   Procure por "IPv4 Address" na conexão Wi-Fi ativa. Exemplo: `192.168.1.100`

   **Mac/Linux:**
   ```bash
   ifconfig
   ```
   ou
   ```bash
   ip addr show
   ```
   Procure pelo IP que começa com `192.168.` ou `10.0.`

2. Edite o arquivo `src/services/api.js`:

   Abra o arquivo e altere a linha:
   ```javascript
   const API_URL = 'http://localhost:3000';
   ```

   Para:
   ```javascript
   const API_URL = 'http://SEU_IP_AQUI:3000';
   ```

   Exemplo:
   ```javascript
   const API_URL = 'http://192.168.1.100:3000';
   ```

3. **CERTIFIQUE-SE** de que o celular está na **mesma rede Wi-Fi** que o computador!

#### Passo 3: Iniciar o Expo

**EM OUTRO TERMINAL** (você terá 2 terminais rodando agora), execute:

```bash
npm start
```

Aguarde alguns segundos. Você verá:
- Um QR Code no terminal
- O Expo DevTools pode abrir no navegador

#### Passo 4: Escanear QR Code

- **Android**: Abra o app Expo Go e toque em "Scan QR Code"
- **iOS**: Abra a câmera nativa do iPhone e aponte para o QR Code

O app será carregado no seu celular! ⏱️ Tempo: 30-60 segundos

---

### Opção B: Emulador Android

**Pré-requisito:** Android Studio instalado com emulador configurado

1. Inicie o emulador Android
2. Execute:

```bash
npm run android
```

O Expo instalará o app automaticamente no emulador.

---

### Opção C: Simulador iOS (somente Mac)

**Pré-requisito:** Xcode instalado

```bash
npm run ios
```

---

### Opção D: Navegador Web (Apenas para testes rápidos)

```bash
npm run web
```

⚠️ **Nota:** A experiência web não é otimizada. Use esta opção apenas para ver rapidamente o app.

---

## ✅ 5. Verificar se Está Funcionando

Se tudo estiver correto, você verá:

1. ✅ A tela "Meus Veículos"
2. ✅ Três veículos de exemplo:
   - Toyota Corolla 2020 - ABC1234
   - Honda Civic 2021 - DEF5678
   - Ford Fusion 2019 - GHI9012

Se aparecer erro de conexão:
- ❌ Verifique se o JSON Server está rodando
- ❌ Verifique se configurou o IP corretamente (em dispositivo físico)
- ❌ Verifique se está na mesma rede Wi-Fi

---

## 🎮 6. Testar as Funcionalidades

Experimente:

1. ✅ **Buscar** um veículo digitando na barra de busca
2. ✅ **Filtrar** por marca ou ano (botão "Filtros")
3. ✅ **Adicionar** um novo veículo (botão +)
4. ✅ **Ver detalhes** tocando em um veículo
5. ✅ **Editar** um veículo na tela de detalhes
6. ✅ **Excluir** um veículo
7. ✅ **Pull to refresh** puxando a lista para baixo

---

## 🧪 7. Executar Testes (Opcional)

Para rodar os testes automatizados:

```bash
npm test
```

---

## 🛑 8. Parar a Execução

Quando terminar:

1. No terminal do app: pressione `Ctrl + C`
2. No terminal do JSON Server: pressione `Ctrl + C`

---

## ❓ Troubleshooting (Resolução de Problemas)

### Problema: "Network Error" ou "Failed to fetch"

**Causa:** App não consegue se conectar ao JSON Server

**Solução:**
1. Verifique se o JSON Server está rodando (deve mostrar "PORT :3000")
2. Em dispositivo físico, verifique se configurou o IP em `api.js`
3. Verifique se celular e computador estão na mesma rede
4. Desative VPNs ou firewalls temporariamente

---

### Problema: QR Code não funciona

**Solução:**
1. Certifique-se de que o Expo Go está atualizado
2. Tente digitar manualmente o URL mostrado no terminal
3. No Expo Go, vá em "Enter URL manually"

---

### Problema: "Unable to resolve module"

**Solução:**
```bash
# Limpar cache do Expo
npx expo start -c

# Se não funcionar, reinstale as dependências
rm -rf node_modules
npm install
```

---

### Problema: Erros ao instalar dependências

**Solução:**
```bash
# Limpar cache do npm
npm cache clean --force

# Deletar node_modules e package-lock.json
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

---

### Problema: JSON Server não inicia

**Solução:**
1. Verifique se a porta 3000 não está em uso
2. Tente mudar a porta:
   ```bash
   npx json-server --watch db.json --port 3001
   ```
3. Se mudar a porta, atualize `api.js` também

---

## 📞 Suporte

Se encontrar problemas não listados aqui:

1. Verifique o arquivo `README.md` para mais detalhes
2. Consulte a documentação do Expo: https://docs.expo.dev/
3. Verifique se todas as dependências foram instaladas corretamente

---

## 📊 Resumo dos Comandos

```bash
# 1. Instalar dependências (primeira vez apenas)
npm install

# 2. Iniciar JSON Server (Terminal 1 - deixar rodando)
npm run server

# 3. Iniciar o app (Terminal 2)
npm start

# Alternativas:
npm run android    # Para emulador Android
npm run ios        # Para simulador iOS (Mac apenas)
npm run web        # Para navegador

# Testes
npm test

# Limpar cache
npx expo start -c
```

---

## ✨ Dicas Finais

1. **Primeira execução** pode demorar mais (download de pacotes)
2. **Recarregar o app**: Sacuda o dispositivo e toque em "Reload"
3. **Debug**: Sacuda o dispositivo e toque em "Debug Remote JS"
4. **Hot Reload**: Alterações no código atualizam automaticamente o app

---

**Aproveite o Vehicle Manager App! 🚗**
