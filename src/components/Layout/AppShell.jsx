import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, PieChart, CreditCard, Users, Plus } from 'lucide-react';
import './AppShell.css';

const AppShell = () => {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <main className="main-content">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Home size={24} />
          <span className="caption">Home</span>
        </NavLink>

        <NavLink to="/insights" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <PieChart size={24} />
          <span className="caption">Insights</span>
        </NavLink>

        <div className="nav-item fab-container">
          <button className="fab" onClick={() => navigate('/add')}>
            <Plus size={32} color="#fff" />
          </button>
        </div>

        <NavLink to="/credit" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <CreditCard size={24} />
          <span className="caption">Credit</span>
        </NavLink>

        <NavLink to="/reimbursements" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={24} />
          <span className="caption">Splits</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default AppShell;
