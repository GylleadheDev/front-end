import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { KPICard } from '../components/ui/KPICard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { 
  TrendingUp, 
  DollarSign, 
  Percent, 
  AlertTriangle,
  BarChart3,
  TrendingDown,
  Eye,
  Edit,
  Filter
} from 'lucide-react';
import { dashboardData, formatCurrency, formatDate, getStatusClass } from '../data/mockData.jsx';
import Chart from 'react-apexcharts';

const Dashboard = () => {
  const [currentPeriod, setCurrentPeriod] = useState(30);
  const [chartData, setChartData] = useState(dashboardData);

  const apexOptions = {
    theme: {
      mode: 'dark'
    },
    chart: {
      background: 'transparent',
      foreColor: '#ffffff',
      fontFamily: 'Segoe UI, sans-serif',
      toolbar: { show: false },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800
      }
    },
    grid: {
      borderColor: '#333333',
      strokeDashArray: 0
    },
    tooltip: {
      theme: 'dark'
    },
    legend: {
      labels: { colors: '#ffffff' }
    }
  };

  const fluxoCaixaOptions = {
    ...apexOptions,
    stroke: {
      curve: 'smooth',
      width: 3
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100]
      }
    },
    xaxis: {
      categories: chartData.fluxoCaixa.labels
    },
    yaxis: {
      labels: {
        formatter: (value) => 'R$ ' + (value / 1000).toFixed(0) + 'k'
      }
    },
    markers: {
      size: 5,
      strokeColors: '#ffffff',
      strokeWidth: 2
    }
  };

  const faturamentoOptions = {
    ...apexOptions,
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '60%'
      }
    },
    xaxis: {
      categories: chartData.faturamentoMensal.labels
    },
    yaxis: {
      labels: {
        formatter: (value) => 'R$ ' + (value / 1000).toFixed(0) + 'k'
      }
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        gradientToColors: ['#c48c4d'],
        shadeIntensity: 1,
        type: 'vertical',
        opacityFrom: 1,
        opacityTo: 0.8
      }
    }
  };

  const inadimplenciaOptions = {
    ...apexOptions,
    labels: chartData.inadimplencia.labels,
    colors: chartData.inadimplencia.cores,
    plotOptions: {
      pie: {
        donut: {
          size: '60%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total',
              formatter: () => '100%'
            }
          }
        }
      }
    },
    legend: {
      position: 'bottom',
      fontSize: '12px'
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => val.toFixed(1) + '%'
    }
  };

  const mockContas = [
    { descricao: 'Aluguel Galpão', tipo: 'Pagar', valor: 12500.00, vencimento: '2025-09-25', status: 'Pendente' },
    { descricao: 'Vendas Setembro', tipo: 'Receber', valor: 485650.00, vencimento: '2025-09-30', status: 'Confirmado' },
    { descricao: 'Fornecedor Peças', tipo: 'Pagar', valor: 45200.00, vencimento: '2025-09-28', status: 'Pendente' },
    { descricao: 'Manutenção Cliente A', tipo: 'Receber', valor: 8500.00, vencimento: '2025-09-22', status: 'Vencido' }
  ];

  const mockOrcamentos = [
    { cliente: 'Transportadora XYZ', valor: 125000.00, data: '2025-09-15', status: 'Aprovado' },
    { cliente: 'Indústria ABC', valor: 89500.00, data: '2025-09-18', status: 'Pendente' },
    { cliente: 'Logística DEF', valor: 156000.00, data: '2025-09-10', status: 'Rejeitado' },
    { cliente: 'Armazém GHI', valor: 67800.00, data: '2025-09-20', status: 'Aprovado' }
  ];

  const mockOS = [
    { os: 'OS-2025-001', cliente: 'Transportadora XYZ', equipamento: 'Empilhadeira Toyota 3T', tipo: 'Manutenção', valor: 2500.00, status: 'Concluído', data: '2025-09-18' },
    { os: 'OS-2025-002', cliente: 'Indústria ABC', equipamento: 'Empilhadeira Hyster 2.5T', tipo: 'Peças Próprias', valor: 4200.00, status: 'Em Andamento', data: '2025-09-19' },
    { os: 'OS-2025-003', cliente: 'Logística DEF', equipamento: 'Empilhadeira Caterpillar 4T', tipo: 'Fornecedor', valor: 6800.00, status: 'Aguardando Peças', data: '2025-09-17' }
  ];

  return (
    <Layout title="Dashboard" subtitle="Visão geral do desempenho do negócio">
      {/* KPIs Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          icon={TrendingUp}
          title="Faturamento Mensal"
          value={formatCurrency(chartData.kpis.faturamentoMensal)}
          change="+12.5%"
          changeType="positive"
        />
        <KPICard
          icon={TrendingDown}
          title="Despesas"
          value={formatCurrency(chartData.kpis.despesas)}
          change="+5.2%"
          changeType="negative"
        />
        <KPICard
          icon={Percent}
          title="Margem de Lucro"
          value={`${chartData.kpis.margemLucro}%`}
          change="+2.1%"
          changeType="positive"
        />
        <KPICard
          icon={AlertTriangle}
          title="Inadimplência"
          value={`${chartData.kpis.inadimplencia}%`}
          change="+0.8%"
          changeType="negative"
        />
      </section>

      {/* Charts Section */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Fluxo de Caixa Chart */}
        <div className="xl:col-span-2 bg-theme-surface border border-theme-border rounded-lg p-6 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-theme-text text-lg font-semibold">Fluxo de Caixa</h3>
            <p className="text-theme-text-secondary text-sm">Entradas vs Saídas</p>
          </div>
          <Chart
            options={fluxoCaixaOptions}
            series={[
              {
                name: 'Entradas',
                data: chartData.fluxoCaixa.entradas,
                color: '#dc8621'
              },
              {
                name: 'Saídas',
                data: chartData.fluxoCaixa.saidas,
                color: '#c48c4d'
              }
            ]}
            type="line"
            height={300}
          />
        </div>

        {/* Inadimplência Chart */}
        <div className="bg-theme-surface border border-theme-border rounded-lg p-6 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-theme-text text-lg font-semibold">Inadimplência</h3>
            <p className="text-theme-text-secondary text-sm">Distribuição por categoria</p>
          </div>
          <Chart
            options={inadimplenciaOptions}
            series={chartData.inadimplencia.valores}
            type="donut"
            height={300}
          />
        </div>
      </section>

      {/* Tables Section */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Contas a Pagar/Receber */}
        <div className="bg-theme-surface border border-theme-border rounded-lg overflow-hidden 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center p-6 bg-theme-surface-hover border-b border-theme-border">
            <h3 className="text-theme-text text-lg font-semibold">Contas a Pagar/Receber</h3>
            <button className="p-2 hover:bg-theme-surface rounded-lg transition-colors">
              <Filter size={16} className="text-theme-text-secondary" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-theme-surface-hover border-b border-theme-border">
                <tr>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Descrição</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Tipo</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Valor</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Vencimento</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockContas.map((conta, index) => (
                  <tr key={index} className="border-b border-theme-border hover:bg-theme-surface-hover transition-colors">
                    <td className="p-4 text-theme-text text-sm">{conta.descricao}</td>
                    <td className="p-4 text-theme-text text-sm">{conta.tipo}</td>
                    <td className={`p-4 text-sm font-semibold ${conta.tipo === 'Receber' ? 'text-success' : 'text-danger'}`}>
                      {formatCurrency(conta.valor)}
                    </td>
                    <td className="p-4 text-theme-text text-sm">{formatDate(conta.vencimento)}</td>
                    <td className="p-4">
                      <StatusBadge status={conta.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Orçamentos */}
        <div className="bg-theme-surface border border-theme-border rounded-lg overflow-hidden 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center p-6 bg-theme-surface-hover border-b border-theme-border">
            <h3 className="text-theme-text text-lg font-semibold">Orçamentos</h3>
            <button className="p-2 hover:bg-theme-surface rounded-lg transition-colors">
              <Filter size={16} className="text-theme-text-secondary" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-theme-surface-hover border-b border-theme-border">
                <tr>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Cliente</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Valor</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Data</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Status</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {mockOrcamentos.map((orcamento, index) => (
                  <tr key={index} className="border-b border-theme-border hover:bg-theme-surface-hover transition-colors">
                    <td className="p-4 text-theme-text text-sm">{orcamento.cliente}</td>
                    <td className="p-4 text-success text-sm font-semibold">{formatCurrency(orcamento.valor)}</td>
                    <td className="p-4 text-theme-text text-sm">{formatDate(orcamento.data)}</td>
                    <td className="p-4">
                      <StatusBadge status={orcamento.status} />
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        <button className="p-1.5 hover:bg-primary/10 hover:text-primary rounded-md transition-colors">
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 hover:bg-primary/10 hover:text-primary rounded-md transition-colors">
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Ordens de Serviço Table */}
      <section>
        <div className="bg-theme-surface border border-theme-border rounded-lg overflow-hidden 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center p-6 bg-theme-surface-hover border-b border-theme-border">
            <h3 className="text-theme-text text-lg font-semibold">Ordens de Serviço</h3>
            <button className="p-2 hover:bg-theme-surface rounded-lg transition-colors">
              <Filter size={16} className="text-theme-text-secondary" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-theme-surface-hover border-b border-theme-border">
                <tr>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">O.S.</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Cliente</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Equipamento</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Tipo</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Valor</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Status</th>
                  <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Data</th>
                </tr>
              </thead>
              <tbody>
                {mockOS.map((os, index) => (
                  <tr key={index} className="border-b border-theme-border hover:bg-theme-surface-hover transition-colors">
                    <td className="p-4 text-theme-text text-sm font-semibold">{os.os}</td>
                    <td className="p-4 text-theme-text text-sm">{os.cliente}</td>
                    <td className="p-4 text-theme-text text-sm">{os.equipamento}</td>
                    <td className="p-4 text-theme-text text-sm">{os.tipo}</td>
                    <td className="p-4 text-success text-sm font-semibold">{formatCurrency(os.valor)}</td>
                    <td className="p-4">
                      <StatusBadge status={os.status} />
                    </td>
                    <td className="p-4 text-theme-text text-sm">{formatDate(os.data)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
