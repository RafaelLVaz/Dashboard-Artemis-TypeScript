# Central Missões — Missão Artemis

> Aplicativo móvel de monitoramento de missão espacial desenvolvido com React Native e Expo.

---

##  Sobre o Projeto

A **Central Missões** é um painel de controle mobile com temática espacial, projetado para monitorar em tempo real os dados de uma missão orbital. O app exibe dashboards de sensores, energia, comunicação e estabilidade orbital, além de disparar alertas automáticos quando parâmetros atingem níveis críticos.

---

## 👨‍🚀 Integrantes

| Nome | RM |
|---|---|
| Rafael Vaz | RM: 566429 |
| André Felipe | RM: 561325 |
| Kauã Peres | RM: 564977 |

---

## ✨ Funcionalidades

- **Dashboard de monitoramento** — painéis de sensores, energia, órbita e comunicação com dados editáveis inline
- **Alertas automáticos** — gerados quando parâmetros ultrapassam limites críticos configurados
- **Formulário da missão** — atualização de dados com validação estrita (campos obrigatórios, limites numéricos)
- **Persistência local** — dados salvos via AsyncStorage entre sessões
- **Tema espacial** — paleta de cores e tipografia coerentes e centralizadas

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| [React](https://reactnative.dev/) | Framework |
| [Expo](https://expo.dev/) | Plataforma de desenvolvimento |
| [Expo Router](https://expo.github.io/router/) | Roteamento file-system |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Context API](https://react.dev/reference/react/createContext) | Gerenciamento de estado global |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Persistência local |

---

## 🗂️ Estrutura do Projeto

```
CENTRAL-MISSOES/
├── app/                        # Rotas (Expo Router)
│   ├── (tabs)/
│   │   ├── _layout.tsx         # Tab Navigator
│   │   ├── index.tsx           # Dashboard principal
│   │   └── mission.tsx         # Formulário da missão
│   ├── alerts.tsx              # Tela de alertas
│   └── _layout.tsx             # Root layout (Providers)
│
└── src/
    ├── components/
    │   ├── ui/                 # Componentes genéricos reutilizáveis
    │   │   ├── Card.tsx
    │   │   ├── StatusBadge.tsx
    │   │   ├── MetricRow.tsx
    │   │   ├── EditableMetricRow.tsx
    │   │   └── AlertBanner.tsx
    │   └── dashboard/          # Painéis por domínio
    │       ├── SensorPanel.tsx
    │       ├── EnergyPanel.tsx
    │       ├── OrbitalPanel.tsx
    │       └── CommunicationPanel.tsx
    ├── context/
    │   ├── MissionContext.tsx  # Estado global da missão
    │   └── AlertContext.tsx    # Estado global de alertas
    ├── hooks/
    │   └── useSensorStatus.ts  # Lógica de limites críticos
    ├── services/
    │   └── storage.ts          # Wrapper AsyncStorage tipado
    ├── validation/
    │   └── missionSchema.ts    # Regras de validação dos formulários
    ├── types/
    │   ├── mission.types.ts    # Interfaces da missão
    │   └── alert.types.ts      # Interfaces dos alertas
    ├── constants/
    │   ├── mockData.ts         # Dados fictícios iniciais
    │   └── thresholds.ts       # Limites para disparo de alertas
    └── theme/
        ├── colors.ts           # Paleta espacial centralizada
        ├── typography.ts       # Escalas de fonte
        └── spacing.ts          # Sistema de espaçamento
```

---

## 🚦 Thresholds de Alerta

Os alertas são gerados automaticamente quando os seguintes limites são atingidos:

| Métrica | Mínimo | Máximo |
|---|---|---|
| Temperatura | -20 °C | 60 °C |
| Radiação | — | 50 µSv/h |
| Pressão | 80 hPa | 120 hPa |
| Bateria | 20% | — |
| Sinal | 15% | — |
| Latência | — | 2000 ms |
| Altitude Orbital | 350 km | 450 km |

---

## ⚙️ Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/central-missoes.git

# Entre na pasta
cd central-missoes

# Instale as dependências
npm install
```

### Executar

```bash
# Iniciar o servidor de desenvolvimento
npx expo start

# Abrir no navegador
npx expo start --web

# Limpar cache (use se houver erros)
npx expo start --clear
```

---

## 🏛️ Arquitetura

O projeto segue uma **Clean Architecture adaptada para front-end**, com separação clara de responsabilidades:

- **`app/`** — apenas rotas, sem lógica de negócio
- **`context/`** — estado global isolado, nunca acessado diretamente pelos componentes
- **`hooks/`** — interface pública dos contextos, única forma de consumir estado
- **`services/`** — acesso ao AsyncStorage em um único ponto
- **`validation/`** — regras de negócio de formulário isoladas e testáveis
- **`theme/`** — estilos centralizados, uma mudança reflete em todo o app

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.
