import React from 'react';
import Card from '../components/Card/Card';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import { useBudget } from '../context/BudgetContext';

const Insights = () => {
  const { state } = useBudget();

  return (
    <div className="insights pb-std">
      <h1 className="mb-section">Insights</h1>
      
      <Card elevated className="mb-section">
        <h2 className="caption text-secondary mb-std">Behavioral Note</h2>
        {state.targets.W.current > state.targets.W.max ? (
          <p className="text-danger medium">
            Your 'Wants' spending is above target. Consider delaying non-essential purchases for the rest of the week.
          </p>
        ) : (
          <p className="text-accent medium">
            You are doing well maintaining your lifestyle balance! Keep saving.
          </p>
        )}
      </Card>

      <h2 className="mb-std">Target vs Actual</h2>
      {Object.keys(state.targets).map(cat => {
        const t = state.targets[cat];
        return (
          <Card key={cat} className="mb-std">
            <ProgressBar 
              progress={(t.current / t.max) * 100}
              color={t.current > t.max ? 'var(--danger)' : 'var(--primary)'}
              label={t.label}
              targetLabel={`${t.current.toFixed(1)}% / ${t.max}% Limit`}
            />
          </Card>
        );
      })}

      <h2 className="mb-std mt-section">Recent Flow</h2>
      {state.transactions.length > 0 ? (
        state.transactions.slice(0, 5).map(tx => (
          <Card key={tx.id} className="mb-tight flex justify-between items-center">
            <div>
              <div className="bold">{state.targets[tx.category]?.label}</div>
              <div className="caption text-secondary">{new Date(tx.date).toLocaleDateString()}</div>
            </div>
            <div className="bold">- ₹{tx.amount}</div>
          </Card>
        ))
      ) : (
        <p className="text-secondary">No transactions yet.</p>
      )}
    </div>
  );
};

export default Insights;
