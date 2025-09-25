import React from 'react';

const StatusBadge = ({ status, className = '' }) => {
  const getStatusStyle = (status) => {
    const statusMap = {
      'Pendente': 'status-pending',
      'Confirmado': 'status-approved',
      'Vencido': 'status-overdue',
      'Aprovado': 'status-approved',
      'Rejeitado': 'status-rejected',
      'Concluído': 'status-approved',
      'Em Andamento': 'status-info',
      'Aguardando Peças': 'status-pending',
      'Urgente': 'status-rejected',
      'Pago': 'status-approved',
      'Enviado': 'status-info',
      'Ativo': 'status-approved',
      'Inativo': 'bg-theme-text-muted/20 text-theme-text-muted'
    };
    return statusMap[status] || 'bg-theme-text-muted/20 text-theme-text-muted';
  };

  return (
    <span className={`status-badge ${getStatusStyle(status)} ${className}`}>
      {status}
    </span>
  );
};

export { StatusBadge };
