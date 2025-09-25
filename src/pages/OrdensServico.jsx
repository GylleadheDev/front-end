import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { KPICard } from '../components/ui/KPICard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { 
  Wrench, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  Plus,
  Filter,
  Download,
  Edit,
  Play,
  Pause,
  Eye,
  X
} from 'lucide-react';
import Chart from 'react-apexcharts';
import { ordensServicoData } from '../data/mockData.jsx';

const OrdensServico = () => {
  const [activePeriod, setActivePeriod] = useState('30d');
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingOS, setEditingOS] = useState(null);
  const [selectedOS, setSelectedOS] = useState(null);
  const [newOS, setNewOS] = useState({
    cliente: '',
    equipamento: '',
    tipo: '',
    descricao: '',
    prioridade: 'Normal',
    tecnico: ''
  });

  // Dados dos KPIs baseados no período ativo
  const kpiData = ordensServicoData.kpis[activePeriod];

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
    labels: ordensServicoData.charts.status.labels[activePeriod],
    colors: ['#10B981', '#F59E0B', '#EF4444', '#6366F1', '#8B5CF6'],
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

  const tiposOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'bar',
      height: 300
    },
    xaxis: {
      categories: ordensServicoData.charts.tipos.labels[activePeriod]
    },
    colors: ['#8B5CF6'],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '60%'
      }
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
      categories: ordensServicoData.charts.evolucao.labels[activePeriod]
    },
    colors: ['#6366F1', '#10B981'],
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

  const populateTable = () => {
    const table = document.getElementById('os-table');
    if (table) {
      const tbody = table.querySelector('tbody');
      tbody.innerHTML = '';
      
      ordensServicoData.table[activePeriod].forEach(os => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.numero}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.cliente}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.equipamento}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.tipo}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.tecnico}</td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(os.status)}">
              ${os.status}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${os.prioridade}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            <div class="flex space-x-2">
              <button onclick="viewOS(${os.id})" class="text-blue-600 hover:text-blue-800">
                <Eye className="w-4 h-4" />
              </button>
              <button onclick="editOS(${os.id})" class="text-green-600 hover:text-green-800">
                <Edit className="w-4 h-4" />
              </button>
              ${os.status === 'Pendente' ? `
                <button onclick="startOS(${os.id})" class="text-blue-600 hover:text-blue-800">
                  <Play className="w-4 h-4" />
                </button>
              ` : os.status === 'Em Andamento' ? `
                <button onclick="completeOS(${os.id})" class="text-green-600 hover:text-green-800">
                  <CheckCircle className="w-4 h-4" />
                </button>
              ` : ''}
              <button onclick="removeOS(${os.id})" class="text-red-600 hover:text-red-800">
                <X className="w-4 h-4" />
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
      case 'Concluída': return 'bg-green-100 text-green-800';
      case 'Em Andamento': return 'bg-blue-100 text-blue-800';
      case 'Pendente': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelada': return 'bg-red-100 text-red-800';
      case 'Pausada': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddOS = (e) => {
    e.preventDefault();
    console.log('Nova O.S:', newOS);
    setShowModal(false);
    setNewOS({
      cliente: '',
      equipamento: '',
      tipo: '',
      descricao: '',
      prioridade: 'Normal',
      tecnico: ''
    });
  };

  const handleEditOS = (e) => {
    e.preventDefault();
    console.log('Editar O.S:', editingOS);
    setShowModal(false);
    setEditingOS(null);
  };

  const viewOS = (id) => {
    const os = ordensServicoData.table[activePeriod].find(o => o.id === id);
    setSelectedOS(os);
    setShowViewModal(true);
  };

  const editOS = (id) => {
    const os = ordensServicoData.table[activePeriod].find(o => o.id === id);
    setEditingOS(os);
    setNewOS({
      cliente: os.cliente,
      equipamento: os.equipamento,
      tipo: os.tipo,
      descricao: os.descricao,
      prioridade: os.prioridade,
      tecnico: os.tecnico
    });
    setShowModal(true);
  };

  const startOS = (id) => {
    console.log('Iniciar O.S:', id);
  };

  const completeOS = (id) => {
    console.log('Concluir O.S:', id);
  };

  const removeOS = (id) => {
    if (window.confirm('Tem certeza que deseja remover esta ordem de serviço?')) {
      console.log('Remover O.S:', id);
    }
  };

  // Adicionar funções ao window para uso nos botões
  useEffect(() => {
    window.viewOS = viewOS;
    window.editOS = editOS;
    window.startOS = startOS;
    window.completeOS = completeOS;
    window.removeOS = removeOS;
  }, [activePeriod]);

  return (
    <Layout title="Ordens de Serviço" subtitle="Gestão completa de ordens de serviço">
      <div className="space-y-6">
        {/* Filtros de Período */}
        <div className="flex flex-wrap gap-2">
          {['7d', '30d', '90d', '1y'].map(period => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activePeriod === period
                  ? 'bg-primary text-theme-text'
                  : 'bg-surface-hover text-secondary hover:bg-surface border border-custom'
              }`}
            >
              {period === '7d' ? '7 dias' : period === '30d' ? '30 dias' : period === '90d' ? '90 dias' : '1 ano'}
            </button>
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total de O.S."
            value={kpiData.totalOS}
            icon={Wrench}
            trend="up"
            change="+12.5%"
          />
          <KPICard
            title="O.S. Concluídas"
            value={kpiData.osConcluidas}
            icon={CheckCircle}
            trend="up"
            change="+8.2%"
          />
          <KPICard
            title="Tempo Médio"
            value={kpiData.tempoMedio}
            icon={Clock}
            trend="down"
            change="-15.3%"
          />
          <KPICard
            title="Satisfação"
            value={kpiData.satisfacao}
            icon={TrendingUp}
            trend="up"
            change="+2.1%"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface border border-custom rounded-xl p-6 hover:border-primary transition-colors">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Status das O.S.</h3>
            <Chart
              options={statusOptions}
              series={ordensServicoData.charts.status.values[activePeriod]}
              type="donut"
              height={300}
            />
          </div>
          <div className="bg-surface border border-custom rounded-xl p-6 hover:border-primary transition-colors">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Tipos de Serviço</h3>
            <Chart
              options={tiposOptions}
              series={[{
                name: 'Quantidade',
                data: ordensServicoData.charts.tipos.valores[activePeriod]
              }]}
              type="bar"
              height={300}
            />
          </div>
        </div>

        <div className="bg-surface border border-custom rounded-xl p-6 hover:border-primary transition-colors">
          <h3 className="text-theme-text text-lg font-semibold mb-4">Evolução Mensal</h3>
          <Chart
            options={evolucaoOptions}
            series={[{
              name: 'O.S. Criadas',
              data: ordensServicoData.charts.evolucao.criadas[activePeriod]
            }, {
              name: 'O.S. Concluídas',
              data: ordensServicoData.charts.evolucao.concluidas[activePeriod]
            }]}
            type="area"
            height={300}
          />
        </div>

        {/* Tabela de O.S. */}
        <div className="bg-surface border border-custom rounded-xl overflow-hidden hover:border-primary transition-colors">
          <div className="flex justify-between items-center p-6 bg-surface-hover border-b border-custom">
            <h3 className="text-theme-text text-lg font-semibold">Ordens de Serviço</h3>
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Filter size={16} className="text-secondary" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-hover border-b border-custom">
                <tr>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Número</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Cliente</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Equipamento</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Tipo</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Técnico</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Status</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Prioridade</th>
                  <th className="text-left p-4 text-secondary text-sm font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {ordensServicoData.table[activePeriod].map((os, index) => (
                  <tr key={index} className="border-b border-custom hover:bg-surface-hover transition-colors">
                    <td className="p-4 text-theme-text text-sm">{os.numero}</td>
                    <td className="p-4 text-theme-text text-sm">{os.cliente}</td>
                    <td className="p-4 text-theme-text text-sm">{os.equipamento}</td>
                    <td className="p-4 text-theme-text text-sm">{os.tipo}</td>
                    <td className="p-4 text-theme-text text-sm">{os.tecnico}</td>
                    <td className="p-4">
                      <StatusBadge status={os.status} />
                    </td>
                    <td className="p-4 text-theme-text text-sm">{os.prioridade}</td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => viewOS(os.id)}
                          className="text-blue-400 hover:text-blue-300 transition-colors"
                          title="Visualizar"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => editOS(os.id)}
                          className="text-green-400 hover:text-green-300 transition-colors"
                          title="Editar"
                        >
                          <Edit size={16} />
                        </button>
                        {os.status === 'Pendente' && (
                          <button 
                            onClick={() => startOS(os.id)}
                            className="text-blue-400 hover:text-blue-300 transition-colors"
                            title="Iniciar"
                          >
                            <Play size={16} />
                          </button>
                        )}
                        {os.status === 'Em Andamento' && (
                          <button 
                            onClick={() => completeOS(os.id)}
                            className="text-green-400 hover:text-green-300 transition-colors"
                            title="Concluir"
                          >
                            <CheckCircle size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => removeOS(os.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                          title="Remover"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Novo/Editar O.S. */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface border border-custom rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-theme-text text-lg font-semibold mb-4">
              {editingOS ? 'Editar Ordem de Serviço' : 'Nova Ordem de Serviço'}
            </h3>
            <form onSubmit={editingOS ? handleEditOS : handleAddOS}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Cliente</label>
                  <input
                    type="text"
                    value={newOS.cliente}
                    onChange={(e) => setNewOS({...newOS, cliente: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Equipamento</label>
                  <input
                    type="text"
                    value={newOS.equipamento}
                    onChange={(e) => setNewOS({...newOS, equipamento: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Tipo de Serviço</label>
                  <select
                    value={newOS.tipo}
                    onChange={(e) => setNewOS({...newOS, tipo: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text"
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="Manutenção Preventiva">Manutenção Preventiva</option>
                    <option value="Manutenção Corretiva">Manutenção Corretiva</option>
                    <option value="Instalação">Instalação</option>
                    <option value="Calibração">Calibração</option>
                    <option value="Inspeção">Inspeção</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-2">Descrição</label>
                  <textarea
                    value={newOS.descricao}
                    onChange={(e) => setNewOS({...newOS, descricao: e.target.value})}
                    className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                    rows="3"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary mb-2">Prioridade</label>
                    <select
                      value={newOS.prioridade}
                      onChange={(e) => setNewOS({...newOS, prioridade: e.target.value})}
                      className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text"
                    >
                      <option value="Baixa">Baixa</option>
                      <option value="Normal">Normal</option>
                      <option value="Alta">Alta</option>
                      <option value="Urgente">Urgente</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary mb-2">Técnico</label>
                    <input
                      type="text"
                      value={newOS.tecnico}
                      onChange={(e) => setNewOS({...newOS, tecnico: e.target.value})}
                      className="w-full px-3 py-2 bg-surface-hover border border-custom rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-theme-text placeholder-secondary"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingOS(null);
                  }}
                  className="px-4 py-2 text-secondary bg-surface-hover border border-custom rounded-lg hover:bg-surface transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-theme-text rounded-lg hover:bg-primary/80 transition-colors"
                >
                  {editingOS ? 'Salvar Alterações' : 'Criar O.S.'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Visualizar O.S. */}
      {showViewModal && selectedOS && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface border border-custom rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-theme-text text-lg font-semibold">O.S. #{selectedOS.numero}</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-secondary hover:text-theme-text transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary">Cliente</label>
                  <p className="text-theme-text">{selectedOS.cliente}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary">Equipamento</label>
                  <p className="text-theme-text">{selectedOS.equipamento}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary">Tipo</label>
                  <p className="text-theme-text">{selectedOS.tipo}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary">Técnico</label>
                  <p className="text-theme-text">{selectedOS.tecnico}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary">Status</label>
                  <StatusBadge status={selectedOS.status} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary">Prioridade</label>
                  <p className="text-theme-text">{selectedOS.prioridade}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary">Descrição</label>
                <p className="text-theme-text">{selectedOS.descricao}</p>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowViewModal(false);
                  editOS(selectedOS.id);
                }}
                className="px-4 py-2 bg-primary text-theme-text rounded-lg hover:bg-primary/80 transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 text-secondary bg-surface-hover border border-custom rounded-lg hover:bg-surface transition-colors"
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

export default OrdensServico;
