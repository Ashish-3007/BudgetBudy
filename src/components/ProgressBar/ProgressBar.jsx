import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, color = 'var(--primary)', label, targetLabel }) => {
  const percentage = Math.min(Math.max(progress, 0), 100);
  
  return (
    <div className="progress-container mb-std">
      {(label || targetLabel) && (
        <div className="flex justify-between items-center mb-micro">
          {label && <span className="caption medium text-primary">{label}</span>}
          {targetLabel && <span className="caption">{targetLabel}</span>}
        </div>
      )}
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
