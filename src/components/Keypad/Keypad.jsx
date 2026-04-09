import React from 'react';
import { Delete } from 'lucide-react';
import './Keypad.css';

const Keypad = ({ onKeyPress }) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'delete'];

  return (
    <div className="keypad">
      {keys.map((key) => (
        <button
          key={key}
          className="keypad-btn"
          onClick={() => onKeyPress(key)}
        >
          {key === 'delete' ? <Delete size={24} /> : key}
        </button>
      ))}
    </div>
  );
};

export default Keypad;
