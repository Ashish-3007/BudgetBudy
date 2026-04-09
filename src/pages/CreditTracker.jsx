import React from 'react';
import Card from '../components/Card/Card';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import { useBudget } from '../context/BudgetContext';

const CreditTracker = () => {
  const { state } = useBudget();
  const formatMoney = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  const creditLimit = 50000;
  const cycleDaysLeft = 12;

  return (
    <div className="credit-tracker pb-std">
      <h1 className="mb-section">Credit Health</h1>

      <Card elevated className="mb-section bg-surface-elevated" style={{ borderLeft: '4px solid var(--warning)' }}>
        <h2 className="caption mb-micro">Due Amount</h2>
        <div className="bold mb-tight" style={{ fontSize: '32px', color: 'var(--warning)' }}>
          {formatMoney(state.creditDue)}
        </div>
        <p className="caption">Pay by 15th of this month to avoid penalties.</p>
      </Card>

      <Card className="mb-section">
        <h2 className="mb-std">Cycle Usage</h2>
        <div className="flex justify-between items-center mb-micro">
          <span className="caption">Used: {formatMoney(state.creditUsed)}</span>
          <span className="caption">Limit: {formatMoney(creditLimit)}</span>
        </div>
        <ProgressBar 
          progress={(state.creditUsed / creditLimit) * 100} 
          color="var(--primary)" 
        />
        
        <p className="caption mt-std text-secondary">{cycleDaysLeft} days left in current cycle</p>
      </Card>
      
      <h2 className="mb-std">Credit Tips</h2>
      <Card>
        <p className="caption text-secondary mb-tight">
          • Keep credit utilization below 30% for a healthy CIBIL score.
        </p>
        <p className="caption text-secondary">
          • Never miss minimum due payments.
        </p>
      </Card>
    </div>
  );
};

export default CreditTracker;
