import React, { useState } from 'react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

function App() {
  const [view, setView] = useState('home');

  return (
    <div style={styles.container}>
      
      {/* 🔥 HEADER */}
      <header style={styles.header}>
        <h1 style={styles.logo}>📚 Smart Study Planner</h1>

        {/* 🔥 CURRENT PAGE TAG */}
        <span style={styles.tag}>
          {view === 'home' ? 'Home' : 'Dashboard'}
        </span>
      </header>

      {/* 🔥 MAIN */}
      <main style={styles.main}>
        {view === 'home' 
          ? <Home setView={setView} /> 
          : <Dashboard setView={setView} />}
      </main>

    </div>
  );
}

/* 🔥 STYLES */
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    background: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    padding: "16px 30px",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff"
  },
  logo: {
    fontSize: "20px"
  },
  tag: {
    background: "#4CAF50",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px"
  },
  main: {
    padding: "20px"
  }
};

export default App;