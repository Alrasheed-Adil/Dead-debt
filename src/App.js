import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import LandingPage from './pages/LandingPage';
import CreateDebt from './components/CreateDebt';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-arabic">

        <div className="flex-grow">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/create-debt" element={<CreateDebt />} />

            {/* Private route */}
            <Route element={<PrivateRoute />}>
              <Route path="/Dashboard" element={<Dashboard />} /> {/* This is the private route */}
            </Route>
          </Routes>
        </div>

        
      </div>
    </Router>
  );
};

export default App;
