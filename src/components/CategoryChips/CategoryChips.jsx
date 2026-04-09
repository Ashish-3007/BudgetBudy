import React from 'react';
import './CategoryChips.css';

const categories = [
  { id: 'W', label: 'Wants', color: 'var(--primary)' },
  { id: 'N', label: 'Needs', color: 'var(--secondary)' },
  { id: 'U', label: 'Upskilling', color: 'var(--text-secondary)' },
  { id: 'S', label: 'Savings', color: 'var(--accent)' }
];

const CategoryChips = ({ selectedId, onSelect }) => {
  return (
    <div className="category-chips flex gap-tight">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`chip ${selectedId === cat.id ? 'active' : ''}`}
          onClick={() => onSelect(cat.id)}
          style={{ 
            borderColor: selectedId === cat.id ? cat.color : '',
            backgroundColor: selectedId === cat.id ? `${cat.color}20` : ''
          }}
        >
          {selectedId === cat.id ? cat.label : cat.id}
        </button>
      ))}
    </div>
  );
};

export default CategoryChips;
