import React, { createContext, useContext, useState, useEffect } from 'react';

const BudgetContext = createContext();

const defaultInitialState = {
  balance: 24500, // Reality snapshot balance
  creditUsed: 12000,
  creditDue: 5000,
  transactions: [],
  reimbursements: [],
  targets: {
    W: { label: 'Wants', max: 30, current: 0 },
    N: { label: 'Needs', max: 50, current: 0 },
    U: { label: 'Upskilling', max: 10, current: 0 },
    S: { label: 'Savings', max: 10, current: 0 }
  }
};

export const BudgetProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('spendmirror_state');
    if (saved) return JSON.parse(saved);
    return defaultInitialState;
  });

  useEffect(() => {
    localStorage.setItem('spendmirror_state', JSON.stringify(state));
  }, [state]);

  const addExpense = ({ amount, category, reimbursable, person }) => {
    const newTransaction = {
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString()
    };

    setState(prev => {
      // Calculate new percentage for this category based on total expected monthly income
      // Assuming a base monthly income for target calc (e.g., 50000)
      const monthlyIncome = 50000;
      
      const newTargets = { ...prev.targets };
      
      // Update target usage
      const newCurrentPct = newTargets[category].current + ((parseFloat(amount) / monthlyIncome) * 100);
      newTargets[category] = {
        ...newTargets[category],
        current: newCurrentPct
      };

      const newReimbursements = [...prev.reimbursements];
      if (reimbursable && person) {
        newReimbursements.push({
          id: Date.now() + 1,
          person,
          amount: parseFloat(amount),
          status: 'pending'
        });
      }

      return {
        ...prev,
        balance: prev.balance - parseFloat(amount),
        transactions: [newTransaction, ...prev.transactions],
        targets: newTargets,
        reimbursements: newReimbursements
      };
    });

    // Return the new target state to calculate immediate behavioral feedback
    const updatedTarget = state.targets[category].current + ((parseFloat(amount) / 50000) * 100);
    return {
      categoryLabel: state.targets[category].label,
      newPercentage: updatedTarget.toFixed(1),
      max: state.targets[category].max,
      isExceeded: updatedTarget > state.targets[category].max
    };
  };

  const markReimbursed = (id) => {
    setState(prev => ({
      ...prev,
      reimbursements: prev.reimbursements.map(r => 
        r.id === id ? { ...r, status: 'received' } : r
      )
    }));
  };

  return (
    <BudgetContext.Provider value={{ state, addExpense, markReimbursed }}>
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => useContext(BudgetContext);
