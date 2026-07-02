import React, { useState } from 'react';
import Navbar from '../components/shared/Navbar';
import Sidebar from '../components/shared/Sidebar';
import Footer from '../components/shared/Footer';

export const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-vamBackground flex flex-col justify-between">
      {/* Primary Sticky Header */}
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
      
      {/* Mobile Drawer Menu */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {/* Page Content Viewport */}
      <main className="flex-grow pt-16 md:pt-20">
        {children}
      </main>

      {/* Primary Platform Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
