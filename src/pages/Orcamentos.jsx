import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { KPICard } from '../components/ui/KPICard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { 
  FileText, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Plus,
  Filter,
  Download,
  Edit,
  Copy,
  Check,
  X
} from 'lucide-react';
import Chart from 'react-apexcharts';
import { orcamentosData } from '../data/mockData.jsx';

const Orcamentos = () => {
  const [activePeriod, setActivePeriod] = useState('30d');
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingOrcamento, setEditingOrcamento] = useState(null);
  const [selectedOrcamento, setSelectedOrcamento] = useState(null);
  const [newOrcamento, setNewOrcamento] = useState({
    cliente: '',
    descricao: '',
    valor: '',
    validade: '',
    observacoes: ''
  });

  // Dados dos KPIs baseados no período ativo
  const kpiData = orcamentosData.kpis[activePeriod];

  // Configurações dos gráficos com tema escuro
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

  const statusOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'donut',
      height: 300
    },
    labels: orcamentosData.charts.status.labels[activePeriod],
    colors: ['#10B981', '#F59E0B', '#EF4444', '#6366F1'],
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

  const evolucaoOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'line',
      height: 300
    },
    xaxis: {
      categories: orcamentosData.charts.evolucao.labels[activePeriod]
    },
    colors: ['#8B5CF6'],
    stroke: {
      curve: 'smooth',
      width: 3
    }
  };

  const categoriaOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'bar',
      height: 300
    },
    xaxis: {
      categories: orcamentosData.charts.categoria.labels[activePeriod]
    },
    colors: ['#10B981'],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '60%'
      }
    }
  };

  const populateTable = () => {
    const table = document.getElementById('orcamentos-table');
    if (table) {
      const tbody = table.querySelector('tbody');
      tbody.innerHTML = '';
      
      orcamentosData.table[activePeriod].forEach(orcamento => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${orcamento.numero}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${orcamento.cliente}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${orcamento.descricao}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">R$ ${orcamento.valor}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${orcamento.validade}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(orcamento.status)}">
              ${orcamento.status}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            <div class="flex space-x-2">
              <button onclick="viewOrcamento(${orcamento.id})" class="text-blue-600 hover:text-blue-800">
                Ver
              </button>
              <button onclick="editOrcamento(${orcamento.id})" class="text-green-600 hover:text-green-800">
                Editar
              </button>
              <button onclick="duplicateOrcamento(${orcamento.id})" class="text-purple-600 hover:text-purple-800">
                Duplicar
              </button>
              ${orcamento.status === 'Pendente' ? `
                <button onclick="approveOrcamento(${orcamento.id})" class="text-green-600 hover:text-green-800">
                  Aprovar
                </button>
              ` : ''}
              <button onclick="removeOrcamento(${orcamento.id})" class="text-red-600 hover:text-red-800">
                Remover
              </button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aprovado': return 'bg-green-100 text-green-800';
      case 'Pendente': return 'bg-yellow-100 text-yellow-800';
      case 'Rejeitado': return 'bg-red-100 text-red-800';
      case 'Expirado': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddOrcamento = (e) => {
    e.preventDefault();
    console.log('Novo orçamento:', newOrcamento);
    setShowModal(false);
    setNewOrcamento({
      cliente: '',
      descricao: '',
      valor: '',
      validade: '',
      observacoes: ''
    });
  };

  const handleEditOrcamento = (e) => {
    e.preventDefault();
    console.log('Editar orçamento:', editingOrcamento);
    setShowModal(false);
    setEditingOrcamento(null);
  };

  const viewOrcamento = (id) => {
    const orcamento = orcamentosData.table[activePeriod].find(o => o.id === id);
    setSelectedOrcamento(orcamento);
    setShowViewModal(true);
  };

  const editOrcamento = (id) => {
    const orcamento = orcamentosData.table[activePeriod].find(o => o.id === id);
    setEditingOrcamento(orcamento);
    setNewOrcamento({
      cliente: orcamento.cliente,
      descricao: orcamento.descricao,
      valor: orcamento.valor.replace('R$ ', ''),
      validade: orcamento.validade,
      observacoes: orcamento.observacoes || ''
    });
    setShowModal(true);
  };

  const duplicateOrcamento = (id) => {
    const orcamento = orcamentosData.table[activePeriod].find(o => o.id === id);
    setNewOrcamento({
      cliente: orcamento.cliente,
      descricao: `${orcamento.descricao} (Cópia)`,
      valor: orcamento.valor.replace('R$ ', ''),
      validade: '',
      observacoes: orcamento.observacoes || ''
    });
    setShowModal(true);
  };

  const approveOrcamento = (id) => {
    console.log('Aprovar orçamento:', id);
  };

  const removeOrcamento = (id) => {
    if (window.confirm('Tem certeza que deseja remover este orçamento?')) {
      console.log('Remover orçamento:', id);
    }
  };

  // Adicionar funções ao window para uso nos botões
  useEffect(() => {
    window.viewOrcamento = viewOrcamento;
    window.editOrcamento = editOrcamento;
    window.duplicateOrcamento = duplicateOrcamento;
    window.approveOrcamento = approveOrcamento;
    window.removeOrcamento = removeOrcamento;
  }, [activePeriod]);

  return (
    <Layout title="Orçamentos" subtitle="Gestão completa de orçamentos e propostas">
      <div className="space-y-6">
        {/* Filtros de Período */}
        <div className="flex flex-wrap gap-2">
          {['7d', '30d', '90d', '1y'].map(period => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activePeriod === period
                  ? 'bg-primary text-white'
                  : 'bg-surface-hover text-secondary hover:bg-surface '
              }`}
            >
              {period === '7d' ? '7 dias' : period === '30d' ? '30 dias' : period === '90d' ? '90 dias' : '1 ano'}
            </button>
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total de Orçamentos"
            value={kpiData.totalOrcamentos}
            icon={FileText}
            trend="up"
            change="+8.2%"
          />
          <KPICard
            title="Valor Total"
            value={kpiData.valorTotal}
            icon={DollarSign}
            trend="up"
            change="+15.3%"
          />
          <KPICard
            title="Taxa de Aprovação"
            value={kpiData.taxaAprovacao}
            icon={TrendingUp}
            trend="up"
            change="+5.1%"
          />
          <KPICard
            title="Tempo Médio"
            value={kpiData.tempoMedio}
            icon={Clock}
            trend="down"
            change="-12.5%"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface  rounded-xl p-6 transition-colors">
            <h3 className="text-white text-lg font-semibold mb-4">Status dos Orçamentos</h3>
            <Chart
              options={statusOptions}
              series={orcamentosData.charts.status.values[activePeriod]}
              type="donut"
              height={300}
            />
          </div>
          <div className="bg-surface rounded-xl p-6  transition-colors">
            <h3 className="text-white text-lg font-semibold mb-4">Evolução Mensal</h3>
            <Chart
              options={evolucaoOptions}
              series={[{
                name: 'Orçamentos',
                data: orcamentosData.charts.evolucao.valores[activePeriod]
              }]}
              type="line"
              height={300}
            />
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 hover:border-primary transition-colors">
          <h3 className="text-white text-lg font-semibold mb-4">Valor por Categoria</h3>
          <Chart
            options={categoriaOptions}
            series={[{
              name: 'Valor',
              data: orcamentosData.charts.categoria.valores[activePeriod]
            }]}
            type="bar"
            height={300}
          />
        </div>

        {/* Tabela de Orçamentos */}
        <div className="bg-theme-surface rounded-lg shadow-sm border border-theme-border hover:border-primary/20 transition-all duration-200">
          <div className="px-6 py-4 border-b border-theme-border bg-theme-surface-hover">
            <h3 className="text-lg font-semibold text-theme-text">Orçamentos</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-theme-border">
              <thead className="bg-theme-surface-hover">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Número</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Descrição</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Valor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Validade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-theme-text-secondary uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody id="orcamentos-table" className="bg-theme-surface divide-y divide-theme-border">
                {/* Populated by JavaScript */}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Novo/Editar Orçamento */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-theme-surface rounded-lg p-6 w-full max-w-md border border-theme-border">
            <h3 className="text-lg font-semibold text-theme-text mb-4">
              {editingOrcamento ? 'Editar Orçamento' : 'Novo Orçamento'}
            </h3>
            <form onSubmit={editingOrcamento ? handleEditOrcamento : handleAddOrcamento}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary mb-2">Cliente</label>
                  <input
                    type="text"
                    value={newOrcamento.cliente}
                    onChange={(e) => setNewOrcamento({...newOrcamento, cliente: e.target.value})}
                    className="w-full px-3 py-2 border border-theme-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-theme-surface text-theme-text placeholder-theme-text-muted"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                  <textarea
                    value={newOrcamento.descricao}
                    onChange={(e) => setNewOrcamento({...newOrcamento, descricao: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="3"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Valor</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newOrcamento.valor}
                    onChange={(e) => setNewOrcamento({...newOrcamento, valor: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Validade</label>
                  <input
                    type="date"
                    value={newOrcamento.validade}
                    onChange={(e) => setNewOrcamento({...newOrcamento, validade: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
                  <textarea
                    value={newOrcamento.observacoes}
                    onChange={(e) => setNewOrcamento({...newOrcamento, observacoes: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="3"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingOrcamento(null);
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                >
                  {editingOrcamento ? 'Salvar Alterações' : 'Criar Orçamento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Visualizar Orçamento */}
      {showViewModal && selectedOrcamento && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-theme-surface rounded-lg p-6 w-full max-w-2xl border border-theme-border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-theme-text">Orçamento #{selectedOrcamento.numero}</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-theme-text-secondary hover:text-theme-text transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary">Cliente</label>
                  <p className="text-theme-text">{selectedOrcamento.cliente}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary">Valor</label>
                  <p className="text-theme-text">{selectedOrcamento.valor}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-theme-text-secondary">Descrição</label>
                <p className="text-theme-text">{selectedOrcamento.descricao}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary">Validade</label>
                  <p className="text-theme-text">{selectedOrcamento.validade}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary">Status</label>
                  <StatusBadge status={selectedOrcamento.status} />
                </div>
              </div>
              {selectedOrcamento.observacoes && (
                <div>
                  <label className="block text-sm font-medium text-theme-text-secondary">Observações</label>
                  <p className="text-theme-text">{selectedOrcamento.observacoes}</p>
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowViewModal(false);
                  editOrcamento(selectedOrcamento.id);
                }}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Orcamentos;
