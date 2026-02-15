# 🚗 Vehicle Manager App

Aplicativo mobile para cadastro e gerenciamento de veículos desenvolvido com React Native.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como trabalho substitutivo da **Fase 4 - Mobile** do curso de Fullstack Development. O aplicativo permite cadastrar, visualizar, editar e excluir veículos, além de oferecer funcionalidades de busca e filtros.

### Funcionalidades Implementadas

✅ **CRUD Completo de Veículos**
- Cadastro de novos veículos
- Listagem de todos os veículos
- Visualização detalhada
- Edição de veículos existentes
- Exclusão de veículos

✅ **Validações de Formulário**
- Validação de placa (formatos antigo e Mercosul)
- Validação de marca, modelo, ano e cor
- Feedback visual de erros

✅ **Filtros e Busca**
- Busca por placa, marca ou modelo
- Filtro por marca específica
- Filtro por ano
- Contador de resultados

✅ **Interface Intuitiva**
- Design moderno e responsivo
- Cards coloridos por tipo de veículo
- Navegação fluida entre telas
- Pull-to-refresh para atualizar dados
- Botão flutuante (FAB) para adicionar veículos

## 🛠️ Tecnologias Utilizadas

### Core
- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento e build
- **React Navigation** - Navegação entre telas
- **Axios** - Cliente HTTP para chamadas à API

### Backend Simulado
- **JSON Server** - API REST simulada para desenvolvimento

### Qualidade
- **Jest** - Framework de testes
- **React Native Testing Library** - Testes de componentes

## 📂 Estrutura do Projeto

```
VehicleManagerApp/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button.js       # Botão customizado
│   │   ├── Input.js        # Input com validação
│   │   ├── VehicleCard.js  # Card de veículo
│   │   ├── Loading.js      # Indicador de carregamento
│   │   └── EmptyState.js   # Estado vazio
│   │
│   ├── navigation/          # Configuração de navegação
│   │   └── AppNavigator.js
│   │
│   ├── screens/             # Telas do aplicativo
│   │   ├── HomeScreen.js           # Lista de veículos
│   │   ├── VehicleFormScreen.js   # Formulário de cadastro/edição
│   │   └── VehicleDetailsScreen.js # Detalhes do veículo
│   │
│   ├── services/            # Serviços e APIs
│   │   ├── api.js          # Configuração do Axios
│   │   └── vehicleService.js # CRUD de veículos
│   │
│   └── utils/               # Utilitários
│       ├── validation.js   # Funções de validação
│       └── colors.js       # Paleta de cores e estilos
│
├── __tests__/               # Testes automatizados
│   └── validation.test.js
│
├── db.json                  # Banco de dados JSON Server
├── App.js                   # Componente principal
└── package.json             # Dependências do projeto
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- **Node.js** (v16 ou superior)
- **npm** ou **yarn**
- **Expo CLI** (instalado globalmente)
- **Expo Go** (app no celular) ou emulador Android/iOS

### Passo 1: Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd VehicleManagerApp
```

### Passo 2: Instalar Dependências

```bash
npm install
```

### Passo 3: Iniciar o JSON Server

**Em um terminal separado**, execute:

```bash
npm run server
```

O JSON Server estará rodando em `http://localhost:3000`

**⚠️ IMPORTANTE**: Se você for testar em um **dispositivo físico** (não emulador):

1. Descubra o IP local do seu computador:
   - Windows: `ipconfig` (procure por "IPv4 Address")
   - Mac/Linux: `ifconfig` ou `ip addr`

2. Edite o arquivo `src/services/api.js` e substitua `localhost` pelo seu IP:

```javascript
const API_URL = 'http://SEU_IP_AQUI:3000'; // ex: http://192.168.1.100:3000
```

### Passo 4: Iniciar o Aplicativo

**Em outro terminal**, execute:

```bash
npm start
```

Isso abrirá o Expo DevTools no navegador.

### Passo 5: Executar no Dispositivo

**Opção A: Dispositivo Físico**
1. Instale o app **Expo Go** na Play Store (Android) ou App Store (iOS)
2. Escaneie o QR Code mostrado no terminal/navegador
3. O app será carregado no seu celular

**Opção B: Emulador Android**
```bash
npm run android
```

**Opção C: Emulador iOS** (somente Mac)
```bash
npm run ios
```

**Opção D: Web** (para testes rápidos)
```bash
npm run web
```

## 🧪 Executar Testes

```bash
npm test
```

Os testes cobrem as funções de validação do formulário.

## 📱 Uso do Aplicativo

### Tela Principal (Home)
- Visualize todos os veículos cadastrados
- Use a barra de busca para encontrar veículos
- Aplique filtros por marca e ano
- Toque em um veículo para ver detalhes
- Use o botão **+** no canto inferior direito para adicionar um novo veículo
- Puxe para baixo (pull-to-refresh) para atualizar a lista

### Cadastro/Edição de Veículo
- Preencha todos os campos obrigatórios
- A placa aceita formatos:
  - Antigo: ABC1234
  - Mercosul: ABC1D23
- O ano deve estar entre 1900 e o ano seguinte ao atual
- Toque em **Cadastrar**/**Atualizar** para salvar
- Toque em **Cancelar** para descartar

### Detalhes do Veículo
- Veja todas as informações do veículo
- Toque em **Editar Veículo** para modificar
- Toque em **Excluir Veículo** para remover (com confirmação)

## 📊 Dados de Exemplo

O arquivo `db.json` já contém 3 veículos de exemplo:

1. Toyota Corolla 2020 - ABC1234
2. Honda Civic 2021 - DEF5678
3. Ford Fusion 2019 - GHI9012

## 🎨 Design

O aplicativo utiliza uma paleta de cores moderna:

- **Primária**: Azul (#2563eb)
- **Sucesso**: Verde (#10b981)
- **Erro**: Vermelho (#ef4444)
- **Background**: Cinza claro (#f8fafc)

## 📝 Validações Implementadas

### Placa
- Formato antigo: 3 letras + 4 números (ABC1234)
- Formato Mercosul: 3 letras + 1 número + 1 letra + 2 números (ABC1D23)

### Marca
- Mínimo 2 caracteres
- Campo obrigatório

### Modelo
- Mínimo 2 caracteres
- Campo obrigatório

### Ano
- Entre 1900 e ano atual + 1
- Deve ser numérico
- Campo obrigatório

### Cor
- Mínimo 3 caracteres
- Campo obrigatório

## 🔧 Troubleshooting

### Erro de conexão com API
- Verifique se o JSON Server está rodando (`npm run server`)
- Se estiver usando dispositivo físico, certifique-se de usar o IP correto em `api.js`
- Certifique-se de que o dispositivo está na mesma rede Wi-Fi que o computador

### App não abre no Expo Go
- Verifique se o Expo Go está atualizado
- Tente limpar o cache: `expo start -c`

### Erro ao instalar dependências
- Limpe o cache do npm: `npm cache clean --force`
- Delete `node_modules` e `package-lock.json`
- Execute `npm install` novamente

## 📦 Dependências Principais

```json
{
  "@react-navigation/native": "^7.1.28",
  "@react-navigation/stack": "^7.7.1",
  "axios": "^1.13.5",
  "expo": "~54.0.33",
  "react": "19.1.0",
  "react-native": "0.81.5"
}
```

## 👥 Autor

Desenvolvido como trabalho acadêmico para a Fase 4 - Mobile

## 📄 Licença

Este projeto é de uso acadêmico.

## 🎥 Vídeo Demonstrativo

Para ver o aplicativo em funcionamento, consulte o vídeo demonstrativo incluído na entrega.

---

**Desenvolvido com ❤️ usando React Native e Expo**
