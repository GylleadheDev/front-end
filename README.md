# 🚀 KSG Empilhadeiras - Dashboard React

Sistema completo de gestão empresarial desenvolvido com **Vite + React + TailwindCSS** para a KSG Empilhadeiras, fornecendo controle total sobre finanças, orçamentos, ordens de serviço e clientes.

![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.6-646cff?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.1-06b6d4?style=for-the-badge&logo=tailwindcss)
![ApexCharts](https://img.shields.io/badge/ApexCharts-3.54.1-ff6b6b?style=for-the-badge)

## 📊 Visão Geral

Sistema moderno e responsivo com **dark theme**, **gráficos interativos** e **interface intuitiva** para gestão completa de empilhadeiras e serviços.

### 🎨 Design System
- **Paleta de Cores**: Preto (`#000`), Laranja KSG (`#dc8621`), Dourado (`#c48c4d`)
- **UI Moderna**: Dark theme com gradientes e animações suaves
- **Responsividade Total**: Desktop, tablet e mobile
- **Componentes Reutilizáveis**: Sistema modular e escalável

## 🔐 Credenciais Demo

| Usuário | Email | Senha | Perfil |
|---------|--------|--------|---------|
| **Admin** | `admin@ksg.com` | `123456` | Administrador |
| **Gerente** | `financeiro@ksg.com` | `123456` | Gerente Financeiro |
| **Vendedor** | `vendas@ksg.com` | `123456` | Vendedor |

> 💡 **Dica**: Duplo clique no logo da tela de login preenche automaticamente as credenciais admin!

## 🚀 Início Rápido

### Pré-requisitos
- **Node.js** 18+ 
- **npm** ou **yarn**

### Instalação

```bash
# 1. Clone o repositório
cd "front-end"

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev

# 4. Acesse no navegador
# http://localhost:5173
```

### Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção  
npm run preview  # Preview do build
npm run lint     # Verificar código
```

## 📱 Módulos do Sistema

### 🏠 **Dashboard Principal**
- **KPIs Principais**: Faturamento, Despesas, Margem, Inadimplência
- **Gráficos ApexCharts**: Fluxo de caixa, faturamento, inadimplência
- **Tabelas Dinâmicas**: Contas, orçamentos, O.S.
- **Filtros por Período**: 30, 60, 90 dias

### 💰 **Módulo Financeiro** ✅
- KPIs financeiros (Receita Total, Despesas Total, Saldo do Mês, Margem de Lucro)
- Gráficos: Evolução Financeira, Categorias de Despesas, Comparativo Mensal
- Tabelas: Contas a Receber/Pagar, Histórico de Transações
- Modal para nova transação com validação completa

### 📋 **Módulo Orçamentos** ✅
- KPIs de orçamentos (Total, Valor Total, Taxa de Aprovação, Tempo Médio)
- Gráficos: Status dos Orçamentos, Evolução Mensal, Valor por Categoria
- CRUD completo: Criar, Editar, Visualizar, Duplicar, Aprovar, Remover
- Tabela interativa com filtros e ações

### 🔧 **Módulo Ordens de Serviço** ✅
- KPIs de O.S. (Total, Concluídas, Tempo Médio, Satisfação)
- Gráficos: Status das O.S., Tipos de Serviço, Evolução Mensal
- Workflow completo: Criar, Editar, Iniciar, Concluir, Pausar, Remover
- Controle de prioridades e técnicos

### 👥 **Módulo Clientes** ✅
- KPIs de clientes (Total, Novos, Receita, Satisfação)
- Gráficos: Distribuição por Segmento, Top 5 Clientes, Novos Clientes
- Grid de cards responsivo com informações completas
- Sistema de busca por nome, empresa ou segmento
- CRUD completo com modais interativos

## 🛠️ Tecnologias

### Frontend Core
- **React 18.3.1** - Biblioteca principal
- **Vite 7.1.6** - Build tool moderna e rápida
- **TailwindCSS 3.4.1** - Framework CSS utilitário
- **React Router DOM** - Navegação SPA

### Gráficos & UI
- **ApexCharts + React-ApexCharts** - Gráficos interativos
- **Lucide React** - Ícones modernos e consistentes
- **CSS Variables** - Tema customizável

### Funcionalidades
- **Context API** - Gerenciamento de estado
- **localStorage** - Persistência de dados
- **Protected Routes** - Rotas protegidas
- **Responsive Design** - Layout adaptável

## 📂 Estrutura do Projeto

```
src/
├── components/
│   ├── layout/           # Header, Sidebar, Layout
│   ├── ui/              # Componentes reutilizáveis
│   └── charts/          # Componentes de gráficos
├── pages/               # Páginas principais
├── contexts/            # Context API (Auth, etc)
├── data/               # Dados mockados
├── utils/              # Funções utilitárias
└── App.jsx             # Componente raiz
```

## 🎨 Componentes Principais

### Layout Components
- **`Layout`** - Wrapper principal com header e sidebar
- **`Header`** - Cabeçalho com navegação e perfil
- **`Sidebar`** - Menu lateral responsivo

### UI Components  
- **`KPICard`** - Cards de métricas com ícones
- **`StatusBadge`** - Badges de status coloridos
- **`LoadingSpinner`** - Indicador de carregamento

### Funcionalidades
- **`ProtectedRoute`** - Proteção de rotas por autenticação
- **`AuthContext`** - Contexto de autenticação global

## 🔒 Sistema de Autenticação

### Funcionalidades
- ✅ **Login completo** com validação em tempo real
- ✅ **Múltiplos perfis** de usuário (Admin, Gerente, Vendedor)
- ✅ **Lembrar credenciais** com localStorage
- ✅ **Sessão persistente** entre recarregamentos
- ✅ **Proteção de rotas** automática
- ✅ **Logout seguro** com limpeza de dados

### Fluxo de Autenticação
1. **Login** → Validação → Salvar sessão → Redirecionar
2. **Verificação** → Validar sessão → Permitir/Bloquear acesso
3. **Logout** → Limpar dados → Redirecionar para login

## 📊 Gráficos e Visualizações

### ApexCharts Integration
- **Tema Dark** customizado para combinar com o design
- **Responsive** - Adaptação automática para mobile
- **Interativos** - Tooltips, zoom, seleção
- **Animações** suaves de entrada e transição

### Tipos de Gráficos
- **Line Charts** - Fluxo de caixa e evolução
- **Bar Charts** - Faturamento e comparativos  
- **Donut Charts** - Inadimplência e distribuições
- **Area Charts** - Tendências temporais

## 🎯 Funcionalidades Implementadas

### ✅ Concluído
- [x] **Configuração base** Vite + React + TailwindCSS
- [x] **Sistema de autenticação** completo
- [x] **Layout responsivo** com header e sidebar
- [x] **Dashboard principal** com KPIs e gráficos
- [x] **Componentes UI** reutilizáveis
- [x] **Tema dark** consistente
- [x] **Navegação** entre páginas
- [x] **Dados mockados** realistas
- [x] **Módulo Financeiro** completo com CRUD
- [x] **Módulo Orçamentos** com CRUD completo
- [x] **Módulo Ordens de Serviço** com workflow
- [x] **Módulo Clientes** com busca e CRUD
- [x] **Modais** de cadastro e edição
- [x] **Filtros por período** em todos os módulos
- [x] **Gráficos ApexCharts** em todos os módulos

### 🚧 Próximas Melhorias
- [ ] **Exportação** de relatórios
- [ ] **Filtros avançados** por data, status, etc.
- [ ] **Notificações** de vencimentos
- [ ] **Dashboard personalizável**

### 🔮 Roadmap
- [ ] **Backend API** integração
- [ ] **Banco de dados** real
- [ ] **Autenticação JWT**
- [ ] **Upload de arquivos**
- [ ] **Notificações push**
- [ ] **PWA** offline
- [ ] **Testes automatizados**

## 🚀 Deploy e Produção

### Build para Produção
```bash
npm run build
```

### Otimizações Incluídas
- **Tree Shaking** automático
- **Code Splitting** por rotas
- **CSS Purging** do TailwindCSS
- **Assets Optimization** 
- **Lazy Loading** de componentes

## 📱 Responsividade

### Breakpoints TailwindCSS
- **Mobile**: `< 768px` - Menu hamburger, layout em coluna
- **Tablet**: `768px - 1024px` - Sidebar adaptável
- **Desktop**: `> 1024px` - Layout completo

### Adaptações Mobile
- **Sidebar** oculta com overlay
- **Header** compacto com menu hamburger  
- **KPIs** empilhados em coluna
- **Tabelas** com scroll horizontal
- **Gráficos** redimensionados

## 🎨 Customização

### Variáveis CSS
```css
:root {
  --color-primary: #dc8621;    /* Laranja KSG */
  --color-secondary: #c48c4d;  /* Dourado */
  --color-surface: #1a1a1a;    /* Superfície */
  --color-border: #333333;     /* Bordas */
}
```

### TailwindCSS Theme
```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: '#dc8621',
      secondary: '#c48c4d',
      // ... mais cores
    }
  }
}
```

## 🔧 Scripts de Desenvolvimento

### Comandos Úteis
```bash
# Verificar dependências desatualizadas
npm outdated

# Atualizar dependências
npm update

# Analisar bundle
npm run build && npx vite-bundle-analyzer

# Limpar cache
rm -rf node_modules/.vite
```

## 📞 Suporte e Contribuição

### Desenvolvimento
- **Empresa**: KSG Empilhadeiras
- **Sistema**: ERP Completo v2.0  
- **Tecnologia**: Vite + React + TailwindCSS
- **Última atualização**: Setembro 2025

### Contribuindo
1. Fork do projeto
2. Criar branch feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit das mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para branch (`git push origin feature/nova-funcionalidade`)
5. Abrir Pull Request

---

**Sistema KSG Empilhadeiras** - Solução completa para gestão empresarial moderna! 🚀