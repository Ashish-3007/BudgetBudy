import React from 'react';
import './Card.css';

const Card = ({ children, className = '', elevated = false }) => {
  const baseClass = elevated ? 'card-elevated' : 'card-surface';
  return (
    <div className={`card ${baseClass} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
