import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Shifts from './pages/Shifts';
import Fleet from './pages/Fleet';
import Repairs from './pages/Repairs';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/shifts" element={<Shifts />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/repairs" element={<Repairs />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
