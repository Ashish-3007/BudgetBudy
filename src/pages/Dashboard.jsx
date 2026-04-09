import React from 'react';
import Card from '../components/Card/Card';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import { useBudget } from '../context/BudgetContext';

const Dashboard = () => {
  const { state } = useBudget();
  const formatMoney = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <div className="dashboard pb-std">
      <h1 className="mb-section">SpendMirror</h1>
      
      {/* Reality Snapshot */}
      <Card elevated className="mb-section" style={{ borderTop: '4px solid var(--accent)' }}>
        <h2 className="caption mb-micro">Real Available Balance</h2>
        <div className="bold mb-tight" style={{ fontSize: '36px' }}>
          {formatMoney(state.balance)}
        </div>
        <div className="flex justify-between caption text-secondary">
          <span>After pending dues & credits</span>
        </div>
      </Card>

      {/* Credit Snapshot */}
      <div className="flex gap-std mb-section">
        <Card className="flex-1">
          <h2 className="caption mb-micro">Credit Used</h2>
          <div className="bold mb-micro text-warning" style={{ fontSize: '20px' }}>
            {formatMoney(state.creditUsed)}
          </div>
          <span className="caption">Due: {formatMoney(state.creditDue)}</span>
        </Card>
        <Card className="flex-1">
          <h2 className="caption mb-micro">Pending Splits</h2>
          <div className="bold mb-micro text-accent" style={{ fontSize: '20px' }}>
            {formatMoney(state.reimbursements.filter(r => r.status === 'pending').reduce((a, b) => a + b.amount, 0))}
          </div>
          <span className="caption">To receive</span>
        </Card>
      </div>

      {/* Spending Breakdown */}
      <h2 className="mb-std">Lifestyle Breakdown</h2>
      <Card>
        {Object.keys(state.targets).map(key => {
          const t = state.targets[key];
          const isDanger = t.current > t.max;
          return (
            <div key={key} className="mb-tight">
              <ProgressBar 
                progress={(t.current / t.max) * 100} 
                color={isDanger ? 'var(--danger)' : 'var(--primary)'}
                label={t.label} 
                targetLabel={`${t.current.toFixed(1)}% / ${t.max}%`}
              />
            </div>
          );
        })}
      </Card>
    </div>
  );
};

export default Dashboard;
