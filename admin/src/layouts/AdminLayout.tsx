import React from 'react';
import { Outlet } from 'react-router-dom';
import SidebarNavigation from '../components/SidebarNavigation';
import TopAppBar from '../components/TopAppBar';

const AdminLayout: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <SidebarNavigation />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--md-sys-color-background)' }}>
        <TopAppBar />
        <main style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          <div className="m3-grid">
            <div style={{ gridColumn: '1 / -1' }}>
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
