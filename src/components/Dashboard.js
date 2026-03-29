import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { stats, revenueData, transactions, alerts, monthlyGoals, topProducts } from '../data/mockData';
import './Dashboard.css';
 
const TIME_FILTERS = ['1W', '1M', '3M', '1Y'];
 
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="tooltip-label">{label}</div>
        {payload.map((p, i) => (
          <div key={i} className="tooltip-row">
            <span className="tooltip-dot" style={{ background: p.fill || p.color }} />
            <span className="tooltip-name">{p.name}:</span>
            <span className="tooltip-val">${p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};
 
const MiniSparkline = ({ up, color }) => {
  const points = up
    ? '0,30 10,25 20,20 30,22 40,15 50,10 60,5'
    : '0,5 10,10 20,8 30,15 40,18 50,22 60,25';
  return (
    <svg width="60" height="32" viewBox="0 0 60 32">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
 
const MiniProductLine = ({ up }) => {
  const points = up
    ? '0,20 10,16 20,12 30,14 40,8 50,5'
    : '0,5 10,8 20,6 30,12 40,16 50,18';
  const color = up ? '#22c55e' : '#ef4444';
  return (
    <svg width="50" height="22" viewBox="0 0 50 22">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
 
export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState('1M');
  const [hoveredBar, setHoveredBar] = useState(null);
 
  return (
    <div className="dashboard">
      {/* Top Bar */}
      <header className="dash-header">
        <div className="dash-title">
          <h1>Dashboard</h1>
          <span className="dash-period">March 2026</span>
        </div>
        <div className="dash-actions">
          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input type="text" placeholder="Search..." />
          </div>
          <div className="time-filters">
            {TIME_FILTERS.map(f => (
              <button
                key={f}
                className={`time-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>
 
      <div className="dash-body">
        {/* AI Recommendation */}
        <div className="ai-banner fade-in">
          <div className="ai-banner-icon">✦</div>
          <div className="ai-banner-content">
            <span className="ai-label">AI RECOMMENDATION</span>
            <p>
              Your <strong>Tue–Thu sales</strong> are 34% above weekends. A weekend promo could recover{' '}
              <strong className="green">+$1,200</strong> in missed revenue this month.
            </p>
          </div>
          <button className="ai-banner-btn">View →</button>
        </div>
 
        {/* Stat Cards */}
        <div className="stat-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-card fade-in" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="stat-top">
                <span className="stat-label">{s.label}</span>
                <span className={`stat-change ${s.up ? 'up' : 'down'}`}>
                  {s.up ? '↑' : '↑'} {s.change}
                </span>
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-bottom">
                <span className="stat-sub">{s.sub}</span>
                <MiniSparkline up={s.up} color={s.up ? '#22c55e' : '#ef4444'} />
              </div>
            </div>
          ))}
        </div>
 
        {/* Chart + Top Products */}
        <div className="mid-grid">
          {/* Revenue vs Expenses Chart */}
          <div className="chart-card fade-in">
            <div className="card-header">
              <h2>Revenue vs Expenses</h2>
              <button className="link-btn">Full Report</button>
            </div>
            <div className="chart-legend">
              <span className="legend-dot" style={{ background: '#22c55e' }} />
              <span>Revenue</span>
              <span className="legend-dot" style={{ background: '#374151', marginLeft: 12 }} />
              <span>Expenses</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData} barGap={4} barCategoryGap="25%">
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#555a61', fontSize: 10, fontFamily: 'Sora' }}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="revenue" name="Revenue" radius={[4, 4, 0, 0]} fill="#22c55e" />
                <Bar dataKey="expenses" name="Expenses" radius={[4, 4, 0, 0]} fill="#1f2937" />
              </BarChart>
            </ResponsiveContainer>
          </div>
 
          {/* Top Products */}
          <div className="products-card fade-in">
            <div className="card-header">
              <h2>Top Products</h2>
              <button className="link-btn">All</button>
            </div>
            <div className="products-list">
              {topProducts.map((p, i) => (
                <div key={i} className="product-row">
                  <div className="product-icon-wrap">
                    <span>{p.icon}</span>
                  </div>
                  <div className="product-info">
                    <span className="product-name">{p.name}</span>
                    <span className="product-sub">{p.sub}</span>
                  </div>
                  <MiniProductLine up={p.trending} />
                  <div className="product-revenue">
                    <span className="product-amt">${p.revenue.toLocaleString()}</span>
                    <span className={`product-chg ${p.change > 0 ? 'up' : 'down'}`}>
                      {p.change > 0 ? '+' : ''}{p.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
 
        {/* Bottom Grid: Transactions + Alerts + Goals */}
        <div className="bottom-grid">
          {/* Transactions */}
          <div className="trans-card fade-in">
            <div className="card-header">
              <h2>Transactions</h2>
              <button className="link-btn">View All</button>
            </div>
            <div className="trans-list">
              {transactions.map(tx => (
                <div key={tx.id} className="trans-row">
                  <div className="trans-icon" style={{ background: `${tx.color}22` }}>
                    <span>{tx.icon}</span>
                  </div>
                  <div className="trans-info">
                    <span className="trans-title">{tx.title}</span>
                    <span className="trans-time">{tx.time}</span>
                  </div>
                  <span className={`trans-amount ${tx.amount > 0 ? 'positive' : 'negative'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
 
          {/* Smart Alerts */}
          <div className="alerts-card fade-in">
            <div className="card-header">
              <h2>Smart Alerts</h2>
              <button className="link-btn">Manage</button>
            </div>
            <div className="alerts-list">
              {alerts.map(a => (
                <div key={a.id} className="alert-row">
                  <div className="alert-icon" style={{ background: a.bgColor }}>
                    <span>{a.icon}</span>
                  </div>
                  <div className="alert-info">
                    <span className="alert-title">{a.title}</span>
                    <span className="alert-desc">{a.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          {/* Monthly Goals */}
          <div className="goals-card fade-in">
            <div className="card-header">
              <h2>Monthly Goals</h2>
              <button className="link-btn">Edit</button>
            </div>
            <div className="goals-list">
              {monthlyGoals.map((g, i) => {
                const pct = Math.round((g.current / g.target) * 100);
                const isMonetary = g.label === 'Revenue' || g.label === 'Expense Budget';
                return (
                  <div key={i} className="goal-item">
                    <div className="goal-header">
                      <div className="goal-label-row">
                        <span className="goal-icon">{g.icon}</span>
                        <span className="goal-label">{g.label}</span>
                      </div>
                      <span className="goal-pct" style={{ color: g.color }}>{pct}%</span>
                    </div>
                    <div className="goal-bar-track">
                      <div
                        className="goal-bar-fill"
                        style={{ width: `${pct}%`, background: g.color }}
                      />
                    </div>
                    <span className="goal-sub">
                      {isMonetary
                        ? `$${g.current.toLocaleString()} of $${g.target.toLocaleString()}`
                        : `${g.current} of ${g.target}${g.label === 'New Customers' ? ' target' : ' units'}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}