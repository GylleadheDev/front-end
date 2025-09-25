// Dados mockados para o sistema KSG Empilhadeiras

// Usuários demo para login
export const demoUsers = [
  { email: 'admin@ksg.com', password: '123456', name: 'Administrador KSG', role: 'admin' },
  { email: 'financeiro@ksg.com', password: '123456', name: 'Gerente Financeiro', role: 'manager' },
  { email: 'vendas@ksg.com', password: '123456', name: 'Vendedor', role: 'vendedor' }
];

// Dados do Dashboard
export const dashboardData = {
  kpis: {
    faturamentoMensal: 485650.00,
    despesas: 287340.00,
    margemLucro: 40.8,
    inadimplencia: 3.2
  },
  fluxoCaixa: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    entradas: [420000, 450000, 380000, 520000, 485000, 510000, 475000, 495000, 465000, 525000, 490000, 515000],
    saidas: [280000, 295000, 265000, 310000, 287000, 295000, 305000, 285000, 275000, 295000, 290000, 300000]
  },
  faturamentoMensal: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    valores: [420000, 450000, 380000, 520000, 485000, 510000]
  },
  inadimplencia: {
    labels: ['Em Dia', 'Atraso 1-30 dias', 'Atraso 31-60 dias', 'Atraso +60 dias'],
    valores: [96.8, 2.1, 0.7, 0.4],
    cores: ['#28a745', '#ffc107', '#fd7e14', '#dc3545']
  }
};

// Dados Financeiros
export const financialData = {
  kpis: {
    '7d': {
      receitaTotal: 'R$ 45.230',
      despesasTotal: 'R$ 32.180',
      saldoMes: 'R$ 13.050',
      margemLucro: '28.9%'
    },
    '30d': {
      receitaTotal: 'R$ 187.450',
      despesasTotal: 'R$ 134.230',
      saldoMes: 'R$ 53.220',
      margemLucro: '28.4%'
    },
    '90d': {
      receitaTotal: 'R$ 562.340',
      despesasTotal: 'R$ 402.690',
      saldoMes: 'R$ 159.650',
      margemLucro: '28.4%'
    },
    '1y': {
      receitaTotal: 'R$ 2.248.960',
      despesasTotal: 'R$ 1.610.760',
      saldoMes: 'R$ 638.200',
      margemLucro: '28.4%'
    }
  },
  charts: {
    evolucao: {
      receitas: {
        '7d': [12000, 15000, 18000, 14000, 16000, 17000, 15230],
        '30d': [45000, 52000, 48000, 61000, 55000, 57450],
        '90d': [180000, 195000, 210000, 187000, 225000, 187450],
        '1y': [720000, 780000, 840000, 748000, 900000, 749800]
      },
      despesas: {
        '7d': [8000, 9500, 11000, 9800, 10500, 11200, 10180],
        '30d': [32000, 35000, 38000, 42000, 37000, 40230],
        '90d': [128000, 140000, 152000, 168000, 148000, 160920],
        '1y': [512000, 560000, 608000, 672000, 592000, 643680]
      },
      labels: {
        '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        '30d': ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        '90d': ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        '1y': ['2022', '2023', '2024', '2025', '2026', '2027']
      }
    },
    categorias: {
      labels: {
        '7d': ['Pessoal', 'Fornecedores', 'Marketing', 'Manutenção', 'Outros'],
        '30d': ['Pessoal', 'Fornecedores', 'Marketing', 'Manutenção', 'Outros'],
        '90d': ['Pessoal', 'Fornecedores', 'Marketing', 'Manutenção', 'Outros'],
        '1y': ['Pessoal', 'Fornecedores', 'Marketing', 'Manutenção', 'Outros']
      },
      values: {
        '7d': [12000, 8000, 5000, 4000, 2180],
        '30d': [48000, 32000, 20000, 16000, 18230],
        '90d': [144000, 96000, 60000, 48000, 54690],
        '1y': [576000, 384000, 240000, 192000, 218760]
      }
    },
    comparativo: {
      receitas: {
        '7d': [12000, 15000, 18000, 14000, 16000, 17000, 15230],
        '30d': [45000, 52000, 48000, 61000, 55000, 57450],
        '90d': [180000, 195000, 210000, 187000, 225000, 187450],
        '1y': [720000, 780000, 840000, 748000, 900000, 749800]
      },
      despesas: {
        '7d': [8000, 9500, 11000, 9800, 10500, 11200, 10180],
        '30d': [32000, 35000, 38000, 42000, 37000, 40230],
        '90d': [128000, 140000, 152000, 168000, 148000, 160920],
        '1y': [512000, 560000, 608000, 672000, 592000, 643680]
      },
      labels: {
        '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        '30d': ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        '90d': ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        '1y': ['2022', '2023', '2024', '2025', '2026', '2027']
      }
    }
  },
  tables: {
    contasReceber: {
      '7d': [
        { cliente: 'Transportadora XYZ', descricao: 'Manutenção empilhadeira', valor: '8.500', vencimento: '2025-09-25', status: 'Pendente' },
        { cliente: 'Indústria ABC', descricao: 'Venda empilhadeira nova', valor: '125.000', vencimento: '2025-09-30', status: 'Confirmado' },
        { cliente: 'Logística DEF', descricao: 'Peças de reposição', valor: '4.200', vencimento: '2025-09-20', status: 'Vencido' }
      ],
      '30d': [
        { cliente: 'Transportadora XYZ', descricao: 'Manutenção empilhadeira', valor: '8.500', vencimento: '2025-09-25', status: 'Pendente' },
        { cliente: 'Indústria ABC', descricao: 'Venda empilhadeira nova', valor: '125.000', vencimento: '2025-09-30', status: 'Confirmado' },
        { cliente: 'Logística DEF', descricao: 'Peças de reposição', valor: '4.200', vencimento: '2025-09-20', status: 'Vencido' },
        { cliente: 'Armazém GHI', descricao: 'Serviço de manutenção', valor: '3.800', vencimento: '2025-10-05', status: 'Pendente' },
        { cliente: 'Centro Dist. JKL', descricao: 'Locação mensal', valor: '15.000', vencimento: '2025-10-01', status: 'Confirmado' }
      ],
      '90d': [],
      '1y': []
    },
    contasPagar: {
      '7d': [
        { fornecedor: 'Toyota Material Handling', descricao: 'Peças originais', valor: '45.200', vencimento: '2025-09-28', status: 'Pendente' },
        { fornecedor: 'Imobiliária Santos', descricao: 'Aluguel galpão', valor: '12.500', vencimento: '2025-09-30', status: 'Urgente' }
      ],
      '30d': [
        { fornecedor: 'Toyota Material Handling', descricao: 'Peças originais', valor: '45.200', vencimento: '2025-09-28', status: 'Pendente' },
        { fornecedor: 'Imobiliária Santos', descricao: 'Aluguel galpão', valor: '12.500', vencimento: '2025-09-30', status: 'Urgente' },
        { fornecedor: 'Distribuidora de Energia', descricao: 'Energia elétrica', valor: '3.200', vencimento: '2025-10-05', status: 'Pendente' },
        { fornecedor: 'Oficina Mecânica Silva', descricao: 'Serviços terceirizados', valor: '8.900', vencimento: '2025-09-22', status: 'Urgente' },
        { fornecedor: 'Seguradora Alfa', descricao: 'Seguro frota', valor: '5.600', vencimento: '2025-10-10', status: 'Pendente' }
      ],
      '90d': [],
      '1y': []
    },
    historico: {
      '7d': [
        { data: '2025-09-20', descricao: 'Venda empilhadeira Toyota 3T', categoria: 'Vendas', tipo: 'Receita', valor: '125.000', saldo: '125.000' },
        { data: '2025-09-19', descricao: 'Compra de peças', categoria: 'Fornecedores', tipo: 'Despesa', valor: '15.600', saldo: '109.400' },
        { data: '2025-09-18', descricao: 'Manutenção preventiva', categoria: 'Serviços', tipo: 'Receita', valor: '8.500', saldo: '117.900' }
      ],
      '30d': [
        { data: '2025-09-20', descricao: 'Venda empilhadeira Toyota 3T', categoria: 'Vendas', tipo: 'Receita', valor: '125.000', saldo: '125.000' },
        { data: '2025-09-19', descricao: 'Compra de peças', categoria: 'Fornecedores', tipo: 'Despesa', valor: '15.600', saldo: '109.400' },
        { data: '2025-09-18', descricao: 'Manutenção preventiva', categoria: 'Serviços', tipo: 'Receita', valor: '8.500', saldo: '117.900' },
        { data: '2025-09-17', descricao: 'Salários funcionários', categoria: 'Pessoal', tipo: 'Despesa', valor: '45.000', saldo: '72.900' },
        { data: '2025-09-16', descricao: 'Locação mensal cliente JKL', categoria: 'Locação', tipo: 'Receita', valor: '15.000', saldo: '87.900' }
      ],
      '90d': [],
      '1y': []
    }
  },
  evolucao: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set'],
    receita: [380000, 420000, 450000, 380000, 520000, 485000, 510000, 475000, 485650],
    despesas: [250000, 280000, 295000, 265000, 310000, 287000, 295000, 305000, 287340],
    lucro: [130000, 140000, 155000, 115000, 210000, 198000, 215000, 170000, 198310]
  },
  categorias: {
    labels: ['Pessoal', 'Aluguel', 'Fornecedores', 'Marketing', 'Manutenção', 'Outros'],
    valores: [120000, 35000, 78000, 25000, 18000, 11340],
    cores: ['#dc8621', '#c48c4d', '#28a745', '#007bff', '#ffc107', '#6c757d']
  },
  contasReceber: [
    { id: 1, cliente: 'Transportadora XYZ', descricao: 'Manutenção empilhadeira', valor: 8500.00, vencimento: '2025-09-25', status: 'Pendente' },
    { id: 2, cliente: 'Indústria ABC', descricao: 'Venda empilhadeira nova', valor: 125000.00, vencimento: '2025-09-30', status: 'Confirmado' },
    { id: 3, cliente: 'Logística DEF', descricao: 'Peças de reposição', valor: 4200.00, vencimento: '2025-09-20', status: 'Vencido' },
    { id: 4, cliente: 'Armazém GHI', descricao: 'Serviço de manutenção', valor: 3800.00, vencimento: '2025-10-05', status: 'Pendente' },
    { id: 5, cliente: 'Centro Dist. JKL', descricao: 'Locação mensal', valor: 15000.00, vencimento: '2025-10-01', status: 'Confirmado' }
  ],
  contasPagar: [
    { id: 1, fornecedor: 'Toyota Material Handling', descricao: 'Peças originais', valor: 45200.00, vencimento: '2025-09-28', status: 'Pendente' },
    { id: 2, fornecedor: 'Imobiliária Santos', descricao: 'Aluguel galpão', valor: 12500.00, vencimento: '2025-09-30', status: 'Urgente' },
    { id: 3, fornecedor: 'Distribuidora de Energia', descricao: 'Energia elétrica', valor: 3200.00, vencimento: '2025-10-05', status: 'Pendente' },
    { id: 4, fornecedor: 'Oficina Mecânica Silva', descricao: 'Serviços terceirizados', valor: 8900.00, vencimento: '2025-09-22', status: 'Urgente' },
    { id: 5, fornecedor: 'Seguradora Alfa', descricao: 'Seguro frota', valor: 5600.00, vencimento: '2025-10-10', status: 'Pendente' }
  ],
  transacoes: [
    { id: 1, data: '2025-09-20', tipo: 'receita', descricao: 'Venda empilhadeira Toyota 3T', categoria: 'Vendas', valor: 125000.00, status: 'Confirmado' },
    { id: 2, data: '2025-09-19', tipo: 'despesa', descricao: 'Compra de peças', categoria: 'Fornecedores', valor: 15600.00, status: 'Pago' },
    { id: 3, data: '2025-09-18', tipo: 'receita', descricao: 'Manutenção preventiva', categoria: 'Serviços', valor: 8500.00, status: 'Confirmado' },
    { id: 4, data: '2025-09-17', tipo: 'despesa', descricao: 'Salários funcionários', categoria: 'Pessoal', valor: 45000.00, status: 'Pago' },
    { id: 5, data: '2025-09-16', tipo: 'receita', descricao: 'Locação mensal cliente JKL', categoria: 'Locação', valor: 15000.00, status: 'Confirmado' },
    { id: 6, data: '2025-09-15', tipo: 'despesa', descricao: 'Marketing digital', categoria: 'Marketing', valor: 3200.00, status: 'Pago' },
    { id: 7, data: '2025-09-14', tipo: 'receita', descricao: 'Venda de peças', categoria: 'Vendas', valor: 6800.00, status: 'Pendente' },
    { id: 8, data: '2025-09-13', tipo: 'despesa', descricao: 'Combustível e manutenção', categoria: 'Manutenção', valor: 2100.00, status: 'Pago' }
  ]
};

// Dados de Orçamentos
export const orcamentosData = {
  kpis: {
    '7d': {
      totalOrcamentos: '8',
      valorTotal: 'R$ 285.500',
      taxaAprovacao: '62.5%',
      tempoMedio: '12 dias'
    },
    '30d': {
      totalOrcamentos: '24',
      valorTotal: 'R$ 1.250.000',
      taxaAprovacao: '75.0%',
      tempoMedio: '15 dias'
    },
    '90d': {
      totalOrcamentos: '72',
      valorTotal: 'R$ 3.750.000',
      taxaAprovacao: '78.2%',
      tempoMedio: '14 dias'
    },
    '1y': {
      totalOrcamentos: '288',
      valorTotal: 'R$ 15.000.000',
      taxaAprovacao: '76.8%',
      tempoMedio: '13 dias'
    }
  },
  charts: {
    status: {
      labels: {
        '7d': ['Pendente', 'Enviado', 'Aprovado', 'Rejeitado'],
        '30d': ['Pendente', 'Enviado', 'Aprovado', 'Rejeitado'],
        '90d': ['Pendente', 'Enviado', 'Aprovado', 'Rejeitado'],
        '1y': ['Pendente', 'Enviado', 'Aprovado', 'Rejeitado']
      },
      values: {
        '7d': [3, 2, 5, 1],
        '30d': [6, 4, 18, 2],
        '90d': [18, 12, 54, 6],
        '1y': [72, 48, 216, 24]
      }
    },
    evolucao: {
      labels: {
        '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        '30d': ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        '90d': ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        '1y': ['2022', '2023', '2024', '2025', '2026', '2027']
      },
      valores: {
        '7d': [45000, 52000, 48000, 61000, 55000, 57450, 28550],
        '30d': [180000, 195000, 210000, 187000, 225000, 187450],
        '90d': [540000, 585000, 630000, 561000, 675000, 562350],
        '1y': [2160000, 2340000, 2520000, 2244000, 2700000, 2249400]
      }
    },
    categoria: {
      labels: {
        '7d': ['Venda Nova', 'Manutenção', 'Peças', 'Locação'],
        '30d': ['Venda Nova', 'Manutenção', 'Peças', 'Locação'],
        '90d': ['Venda Nova', 'Manutenção', 'Peças', 'Locação'],
        '1y': ['Venda Nova', 'Manutenção', 'Peças', 'Locação']
      },
      valores: {
        '7d': [150000, 85000, 35000, 15500],
        '30d': [750000, 425000, 175000, 77500],
        '90d': [2250000, 1275000, 525000, 232500],
        '1y': [9000000, 5100000, 2100000, 930000]
      }
    }
  },
  table: {
    '7d': [
      { id: 1, numero: 'ORC-2025-001', cliente: 'Transportadora XYZ', descricao: 'Empilhadeira Toyota 3T', valor: 'R$ 125.000', validade: '2025-10-15', status: 'Aprovado', observacoes: 'Cliente preferencial' },
      { id: 2, numero: 'ORC-2025-002', cliente: 'Indústria ABC', descricao: 'Manutenção Preventiva', valor: 'R$ 8.500', validade: '2025-10-18', status: 'Pendente', observacoes: 'Agendamento preferencial' },
      { id: 3, numero: 'ORC-2025-003', cliente: 'Logística DEF', descricao: 'Peças de Reposição', valor: 'R$ 4.200', validade: '2025-10-20', status: 'Enviado', observacoes: 'Urgente' }
    ],
    '30d': [
      { id: 1, numero: 'ORC-2025-001', cliente: 'Transportadora XYZ', descricao: 'Empilhadeira Toyota 3T', valor: 'R$ 125.000', validade: '2025-10-15', status: 'Aprovado', observacoes: 'Cliente preferencial' },
      { id: 2, numero: 'ORC-2025-002', cliente: 'Indústria ABC', descricao: 'Manutenção Preventiva', valor: 'R$ 8.500', validade: '2025-10-18', status: 'Pendente', observacoes: 'Agendamento preferencial' },
      { id: 3, numero: 'ORC-2025-003', cliente: 'Logística DEF', descricao: 'Peças de Reposição', valor: 'R$ 4.200', validade: '2025-10-20', status: 'Enviado', observacoes: 'Urgente' },
      { id: 4, numero: 'ORC-2025-004', cliente: 'Armazém GHI', descricao: 'Locação Mensal', valor: 'R$ 15.000', validade: '2025-10-25', status: 'Aprovado', observacoes: 'Contrato anual' },
      { id: 5, numero: 'ORC-2025-005', cliente: 'Centro Dist. JKL', descricao: 'Manutenção Corretiva', valor: 'R$ 12.800', validade: '2025-10-22', status: 'Rejeitado', observacoes: 'Cliente cancelou' }
    ],
    '90d': [],
    '1y': []
  }
};

// Dados de Ordens de Serviço
export const ordensServicoData = {
  kpis: {
    '7d': {
      totalOS: '12',
      osConcluidas: '8',
      tempoMedio: '5 dias',
      satisfacao: '92%'
    },
    '30d': {
      totalOS: '32',
      osConcluidas: '18',
      tempoMedio: '6 dias',
      satisfacao: '89%'
    },
    '90d': {
      totalOS: '96',
      osConcluidas: '54',
      tempoMedio: '6.5 dias',
      satisfacao: '87%'
    },
    '1y': {
      totalOS: '384',
      osConcluidas: '216',
      tempoMedio: '7 dias',
      satisfacao: '85%'
    }
  },
  charts: {
    status: {
      labels: {
        '7d': ['Pendente', 'Em Andamento', 'Concluída', 'Cancelada', 'Pausada'],
        '30d': ['Pendente', 'Em Andamento', 'Concluída', 'Cancelada', 'Pausada'],
        '90d': ['Pendente', 'Em Andamento', 'Concluída', 'Cancelada', 'Pausada'],
        '1y': ['Pendente', 'Em Andamento', 'Concluída', 'Cancelada', 'Pausada']
      },
      values: {
        '7d': [2, 3, 8, 0, 1],
        '30d': [6, 8, 18, 2, 3],
        '90d': [18, 24, 54, 6, 9],
        '1y': [72, 96, 216, 24, 36]
      }
    },
    tipos: {
      labels: {
        '7d': ['Manutenção Preventiva', 'Manutenção Corretiva', 'Instalação', 'Calibração'],
        '30d': ['Manutenção Preventiva', 'Manutenção Corretiva', 'Instalação', 'Calibração'],
        '90d': ['Manutenção Preventiva', 'Manutenção Corretiva', 'Instalação', 'Calibração'],
        '1y': ['Manutenção Preventiva', 'Manutenção Corretiva', 'Instalação', 'Calibração']
      },
      valores: {
        '7d': [5, 4, 2, 1],
        '30d': [15, 12, 6, 3],
        '90d': [45, 36, 18, 9],
        '1y': [180, 144, 72, 36]
      }
    },
    evolucao: {
      labels: {
        '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        '30d': ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        '90d': ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        '1y': ['2022', '2023', '2024', '2025', '2026', '2027']
      },
      criadas: {
        '7d': [2, 3, 2, 4, 3, 2, 1],
        '30d': [8, 12, 10, 15, 11, 9],
        '90d': [32, 48, 40, 60, 44, 36],
        '1y': [128, 192, 160, 240, 176, 144]
      },
      concluidas: {
        '7d': [1, 2, 2, 3, 2, 1, 1],
        '30d': [4, 6, 5, 8, 6, 5],
        '90d': [16, 24, 20, 32, 24, 20],
        '1y': [64, 96, 80, 128, 96, 80]
      }
    }
  },
  table: {
    '7d': [
      { id: 1, numero: 'OS-2025-001', cliente: 'Transportadora XYZ', equipamento: 'Empilhadeira Toyota 3T', tipo: 'Manutenção Preventiva', tecnico: 'João Silva', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Manutenção programada' },
      { id: 2, numero: 'OS-2025-002', cliente: 'Indústria ABC', equipamento: 'Empilhadeira Hyster 2.5T', tipo: 'Manutenção Corretiva', tecnico: 'Maria Santos', status: 'Pendente', prioridade: 'Alta', descricao: 'Problema no sistema hidráulico' },
      { id: 3, numero: 'OS-2025-003', cliente: 'Logística DEF', equipamento: 'Empilhadeira Jungheinrich', tipo: 'Calibração', tecnico: 'Pedro Costa', status: 'Concluída', prioridade: 'Normal', descricao: 'Calibração de sensores' }
    ],
    '30d': [
      { id: 1, numero: 'OS-2025-001', cliente: 'Transportadora XYZ', equipamento: 'Empilhadeira Toyota 3T', tipo: 'Manutenção Preventiva', tecnico: 'João Silva', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Manutenção programada' },
      { id: 2, numero: 'OS-2025-002', cliente: 'Indústria ABC', equipamento: 'Empilhadeira Hyster 2.5T', tipo: 'Manutenção Corretiva', tecnico: 'Maria Santos', status: 'Pendente', prioridade: 'Alta', descricao: 'Problema no sistema hidráulico' },
      { id: 3, numero: 'OS-2025-003', cliente: 'Logística DEF', equipamento: 'Empilhadeira Jungheinrich', tipo: 'Calibração', tecnico: 'Pedro Costa', status: 'Concluída', prioridade: 'Normal', descricao: 'Calibração de sensores' },
      { id: 4, numero: 'OS-2025-004', cliente: 'Armazém GHI', equipamento: 'Empilhadeira Yale', tipo: 'Instalação', tecnico: 'Ana Oliveira', status: 'Concluída', prioridade: 'Normal', descricao: 'Instalação de sistema de segurança' },
      { id: 5, numero: 'OS-2025-005', cliente: 'Centro Dist. JKL', equipamento: 'Empilhadeira Crown', tipo: 'Manutenção Preventiva', tecnico: 'Carlos Lima', status: 'Pausada', prioridade: 'Baixa', descricao: 'Aguardando peças' }
    ],
    '90d': [
      { id: 1, numero: 'OS-2025-001', cliente: 'Transportadora XYZ', equipamento: 'Empilhadeira Toyota 3T', tipo: 'Manutenção Preventiva', tecnico: 'João Silva', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Manutenção programada' },
      { id: 2, numero: 'OS-2025-002', cliente: 'Indústria ABC', equipamento: 'Empilhadeira Hyster 2.5T', tipo: 'Manutenção Corretiva', tecnico: 'Maria Santos', status: 'Pendente', prioridade: 'Alta', descricao: 'Problema no sistema hidráulico' },
      { id: 3, numero: 'OS-2025-003', cliente: 'Logística DEF', equipamento: 'Empilhadeira Jungheinrich', tipo: 'Calibração', tecnico: 'Pedro Costa', status: 'Concluída', prioridade: 'Normal', descricao: 'Calibração de sensores' },
      { id: 4, numero: 'OS-2025-004', cliente: 'Armazém GHI', equipamento: 'Empilhadeira Yale', tipo: 'Instalação', tecnico: 'Ana Oliveira', status: 'Concluída', prioridade: 'Normal', descricao: 'Instalação de sistema de segurança' },
      { id: 5, numero: 'OS-2025-005', cliente: 'Centro Dist. JKL', equipamento: 'Empilhadeira Crown', tipo: 'Manutenção Preventiva', tecnico: 'Carlos Lima', status: 'Pausada', prioridade: 'Baixa', descricao: 'Aguardando peças' },
      { id: 6, numero: 'OS-2025-006', cliente: 'Distribuidora MNO', equipamento: 'Empilhadeira Linde', tipo: 'Manutenção Corretiva', tecnico: 'Roberto Alves', status: 'Concluída', prioridade: 'Urgente', descricao: 'Reparo no sistema de direção' },
      { id: 7, numero: 'OS-2025-007', cliente: 'Logística PQR', equipamento: 'Empilhadeira Still', tipo: 'Calibração', tecnico: 'Fernanda Rocha', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Calibração de sistema de elevação' }
    ],
    '1y': [
      { id: 1, numero: 'OS-2025-001', cliente: 'Transportadora XYZ', equipamento: 'Empilhadeira Toyota 3T', tipo: 'Manutenção Preventiva', tecnico: 'João Silva', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Manutenção programada' },
      { id: 2, numero: 'OS-2025-002', cliente: 'Indústria ABC', equipamento: 'Empilhadeira Hyster 2.5T', tipo: 'Manutenção Corretiva', tecnico: 'Maria Santos', status: 'Pendente', prioridade: 'Alta', descricao: 'Problema no sistema hidráulico' },
      { id: 3, numero: 'OS-2025-003', cliente: 'Logística DEF', equipamento: 'Empilhadeira Jungheinrich', tipo: 'Calibração', tecnico: 'Pedro Costa', status: 'Concluída', prioridade: 'Normal', descricao: 'Calibração de sensores' },
      { id: 4, numero: 'OS-2025-004', cliente: 'Armazém GHI', equipamento: 'Empilhadeira Yale', tipo: 'Instalação', tecnico: 'Ana Oliveira', status: 'Concluída', prioridade: 'Normal', descricao: 'Instalação de sistema de segurança' },
      { id: 5, numero: 'OS-2025-005', cliente: 'Centro Dist. JKL', equipamento: 'Empilhadeira Crown', tipo: 'Manutenção Preventiva', tecnico: 'Carlos Lima', status: 'Pausada', prioridade: 'Baixa', descricao: 'Aguardando peças' },
      { id: 6, numero: 'OS-2025-006', cliente: 'Distribuidora MNO', equipamento: 'Empilhadeira Linde', tipo: 'Manutenção Corretiva', tecnico: 'Roberto Alves', status: 'Concluída', prioridade: 'Urgente', descricao: 'Reparo no sistema de direção' },
      { id: 7, numero: 'OS-2025-007', cliente: 'Logística PQR', equipamento: 'Empilhadeira Still', tipo: 'Calibração', tecnico: 'Fernanda Rocha', status: 'Em Andamento', prioridade: 'Normal', descricao: 'Calibração de sistema de elevação' },
      { id: 8, numero: 'OS-2025-008', cliente: 'Centro Logístico STU', equipamento: 'Empilhadeira Mitsubishi', tipo: 'Instalação', tecnico: 'Lucas Ferreira', status: 'Concluída', prioridade: 'Normal', descricao: 'Instalação de sistema de monitoramento' },
      { id: 9, numero: 'OS-2025-009', cliente: 'Armazém VWX', equipamento: 'Empilhadeira Komatsu', tipo: 'Manutenção Preventiva', tecnico: 'Patricia Mendes', status: 'Cancelada', prioridade: 'Baixa', descricao: 'Cancelada por solicitação do cliente' },
      { id: 10, numero: 'OS-2025-010', cliente: 'Distribuidora YZA', equipamento: 'Empilhadeira TCM', tipo: 'Manutenção Corretiva', tecnico: 'Diego Souza', status: 'Em Andamento', prioridade: 'Alta', descricao: 'Reparo no sistema de freio' }
    ]
  },
  // Status geral das ordens de serviço
  statusGeral: {
    labels: ['Pendente', 'Em Andamento', 'Aguardando Peças', 'Concluída', 'Cancelada'],
    valores: [6, 8, 3, 18, 2],
    cores: ['#ffc107', '#17a2b8', '#fd7e14', '#28a745', '#dc3545']
  }
};

// Dados de Clientes
export const clientesData = {
  kpis: {
    '7d': {
      totalClientes: '45',
      novosClientes: '3',
      receitaClientes: 'R$ 45.230',
      satisfacaoMedia: '89%'
    },
    '30d': {
      totalClientes: '45',
      novosClientes: '12',
      receitaClientes: 'R$ 187.450',
      satisfacaoMedia: '87%'
    },
    '90d': {
      totalClientes: '45',
      novosClientes: '36',
      receitaClientes: 'R$ 562.340',
      satisfacaoMedia: '85%'
    },
    '1y': {
      totalClientes: '45',
      novosClientes: '144',
      receitaClientes: 'R$ 2.248.960',
      satisfacaoMedia: '83%'
    }
  },
  charts: {
    segmento: {
      labels: {
        '7d': ['Industrial', 'Comercial', 'Residencial', 'Logística', 'Construção'],
        '30d': ['Industrial', 'Comercial', 'Residencial', 'Logística', 'Construção'],
        '90d': ['Industrial', 'Comercial', 'Residencial', 'Logística', 'Construção'],
        '1y': ['Industrial', 'Comercial', 'Residencial', 'Logística', 'Construção']
      },
      values: {
        '7d': [12, 15, 8, 7, 3],
        '30d': [12, 15, 8, 7, 3],
        '90d': [12, 15, 8, 7, 3],
        '1y': [12, 15, 8, 7, 3]
      }
    },
    topClientes: {
      labels: {
        '7d': ['Transportadora XYZ', 'Indústria ABC', 'Logística DEF', 'Armazém GHI', 'Centro Dist. JKL'],
        '30d': ['Transportadora XYZ', 'Indústria ABC', 'Logística DEF', 'Armazém GHI', 'Centro Dist. JKL'],
        '90d': ['Transportadora XYZ', 'Indústria ABC', 'Logística DEF', 'Armazém GHI', 'Centro Dist. JKL'],
        '1y': ['Transportadora XYZ', 'Indústria ABC', 'Logística DEF', 'Armazém GHI', 'Centro Dist. JKL']
      },
      valores: {
        '7d': [125000, 89500, 45200, 32100, 28500],
        '30d': [125000, 89500, 45200, 32100, 28500],
        '90d': [375000, 268500, 135600, 96300, 85500],
        '1y': [1500000, 1074000, 542400, 385200, 342000]
      }
    },
    novosClientes: {
      labels: {
        '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        '30d': ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        '90d': ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        '1y': ['2022', '2023', '2024', '2025', '2026', '2027']
      },
      valores: {
        '7d': [1, 2, 0, 1, 1, 0, 0],
        '30d': [4, 6, 5, 8, 6, 5],
        '90d': [12, 18, 15, 24, 18, 15],
        '1y': [48, 72, 60, 96, 72, 60]
      }
    }
  },
  clientes: {
    '7d': [
      { id: 1, nome: 'Transportadora XYZ Ltda', empresa: 'Transportadora XYZ', email: 'contato@xyz.com', telefone: '(11) 99999-1234', segmento: 'Industrial', receita: '125.000' },
      { id: 2, nome: 'Indústria ABC S.A.', empresa: 'Indústria ABC', email: 'vendas@abc.com', telefone: '(11) 98888-5678', segmento: 'Industrial', receita: '89.500' },
      { id: 3, nome: 'Logística DEF Ltda', empresa: 'Logística DEF', email: 'admin@def.com', telefone: '(11) 97777-9012', segmento: 'Logística', receita: '45.200' }
    ],
    '30d': [
      { id: 1, nome: 'Transportadora XYZ Ltda', empresa: 'Transportadora XYZ', email: 'contato@xyz.com', telefone: '(11) 99999-1234', segmento: 'Industrial', receita: '125.000' },
      { id: 2, nome: 'Indústria ABC S.A.', empresa: 'Indústria ABC', email: 'vendas@abc.com', telefone: '(11) 98888-5678', segmento: 'Industrial', receita: '89.500' },
      { id: 3, nome: 'Logística DEF Ltda', empresa: 'Logística DEF', email: 'admin@def.com', telefone: '(11) 97777-9012', segmento: 'Logística', receita: '45.200' },
      { id: 4, nome: 'Armazém GHI Ltda', empresa: 'Armazém GHI', email: 'gerencia@ghi.com', telefone: '(11) 96666-3456', segmento: 'Comercial', receita: '32.100' },
      { id: 5, nome: 'Centro Distribuição JKL', empresa: 'Centro Dist. JKL', email: 'operacoes@jkl.com', telefone: '(11) 95555-7890', segmento: 'Logística', receita: '28.500' },
      { id: 6, nome: 'Construtora MNO Ltda', empresa: 'Construtora MNO', email: 'projetos@mno.com', telefone: '(11) 94444-1234', segmento: 'Construção', receita: '22.800' },
      { id: 7, nome: 'Supermercado PQR', empresa: 'Supermercado PQR', email: 'compras@pqr.com', telefone: '(11) 93333-5678', segmento: 'Comercial', receita: '18.900' },
      { id: 8, nome: 'Fábrica STU S.A.', empresa: 'Fábrica STU', email: 'producao@stu.com', telefone: '(11) 92222-9012', segmento: 'Industrial', receita: '67.300' }
    ],
    '90d': [],
    '1y': []
  }
};

// Utilitários
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

export const getStatusClass = (status) => {
  const statusMap = {
    'Pendente': 'status-pending',
    'Confirmado': 'status-approved',
    'Vencido': 'status-overdue',
    'Aprovado': 'status-approved',
    'Rejeitado': 'status-rejected',
    'Concluído': 'status-approved',
    'Em Andamento': 'status-pending',
    'Aguardando Peças': 'status-pending',
    'Urgente': 'status-overdue',
    'Pago': 'status-approved'
  };
  return statusMap[status] || 'status-pending';
};