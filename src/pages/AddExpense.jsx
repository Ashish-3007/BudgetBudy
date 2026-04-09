import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card/Card';
import Button from '../components/Button/Button';
import Keypad from '../components/Keypad/Keypad';
import CategoryChips from '../components/CategoryChips/CategoryChips';
import { useBudget } from '../context/BudgetContext';

const AddExpense = () => {
  const navigate = useNavigate();
  const { addExpense } = useBudget();
  
  const [amount, setAmount] = useState('0');
  const [category, setCategory] = useState(null);
  const [reimbursable, setReimbursable] = useState(false);
  const [person, setPerson] = useState('');
  
  const [feedback, setFeedback] = useState(null);

  const handleKeyPress = (key) => {
    if (key === 'delete') {
      setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    } else {
      setAmount(prev => prev === '0' ? key : prev + key);
    }
  };

  const handleSave = () => {
    if (amount === '0' || !category) return;
    
    // Add expense and get instant feedback
    const result = addExpense({ 
      amount, 
      category, 
      reimbursable, 
      person: reimbursable ? person : null 
    });

    setFeedback(result);
    // Auto-dismiss after 2 seconds or require user to dismiss
  };

  const formatMoney = (val) => `₹${Number(val).toLocaleString('en-IN')}`;

  if (feedback) {
    return (
      <div className="flex-col justify-center items-center" style={{ height: '80vh' }}>
        <Card elevated className="text-center">
          <h2 className="mb-std text-primary-color">Expense Logged</h2>
          <p className="mb-section text-secondary" style={{ fontSize: '18px' }}>
            This increases <span className="bold text-primary">{feedback.categoryLabel}</span> to <span className={feedback.isExceeded ? 'text-danger bold' : 'text-accent bold'}>{feedback.newPercentage}%</span>
          </p>
          {feedback.isExceeded && (
            <p className="text-danger caption mb-section">
              Warning: This category is above its {feedback.max}% target.
            </p>
          )}
          <Button fullWidth onClick={() => navigate('/')}>Done</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="add-expense flex-col" style={{ height: '100%' }}>
      <h1 className="mb-std">Add Expense</h1>
      
      {/* Display */}
      <div className="mb-section text-center">
        <div className="amount-display bold" style={{ fontSize: '48px', minHeight: '60px' }}>
          {formatMoney(amount)}
        </div>
      </div>

      {/* Category Selection */}
      <div className="mb-section">
        <h2 className="caption mb-micro">Category</h2>
        <CategoryChips selectedId={category} onSelect={setCategory} />
      </div>

      {/* Optional Toggles */}
      <div className="mb-std flex justify-between items-center">
        <span className="medium">Reimbursable (Split)</span>
        <button 
          className="btn-ghost text-accent" 
          onClick={() => setReimbursable(!reimbursable)}
          style={{ cursor: 'pointer', padding: '4px' }}
        >
          {reimbursable ? 'Enabled' : 'Disabled'}
        </button>
      </div>

      {reimbursable && (
        <input 
          type="text" 
          placeholder="Who owes you?" 
          className="mb-section bg-surface p-std"
          style={{ width: '100%', borderRadius: '12px', border: '1px solid var(--surface-elevated)', color: 'white' }}
          value={person}
          onChange={(e) => setPerson(e.target.value)}
        />
      )}

      {/* Keypad */}
      <div className="mt-auto">
        <Keypad onKeyPress={handleKeyPress} />
        <Button 
          fullWidth 
          className="mt-std mt-4 mb-section"
          disabled={amount === '0' || !category}
          onClick={handleSave}
        >
          Save Component
        </Button>
      </div>
    </div>
  );
};

export default AddExpense;
