import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { KPICard } from '../components/ui/KPICard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard,
  Plus,
  Filter,
  Download
} from 'lucide-react';
import Chart from 'react-apexcharts';
import { financialData } from '../data/mockData.jsx';

const Financeiro = () => {
  const [activePeriod, setActivePeriod] = useState('30d');
  const [showModal, setShowModal] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    type: 'receita',
    description: '',
    amount: '',
    dueDate: '',
    category: ''
  });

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

  const evolucaoOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'area',
      height: 300
    },
    xaxis: {
      categories: financialData.charts.evolucao.labels[activePeriod]
    },
    colors: ['#10B981', '#EF4444'],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.1
      }
    },
    stroke: {
      curve: 'smooth',
      width: 2
    }
  };

  const categoriasOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'donut',
      height: 300
    },
    labels: financialData.charts.categorias.labels[activePeriod],
    colors: ['#8B5CF6', '#F59E0B', '#10B981', '#EF4444', '#6366F1'],
    legend: {
      position: 'bottom',
      labels: { colors: '#ffffff' }
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#ffffff']
      }
    }
  };

  const comparativoOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'bar',
      height: 300
    },
    xaxis: {
      categories: financialData.charts.comparativo.labels[activePeriod]
    },
    colors: ['#10B981', '#EF4444'],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '60%'
      }
    }
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    console.log('Nova transação:', newTransaction);
    setShowModal(false);
    setNewTransaction({
      type: 'receita',
      description: '',
      amount: '',
      dueDate: '',
      category: ''
    });
  };

  return (
    <Layout title="Financeiro" subtitle="Gestão financeira completa da empresa">
      <div className="space-y-6">
        {/* Filtros */}
        <div className="flex flex-wrap gap-2">
          {['7d', '30d', '90d', '1y'].map(period => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activePeriod === period
                  ? 'bg-primary text-theme-text'
                  : 'bg-theme-surface-hover text-theme-text-secondary hover:bg-theme-surface border border-theme-border'
              }`}
            >
              {period === '7d' ? '7 dias' : period === '30d' ? '30 dias' : period === '90d' ? '90 dias' : '1 ano'}
            </button>
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Receita Total"
            value={`R$ ${financialData.kpis[activePeriod].receitaTotal}`}
            icon={TrendingUp}
            trend="up"
            change="+8.2%"
          />
          <KPICard
            title="Despesas Total"
            value={`R$ ${financialData.kpis[activePeriod].despesasTotal}`}
            icon={TrendingDown}
            trend="down"
            change="-3.1%"
          />
          <KPICard
            title="Saldo do Mês"
            value={`R$ ${financialData.kpis[activePeriod].saldoMes}`}
            icon={DollarSign}
            trend="up"
            change="+12.5%"
          />
          <KPICard
            title="Margem de Lucro"
            value={`${financialData.kpis[activePeriod].margemLucro}%`}
            icon={CreditCard}
            trend="up"
            change="+2.1%"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-theme-surface border border-theme-border rounded-lg p-6 hover:border-primary/20 hover:shadow-sm transition-all duration-200">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Evolução Financeira</h3>
            <Chart
              options={evolucaoOptions}
              series={[
                {
                  name: 'Receitas',
                  data: financialData.charts.evolucao.receitas[activePeriod]
                },
                {
                  name: 'Despesas',
                  data: financialData.charts.evolucao.despesas[activePeriod]
                }
              ]}
              type="area"
              height={300}
            />
          </div>
          <div className="bg-theme-surface border border-theme-border rounded-lg p-6 hover:border-primary/20 hover:shadow-sm transition-all duration-200">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Categorias de Despesas</h3>
            <Chart
              options={categoriasOptions}
              series={financialData.charts.categorias.values[activePeriod]}
              type="donut"
              height={300}
            />
          </div>
        </div>

        <div className="bg-theme-surface border border-theme-border rounded-lg p-6 hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <h3 className="text-theme-text text-lg font-semibold mb-4">Comparativo Mensal</h3>
          <Chart
            options={comparativoOptions}
            series={[
              {
                name: 'Receitas',
                data: financialData.charts.comparativo.receitas[activePeriod]
              },
              {
                name: 'Despesas',
                data: financialData.charts.comparativo.despesas[activePeriod]
              }
            ]}
            type="bar"
            height={300}
          />
        </div>

        {/* Tabelas */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Contas a Receber */}
          <div className="bg-theme-surface border border-theme-border rounded-lg overflow-hidden hover:border-primary/20 hover:shadow-sm transition-all duration-200">
            <div className="flex justify-between items-center p-6 bg-theme-surface-hover border-b border-theme-border">
              <h3 className="text-theme-text text-lg font-semibold">Contas a Receber</h3>
              <button className="p-2 hover:bg-theme-surface rounded-lg transition-colors">
                <Filter size={16} className="text-theme-text-secondary" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-theme-surface-hover border-b border-theme-border">
                  <tr>
                    <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Cliente</th>
                    <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Descrição</th>
                    <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Valor</th>
                    <th className="text-left p-4 text-theme-text-secondary text-sm font-medium">Vencimento</th>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {financialData.tables.contasReceber[activePeriod].map((conta, index) => (
                    <tr key={index} className="border-b border-custom hover:bg-surface-hover transition-colors">
                      <td className="p-4 text-theme-text text-sm">{conta.cliente}</td>
                      <td className="p-4 text-theme-text text-sm">{conta.descricao}</td>
                      <td className="p-4 text-theme-text text-sm">R$ {conta.valor}</td>
                      <td className="p-4 text-theme-text text-sm">{conta.vencimento}</td>
                      <td className="p-4">
                        <StatusBadge status={conta.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Contas a Pagar */}
          <div className="bg-surface border border-custom rounded-xl overflow-hidden hover:border-primary transition-colors">
            <div className="flex justify-between items-center p-6 bg-surface-hover border-b border-custom">
              <h3 className="text-theme-text text-lg font-semibold">Contas a Pagar</h3>
              <button className="p-2 hover:bg-surface rounded-lg transition-colors">
                <Filter size={16} className="text-secondary" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface-hover border-b border-custom">
                  <tr>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Fornecedor</th>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Descrição</th>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Valor</th>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Vencimento</th>
                    <th className="text-left p-4 text-secondary text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {financialData.tables.contasPagar[activePeriod].map((conta, index) => (
                    <tr key={index} className="border-b border-custom hover:bg-surface-hover transition-colors">
                      <td className="p-4 text-theme-text text-sm">{conta.fornecedor}</td>
                      <td className="p-4 text-theme-text text-sm">{conta.descricao}</td>
                      <td className="p-4 text-theme-text text-sm">R$ {conta.valor}</td>
                      <td className="p-4 text-theme-text text-sm">{conta.vencimento}</td>
                      <td className="p-4">
                        <StatusBadge status={conta.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Histórico de Transações */}
        <div className="bg-surface border border-custom rounded-xl overflow-hidden hover:border-primary transition-colors">
          <div className="flex justify-between items-center p-6 bg-surface-hover border-b border-custom">
            <h3 className="text-theme-text text-lg font-semibold">Histórico de Transações</h3>
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Filter size={16} className="text-secondary" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-hover border-b border-custom">
                <tr>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Data</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Descrição</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Categoria</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Valor</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {financialData.tables.historico[activePeriod].map((transacao, index) => (
                  <tr key={index} className="border-b border-custom hover:bg-surface-hover transition-colors">
                    <td className="p-4 text-theme-text text-sm">{transacao.data}</td>
                    <td className="p-4 text-theme-text text-sm">{transacao.descricao}</td>
                    <td className="p-4 text-theme-text text-sm">{transacao.categoria}</td>
                    <td className={`p-4 text-sm font-semibold ${transacao.tipo === 'Receita' ? 'text-success' : 'text-danger'}`}>
                      {transacao.tipo === 'Receita' ? '+' : '-'} R$ {transacao.valor}
                    </td>
                    <td className="p-4 text-theme-text text-sm">R$ {transacao.saldo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Nova Transação */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface border border-custom rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Nova Transação</h3>
            <form onSubmit={handleAddTransaction}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Tipo</label>
                  <select
                    value={newTransaction.type}
                    onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text"
                    required
                  >
                    <option value="receita">Receita</option>
                    <option value="despesa">Despesa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Descrição</label>
                  <input
                    type="text"
                    value={newTransaction.description}
                    onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Valor</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newTransaction.amount}
                    onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Data de Vencimento</label>
                  <input
                    type="date"
                    value={newTransaction.dueDate}
                    onChange={(e) => setNewTransaction({...newTransaction, dueDate: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Categoria</label>
                  <input
                    type="text"
                    value={newTransaction.category}
                    onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-secondary bg-surface-hover border border-custom rounded-lg hover:bg-surface transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-theme-text rounded-lg hover:bg-primary/80 transition-colors"
                >
                  Adicionar Transação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Financeiro;