import React from 'react';
import { BottomNavigation } from './BottomNavigation';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

interface AppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ children, hideBottomNav = false }) => {
  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#172033] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main
          className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 ${
            hideBottomNav ? 'pb-28 lg:pb-10' : 'pb-24 lg:pb-10'
          }`}
        >
          {children}
        </main>
        {!hideBottomNav && <BottomNavigation />}
      </div>
    </div>
  );
};
