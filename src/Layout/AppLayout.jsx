import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AppLayout = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="max-w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
