import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login/Login';
import RegisterPage from './pages/RegisterPage';
import VerificationPage from './pages/VerificationPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import SuccessPage from './pages/SuccessPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route path="/verificacion" element={<VerificationPage />} />
        <Route path="/verify" element={<VerifyEmailPage />} />
        <Route path="/exito" element={<SuccessPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
}

export default App;