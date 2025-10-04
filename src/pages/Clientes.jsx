import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { KPICard } from '../components/ui/KPICard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  UserPlus,
  Plus,
  Filter,
  Download,
  Edit,
  Eye,
  Trash2,
  Search
} from 'lucide-react';
import Chart from 'react-apexcharts';
import { clientesData } from '../data/mockData.jsx';

const Clientes = () => {
  const [activePeriod, setActivePeriod] = useState('30d');
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingCliente, setEditingCliente] = useState(null);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newCliente, setNewCliente] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    segmento: '',
    endereco: '',
    observacoes: ''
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

  const segmentoOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'pie',
      height: 300
    },
    labels: clientesData.charts.segmento.labels[activePeriod],
    colors: ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6366F1'],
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

  const topClientesOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'bar',
      height: 300
    },
    xaxis: {
      categories: clientesData.charts.topClientes.labels[activePeriod]
    },
    colors: ['#10B981'],
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 6
      }
    }
  };

  const novosClientesOptions = {
    ...apexOptions,
    chart: {
      ...apexOptions.chart,
      type: 'line',
      height: 300
    },
    xaxis: {
      categories: clientesData.charts.novosClientes.labels[activePeriod]
    },
    colors: ['#6366F1'],
    stroke: {
      curve: 'smooth',
      width: 3
    },
    markers: {
      size: 5,
      strokeColors: '#6366F1',
      strokeWidth: 2
    }
  };


  const getSegmentoColor = (segmento) => {
    switch (segmento) {
      case 'Industrial': return 'bg-blue-100 text-blue-800';
      case 'Comercial': return 'bg-green-100 text-green-800';
      case 'Residencial': return 'bg-purple-100 text-purple-800';
      case 'Logística': return 'bg-yellow-100 text-yellow-800';
      case 'Construção': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddCliente = (e) => {
    e.preventDefault();
    console.log('Novo cliente:', newCliente);
    setShowModal(false);
    setNewCliente({
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      segmento: '',
      endereco: '',
      observacoes: ''
    });
  };

  const handleEditCliente = (e) => {
    e.preventDefault();
    console.log('Editar cliente:', editingCliente);
    setShowModal(false);
    setEditingCliente(null);
  };

  const viewCliente = (id) => {
    const cliente = clientesData.clientes[activePeriod].find(c => c.id === id);
    setSelectedCliente(cliente);
    setShowViewModal(true);
  };

  const editCliente = (id) => {
    const cliente = clientesData.clientes[activePeriod].find(c => c.id === id);
    setEditingCliente(cliente);
    setNewCliente({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone,
      empresa: cliente.empresa,
      segmento: cliente.segmento,
      endereco: cliente.endereco || '',
      observacoes: cliente.observacoes || ''
    });
    setShowModal(true);
  };

  const removeCliente = (id) => {
    if (window.confirm('Tem certeza que deseja remover este cliente?')) {
      console.log('Remover cliente:', id);
    }
  };


  return (
    <Layout title="Clientes" subtitle="Gestão completa de clientes">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div></div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center px-4 py-2 bg-primary text-white rounded-lg 
              hover:bg-primary/90 transition-all duration-200 text-sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </button>
            <button className="flex items-center px-4 py-2 bg-secondary text-white rounded-lg 
              hover:bg-secondary/90 transition-all duration-200 text-sm">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center px-4 py-2 bg-success text-white rounded-lg 
                hover:bg-success/90 transition-all duration-200 text-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Cliente
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {['7d', '30d', '90d', '1y'].map(period => (
              <button
                key={period}
                onClick={() => setActivePeriod(period)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
                  activePeriod === period
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-theme-surface text-theme-text-secondary hover:bg-theme-surface-hover border border-theme-border'
                }`}
              >
                {period === '7d' ? '7 dias' : period === '30d' ? '30 dias' : period === '90d' ? '90 dias' : '1 ano'}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-theme-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar clientes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-theme-surface border border-theme-border rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary 
                text-theme-text placeholder-theme-text-muted transition-all duration-200"
            />
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total de Clientes"
            value={clientesData.kpis[activePeriod].totalClientes}
            icon={Users}
            trend="up"
            change="+8.2%"
          />
          <KPICard
            title="Novos Clientes"
            value={clientesData.kpis[activePeriod].novosClientes}
            icon={UserPlus}
            trend="up"
            change="+12.5%"
          />
          <KPICard
            title="Receita de Clientes"
            value={`R$ ${clientesData.kpis[activePeriod].receitaClientes}`}
            icon={DollarSign}
            trend="up"
            change="+15.3%"
          />
          <KPICard
            title="Satisfação Média"
            value={`${clientesData.kpis[activePeriod].satisfacaoMedia}%`}
            icon={TrendingUp}
            trend="up"
            change="+5.1%"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-theme-surface border border-theme-border rounded-lg p-6 
            hover:border-primary/20 hover:shadow-sm transition-all duration-200">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Distribuição por Segmento</h3>
            <Chart
              options={segmentoOptions}
              series={clientesData.charts.segmento.values[activePeriod]}
              type="pie"
              height={300}
            />
          </div>
          <div className="bg-theme-surface border border-theme-border rounded-lg p-6 
            hover:border-primary/20 hover:shadow-sm transition-all duration-200">
            <h3 className="text-theme-text text-lg font-semibold mb-4">Top 5 Clientes por Receita</h3>
            <Chart
              options={topClientesOptions}
              series={[{
                name: 'Receita',
                data: clientesData.charts.topClientes.valores[activePeriod]
              }]}
              type="bar"
              height={300}
            />
          </div>
        </div>

        <div className="bg-theme-surface border border-theme-border rounded-lg p-6 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <h3 className="text-theme-text text-lg font-semibold mb-4">Novos Clientes por Mês</h3>
          <Chart
            options={novosClientesOptions}
            series={[{
              name: 'Novos Clientes',
              data: clientesData.charts.novosClientes.valores[activePeriod]
            }]}
            type="line"
            height={300}
          />
        </div>

        {/* Grid de Clientes */}
        <div className="bg-theme-surface border border-theme-border rounded-lg p-6 
          hover:border-primary/20 hover:shadow-sm transition-all duration-200">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
            <h3 className="text-theme-text text-lg font-semibold">Clientes</h3>
            <div className="text-sm text-theme-text-secondary">
              {clientesData.clientes[activePeriod].filter(cliente => 
                !searchTerm || 
                cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cliente.segmento.toLowerCase().includes(searchTerm.toLowerCase())
              ).length} clientes encontrados
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {clientesData.clientes[activePeriod]
              .filter(cliente => 
                !searchTerm || 
                cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
                cliente.segmento.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map(cliente => (
                <div key={cliente.id} className="bg-theme-surface-hover rounded-lg border border-theme-border p-6 
                  hover:border-primary/20 hover:shadow-sm transition-all duration-200 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-theme-text text-lg font-semibold truncate">{cliente.nome}</h3>
                      <p className="text-theme-text-secondary truncate">{cliente.empresa}</p>
                    </div>
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-md shrink-0 ml-3 ${getSegmentoColor(cliente.segmento)}`}>
                      {cliente.segmento}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-theme-text-secondary">
                      <svg className="w-4 h-4 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                      <span className="truncate">{cliente.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-theme-text-secondary">
                      <svg className="w-4 h-4 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      {cliente.telefone}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-theme-text-secondary">
                      <span className="font-medium text-theme-text">Receita:</span> R$ {cliente.receita}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button onClick={() => viewCliente(cliente.id)} 
                        className="p-1.5 text-primary hover:bg-primary/10 rounded-md transition-colors">
                        <Eye size={16} />
                      </button>
                      <button onClick={() => editCliente(cliente.id)} 
                        className="p-1.5 text-success hover:bg-success/10 rounded-md transition-colors">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => removeCliente(cliente.id)} 
                        className="p-1.5 text-danger hover:bg-danger/10 rounded-md transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Modal Novo/Editar Cliente */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-theme-text rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingCliente ? 'Editar Cliente' : 'Novo Cliente'}
            </h3>
            <form onSubmit={editingCliente ? handleEditCliente : handleAddCliente}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                  <input
                    type="text"
                    value={newCliente.nome}
                    onChange={(e) => setNewCliente({...newCliente, nome: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={newCliente.email}
                    onChange={(e) => setNewCliente({...newCliente, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                  <input
                    type="tel"
                    value={newCliente.telefone}
                    onChange={(e) => setNewCliente({...newCliente, telefone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Empresa</label>
                  <input
                    type="text"
                    value={newCliente.empresa}
                    onChange={(e) => setNewCliente({...newCliente, empresa: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Segmento</label>
                  <select
                    value={newCliente.segmento}
                    onChange={(e) => setNewCliente({...newCliente, segmento: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Residencial">Residencial</option>
                    <option value="Logística">Logística</option>
                    <option value="Construção">Construção</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                  <textarea
                    value={newCliente.endereco}
                    onChange={(e) => setNewCliente({...newCliente, endereco: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    rows="2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Observações</label>
                  <textarea
                    value={newCliente.observacoes}
                    onChange={(e) => setNewCliente({...newCliente, observacoes: e.target.value})}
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
                    setEditingCliente(null);
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-theme-text rounded-lg hover:bg-primary-dark transition-colors"
                >
                  {editingCliente ? 'Salvar Alterações' : 'Criar Cliente'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Visualizar Cliente */}
      {showViewModal && selectedCliente && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-theme-text rounded-xl p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{selectedCliente.nome}</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Empresa</label>
                  <p className="text-gray-900">{selectedCliente.empresa}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Segmento</label>
                  <StatusBadge status={selectedCliente.segmento} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="text-gray-900">{selectedCliente.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Telefone</label>
                  <p className="text-gray-900">{selectedCliente.telefone}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Receita Total</label>
                <p className="text-gray-900 text-lg font-semibold">R$ {selectedCliente.receita}</p>
              </div>
              {selectedCliente.endereco && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Endereço</label>
                  <p className="text-gray-900">{selectedCliente.endereco}</p>
                </div>
              )}
              {selectedCliente.observacoes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Observações</label>
                  <p className="text-gray-900">{selectedCliente.observacoes}</p>
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowViewModal(false);
                  editCliente(selectedCliente.id);
                }}
                className="px-4 py-2 bg-primary text-theme-text rounded-lg hover:bg-primary-dark transition-colors"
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

export default Clientes;
