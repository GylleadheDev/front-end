import React from 'react';

const KPICard = ({ icon: Icon, title, value, change, changeType = 'positive', period, className = '' }) => {
  return (
    <div className={`bg-theme-surface border border-theme-border rounded-xl p-6 hover:border-primary hover:shadow-primary hover:-translate-y-1 transition-all duration-300 cursor-pointer ${className}`}>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
          <Icon size={24} className="text-theme-text-inverse" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-theme-text text-sm font-medium mb-2">{title}</h3>
          <p className="text-theme-text text-2xl font-bold mb-1">{value}</p>
          
          <div className="flex items-center justify-between">
            {change && (
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                changeType === 'positive' 
                  ? 'bg-success-light text-success' 
                  : 'bg-danger-light text-danger'
              }`}>
                {change}
              </span>
            )}
            {period && (
              <span className="text-xs text-theme-text-secondary italic">{period}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { KPICard };
