import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import SalesPage from './pages/SalesPage.jsx';
import TransactionsPage from './pages/TransactionsPage.jsx';
import CustomersPage from './pages/CustomersPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import { navLinks } from './data/mockData.js';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const currentNav = navLinks.find((item) => item.path === location.pathname);
  const pageTitle = currentNav ? currentNav.label : 'Dashboard';

  return (
    <div className="h-screen flex bg-slate-50 text-slate-900 overflow-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 md:pl-64 h-full overflow-hidden">
        <Header
          pageTitle={pageTitle}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/sales" element={<SalesPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="/customers" element={<CustomersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
