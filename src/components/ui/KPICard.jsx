import React from 'react';

const KPICard = ({ icon: Icon, title, value, change, changeType = 'positive', period, className = '' }) => {
  return (
    <div className={`bg-theme-surface border border-theme-border rounded-lg p-6 
      hover:border-primary/20 hover:shadow-sm hover:bg-theme-surface-hover 
      transition-all duration-200 cursor-pointer group ${className}`}>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-lg 
          flex items-center justify-center flex-shrink-0 
          group-hover:shadow-sm transition-all duration-200">
          <Icon size={20} className="text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-theme-text-secondary text-sm font-medium mb-1 truncate">{title}</h3>
          <p className="text-theme-text text-2xl font-bold mb-2 leading-tight">{value}</p>
          
          <div className="flex items-center justify-between gap-2">
            {change && (
              <span className={`text-xs font-medium px-2 py-1 rounded-md ${
                changeType === 'positive' 
                  ? 'bg-success/10 text-success' 
                  : 'bg-danger/10 text-danger'
              }`}>
                {change}
              </span>
            )}
            {period && (
              <span className="text-xs text-theme-text-muted truncate">{period}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { KPICard };
