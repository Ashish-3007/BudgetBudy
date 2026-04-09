import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/Layout/AppShell';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Insights from './pages/Insights';
import CreditTracker from './pages/CreditTracker';
import Reimbursements from './pages/Reimbursements';
import { BudgetProvider } from './context/BudgetContext';

function App() {
  return (
    <BudgetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="insights" element={<Insights />} />
            <Route path="add" element={<AddExpense />} />
            <Route path="credit" element={<CreditTracker />} />
            <Route path="reimbursements" element={<Reimbursements />} />
          </Route>
        </Routes>
      </Router>
    </BudgetProvider>
  );
}

export default App;
