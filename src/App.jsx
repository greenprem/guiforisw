import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import AlkaDashboard from './pages/AlkaDashboard';
import JwalaDashboard from './pages/JwalaDashboard';
import UlkaDashboard from './pages/UlkaDashboard';
import { SerialProvider } from './context/SerialContext';

function App() {
  return (
    <SerialProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard/alka" element={<AlkaDashboard />} />
          <Route path="dashboard/jwala" element={<JwalaDashboard />} />
          <Route path="dashboard/ulka" element={<UlkaDashboard />} />
        </Route>
      </Routes>
    </SerialProvider>
  );
}

export default App;
