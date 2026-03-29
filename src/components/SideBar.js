import React, { useState } from 'react';
import './SideBar.css';
 
const navItems = {
  overview: [
    { id: 'dashboard', label: 'Dashboard', icon: '⊞', badge: null },
    { id: 'ai-insights', label: 'AI Insights', icon: '✦', badge: 3 },
  ],
  finance: [
    { id: 'revenue', label: 'Revenue', icon: '↑', badge: null },
    { id: 'expenses', label: 'Expenses', icon: '↓', badge: null },
    { id: 'invoices', label: 'Invoices', icon: '□', badge: null },
  ],
  business: [
    { id: 'products', label: 'Products', icon: '◈', badge: null },
    { id: 'customers', label: 'Customers', icon: '◎', badge: null },
    { id: 'reports', label: 'Reports', icon: '▤', badge: null },
  ],
};
 
export default function Sidebar({ activePage, setActivePage }) {
  const [collapsed, setCollapsed] = useState(false);
 
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">
          <span>BI</span>
        </div>
        {!collapsed && (
          <div className="logo-text">
            <span className="logo-small">SMART BUSINESS</span>
            <span className="logo-big">BI<span className="logo-accent">smart</span></span>
          </div>
        )}
      </div>
 
      <div className="business-switcher">
        <div className="business-avatar">SN</div>
        {!collapsed && (
          <>
            <span className="business-name">Souk Al Noor</span>
            <span className="chevron">‹</span>
          </>
        )}
      </div>
 
      <nav className="sidebar-nav">
        {Object.entries(navItems).map(([section, items]) => (
          <div key={section} className="nav-section">
            {!collapsed && <span className="nav-section-label">{section.toUpperCase()}</span>}
            {items.map(item => (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => setActivePage(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {!collapsed && <span className="nav-label">{item.label}</span>}
                {item.badge && !collapsed && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>
 
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">KA</div>
          {!collapsed && (
            <div className="user-details">
              <span className="user-name">Karim Aziz</span>
              <span className="user-role">Owner · Pro Plan</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}