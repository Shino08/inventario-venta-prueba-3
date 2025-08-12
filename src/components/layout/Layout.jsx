import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileMenuButton } from './MobileMenuButton';
import { useState } from 'react';

export const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="bg-dark-bg text-white overflow-x-hidden min-h-screen">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className={`w-64 bg-dark-sidebar fixed h-full left-0 top-0 z-40 p-6 overflow-y-auto transition-transform duration-300 md:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:block`}>
          <Sidebar />
        </div>

        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 md:ml-64">
          <Outlet />
        </div>
      </div>

      {/* Mobile Menu Button */}
      <MobileMenuButton 
        isOpen={isMobileMenuOpen} 
        onClick={toggleMobileMenu} 
      />
    </div>
  );
};


