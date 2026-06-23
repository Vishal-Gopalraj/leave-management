import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import AuthPage from './pages/AuthPage';
import Sidebar from './components/Sidebar';
import EmpDashboard from './pages/EmpDashboard';
import ApplyLeave from './pages/ApplyLeave';
import LeaveHistory from './pages/LeaveHistory';
import AdminDashboard from './pages/AdminDashboard';
import AdminApprovals from './pages/AdminApprovals';
import AdminEmployees from './pages/AdminEmployees';
import AdminReports from './pages/AdminReports';
import { Menu } from 'lucide-react';

function AppShell() {
  const { currentUser } = useApp();
  const isAdmin = currentUser?.role === 'admin';
  const [page, setPage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!currentUser) return <AuthPage />;

  const renderPage = () => {
    if (isAdmin) {
      if (page === 'dashboard') return <AdminDashboard setPage={setPage} />;
      if (page === 'approvals') return <AdminApprovals />;
      if (page === 'employees') return <AdminEmployees />;
      if (page === 'reports') return <AdminReports />;
    } else {
      if (page === 'dashboard') return <EmpDashboard setPage={setPage} />;
      if (page === 'apply') return <ApplyLeave setPage={setPage} />;
      if (page === 'history') return <LeaveHistory />;
    }
    return null;
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Desktop sidebar */}
      <div className="sidebar-desktop-wrapper" style={{ flexShrink: 0 }}>
        <Sidebar active={page} setActive={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Mobile topbar */}
        <div style={{ display: 'none', padding: '12px 16px', background: '#0F1B2D', alignItems: 'center', gap: '12px', position: 'sticky', top: 0, zIndex: 100 }} className="mobile-topbar">
          <button onClick={() => setMobileOpen(true)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            <Menu size={22} />
          </button>
          <span style={{ color: 'white', fontWeight: 700, fontFamily: "'Space Grotesk'" }}>LeaveDesk</span>
        </div>

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {renderPage()}
        </main>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .sidebar-desktop-wrapper { display: none !important; }
          .mobile-topbar { display: flex !important; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
