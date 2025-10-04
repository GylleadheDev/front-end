import React from 'react';

const StatusBadge = ({ status, className = '' }) => {
  const getStatusStyle = (status) => {
    const statusMap = {
      'Pendente': 'bg-warning/10 text-warning border-warning/20',
      'Confirmado': 'bg-success/10 text-success border-success/20',
      'Vencido': 'bg-danger/10 text-danger border-danger/20',
      'Aprovado': 'bg-success/10 text-success border-success/20',
      'Rejeitado': 'bg-danger/10 text-danger border-danger/20',
      'Concluído': 'bg-success/10 text-success border-success/20',
      'Em Andamento': 'bg-primary/10 text-primary border-primary/20',
      'Aguardando Peças': 'bg-warning/10 text-warning border-warning/20',
      'Urgente': 'bg-danger/10 text-danger border-danger/20',
      'Pago': 'bg-success/10 text-success border-success/20',
      'Enviado': 'bg-primary/10 text-primary border-primary/20',
      'Ativo': 'bg-success/10 text-success border-success/20',
      'Inativo': 'bg-theme-text-muted/10 text-theme-text-muted border-theme-text-muted/20'
    };
    return statusMap[status] || 'bg-theme-text-muted/10 text-theme-text-muted border-theme-text-muted/20';
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium 
      border transition-all duration-200 ${getStatusStyle(status)} ${className}`}>
      {status}
    </span>
  );
};

export { StatusBadge };
