import React, { useState } from 'react';
import Sidebar from './components/SideBar';
import Dashboard from './components/Dashboard';
import './App.css';
 
function App() {
  const [activePage, setActivePage] = useState('dashboard');
 
  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        <Dashboard />
      </main>
    </div>
  );
}
 
export default App;
 
