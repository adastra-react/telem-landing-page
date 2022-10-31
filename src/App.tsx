import React from 'react';
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage/HomePage';
import EarlyAccess from './pages/EarlyAccess/EarlyAccess';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/early-access" element={<EarlyAccess />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Router>
      
    </div>
  )
}

export default App