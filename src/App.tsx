import React from 'react';
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage';
import EarlyAccess from './pages/EarlyAccess';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/early-access" element={<EarlyAccess />} />
        </Routes>
      </Router>
      
    </div>
  )
}

export default App