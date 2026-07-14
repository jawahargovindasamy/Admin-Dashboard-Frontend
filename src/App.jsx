import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { Info, HelpCircle } from 'lucide-react';

const AppContent = () => {
  const { user, loading } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold tracking-wide text-slate-400">Loading LMS Admin Portal...</p>
        </div>
      </div>
    );
  }

  // If not logged in, show login page
  if (!user) {
    return <Login />;
  }

  // If logged in, render main layout with Sidebar, Header, and Active Page Content
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isOpen={mobileSidebarOpen}
        setIsOpen={setMobileSidebarOpen}
      />

      {/* Main Workspace Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        
        {/* Top Header */}
        <Header onMenuClick={() => setMobileSidebarOpen(true)} />

        {/* Dynamic Tab Switcher */}
        {currentTab === 'dashboard' ? (
          <Dashboard />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 min-h-[calc(100vh-80px)]">
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm max-w-md text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mx-auto mb-4 border border-blue-100">
                <HelpCircle className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-1.5 uppercase tracking-wide text-xs">Section Coming Soon</h2>
              <h3 className="text-base font-bold text-slate-700 capitalize mb-2">{currentTab} Administration</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                This administrative workspace is currently being integrated into the core dashboard structure. Real-time data sync for this module is scheduled in the next sprint.
              </p>
              <button 
                onClick={() => setCurrentTab('dashboard')}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold shadow-md transition-colors"
              >
                Return to Analytics Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
