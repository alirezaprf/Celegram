import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainPage from './components/MainPage'; // Your main page component
import LoginPage from './components/LoginPage'; // Your login page component
import SignUpPage from './components/Signup'; // Your login page component

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/main" element={<MainPage />} />
    </Routes>
  );
};

export default AppRouter;
