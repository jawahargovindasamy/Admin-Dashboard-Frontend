import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  CalendarRange, 
  CheckSquare, 
  FileText, 
  BarChart2, 
  Settings,
  Sparkles,
  BookOpenCheck
} from 'lucide-react';

const Sidebar = ({ currentTab, setCurrentTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'teachers', label: 'Teachers', icon: Users },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'availability', label: 'Availability', icon: CalendarRange },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'reports', label: 'Reports', icon: BarChart2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-900 text-slate-300 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Section */}
        <div className="flex h-20 items-center gap-3 px-6 border-b border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-500/30">
            <BookOpenCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Klariti LMS</h1>
            <p className="text-xs text-slate-500 font-medium">Administration Platform</p>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsOpen(false); // Close mobile sidebar on select
                }}
                className={`group flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 relative overflow-hidden ${
                  isActive 
                    ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-600/20 active-menu-pill' 
                    : 'hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <Icon className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-100'
                }`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Info Card at Bottom */}
        <div className="p-4 border-t border-slate-800">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-800/30 p-5 border border-slate-700/50">
            {/* Visual background blob */}
            <div className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-blue-500/10 blur-xl" />
            
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 mb-3 border border-blue-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            
            <h4 className="text-sm font-bold text-white mb-1.5">Track, Analyze & Improve Learning</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
              Real-time Insights: Better decisions, Better outcomes.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
