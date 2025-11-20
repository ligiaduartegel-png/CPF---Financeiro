# 💰 Dashboard Financeiro Pro

Sistema completo de controle financeiro pessoal com interface moderna e integração com Supabase.

![Dashboard Preview](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)
![React](https://img.shields.io/badge/React-18.3-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4)
![Supabase](https://img.shields.io/badge/Supabase-Enabled-3ECF8E)

## ✨ Funcionalidades

### 📊 Dashboard Completo
- Visão geral de receitas e despesas
- Gráficos interativos de evolução financeira
- Análise de saúde financeira
- Resumo rápido no menu lateral

### 💳 Gestão de Patrimônio
- **Contas Bancárias**: Cadastro e controle de múltiplas contas
- **Cartões de Crédito**: Gerenciamento de limites e faturas
- Atualização automática de saldos e faturas

### 📝 Transações Inteligentes
- Registro de receitas e despesas
- Vinculação automática a contas ou cartões
- Categorização detalhada
- Transações recorrentes

### 🎯 Planejamento Financeiro
- **Orçamentos**: Defina limites por categoria
- **Metas**: Acompanhe objetivos financeiros
- **Relatórios**: Análises detalhadas e exportação CSV

### 🎨 Interface Premium
- Design moderno com Glassmorphism
- Modo escuro/claro
- Responsivo (mobile e desktop)
- Menu lateral aprimorado com estatísticas rápidas

## 🚀 Tecnologias

- **Frontend**: React 18 + Vite
- **Estilização**: Tailwind CSS
- **Gráficos**: Recharts
- **Ícones**: Lucide React
- **Backend**: Supabase (Auth + Database)
- **Datas**: date-fns

## 📋 Pré-requisitos

- Node.js 18+ e npm
- Conta no [Supabase](https://supabase.com)

## 🔧 Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/financeiro-pro.git
cd financeiro-pro
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_publica_do_supabase
```

4. **Configure o banco de dados**

Execute os scripts SQL no Supabase (na ordem):
- `supabase-setup.sql` - Tabelas básicas
- `supabase-advanced.sql` - Tabelas de contas e cartões

5. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

Acesse: `http://localhost:5173`

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Accounts/        # Gestão de contas bancárias
│   ├── Auth/            # Autenticação
│   ├── Budget/          # Orçamentos
│   ├── Cards/           # Cartões de crédito
│   ├── Dashboard/       # Componentes do dashboard
│   ├── Goals/           # Metas financeiras
│   ├── Reports/         # Relatórios
│   ├── Transactions/    # Transações
│   └── ui/              # Componentes reutilizáveis
├── context/
│   ├── AuthContext.jsx      # Contexto de autenticação
│   └── FinanceContext.jsx   # Contexto de dados financeiros
├── lib/
│   └── supabase.js          # Cliente Supabase
├── utils/
│   ├── calculations.js      # Cálculos financeiros
│   └── sampleData.js        # Dados de exemplo
├── App.jsx
└── main.jsx
```

## 🔐 Segurança

- Autenticação via Supabase Auth
- Row Level Security (RLS) ativo
- Dados isolados por usuário
- Variáveis de ambiente para credenciais

## 📱 Funcionalidades por Tela

### Dashboard
- Cards de resumo (receitas, despesas, saldo)
- Gráfico de evolução mensal
- Gráfico de distribuição por categoria
- Indicador de saúde financeira

### Contas
- Listagem de contas bancárias
- Cadastro de novas contas
- Visualização de saldo em tempo real
- Tipos: Corrente, Poupança, Investimento, Dinheiro

### Cartões
- Cartões virtuais realistas
- Controle de limite e fatura
- Indicador visual de uso
- Datas de fechamento e vencimento

### Transações
- Formulário inteligente
- Seleção de método de pagamento
- Vinculação automática a contas/cartões
- Filtros e busca

## 🎯 Roadmap

- [ ] Dashboard de investimentos
- [ ] Importação de OFX/CSV
- [ ] Notificações de vencimento
- [ ] Relatórios personalizados
- [ ] App mobile (React Native)
- [ ] Integração com Open Banking

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [Seu Nome]

---

**⭐ Se este projeto te ajudou, considere dar uma estrela!**
