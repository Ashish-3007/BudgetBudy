import React from 'react';
import Card from '../components/Card/Card';
import Button from '../components/Button/Button';
import { useBudget } from '../context/BudgetContext';

const Reimbursements = () => {
  const { state, markReimbursed } = useBudget();
  const formatMoney = (amount) => `₹${amount.toLocaleString('en-IN')}`;

  const pending = state.reimbursements.filter(r => r.status === 'pending');
  const received = state.reimbursements.filter(r => r.status === 'received');

  return (
    <div className="reimbursements pb-std">
      <h1 className="mb-section">Split Tracker</h1>

      <div className="flex justify-between items-center mb-section">
        <div>
          <h2 className="caption">Total Pending</h2>
          <div className="bold text-accent" style={{ fontSize: '24px' }}>
            {formatMoney(pending.reduce((acc, curr) => acc + curr.amount, 0))}
          </div>
        </div>
      </div>

      <h2 className="mb-std">Pending</h2>
      {pending.length > 0 ? (
        pending.map(r => (
          <Card key={r.id} className="mb-std flex justify-between items-center bg-surface-elevated">
            <div>
              <div className="bold">{r.person}</div>
              <div className="text-secondary">{formatMoney(r.amount)}</div>
            </div>
            <Button variant="ghost" onClick={() => markReimbursed(r.id)} className="text-accent">
              Mark Paid
            </Button>
          </Card>
        ))
      ) : (
        <p className="text-secondary caption mb-section">All clear! No pending splits.</p>
      )}

      {received.length > 0 && (
        <>
          <h2 className="mb-std mt-section">Received</h2>
          {received.map(r => (
            <Card key={r.id} className="mb-tight flex justify-between items-center opacity-75">
              <div>
                <div className="medium">{r.person}</div>
                <div className="caption text-secondary">{formatMoney(r.amount)}</div>
              </div>
              <span className="text-accent caption">Done</span>
            </Card>
          ))}
        </>
      )}
    </div>
  );
};

export default Reimbursements;
