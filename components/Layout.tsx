
import React from 'react';

export type ViewType = 'board' | 'reports' | 'team';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange, title }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Sidebar - Visible on large screens */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
            <span className="material-icons-round text-xl">insights</span>
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800 dark:text-white">MarketerPro</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <button 
            onClick={() => onViewChange('board')}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${activeView === 'board' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <span className="material-icons-round">dashboard</span>
            <span className="font-semibold">Board</span>
          </button>
          
          <button 
            onClick={() => onViewChange('reports')}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${activeView === 'reports' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <span className="material-icons-round">analytics</span>
            <span className="font-semibold">Reports</span>
          </button>

          <button className="w-full flex items-center space-x-3 p-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-round">calendar_today</span>
            <span className="font-medium">Schedule</span>
          </button>
          
          <button 
            onClick={() => onViewChange('team')}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${activeView === 'team' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <span className="material-icons-round">people</span>
            <span className="font-semibold">Team</span>
          </button>
          
          <div className="pt-8 pb-4 text-xs font-bold text-slate-400 uppercase tracking-widest px-3">
            Personal
          </div>
          <button className="w-full flex items-center space-x-3 p-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-round">star_outline</span>
            <span className="font-medium">Favorites</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-round">settings</span>
            <span className="font-medium">Settings</span>
          </button>
        </nav>
        
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <img 
              className="w-10 h-10 rounded-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARSYVkduKstGEYHEheJ3-23bCbKhDIWNpoTR8YztvmeOZkJzFWxGPm3sUYAfUKxlo8xay28cYp7uIDafQ0SSK0MIf3nJKOBdqHKVU0qPLcQoQmM4MCVFZGGJOgIkmjI3__AQFmxr9bifi0AKhcsGWJoODHk1E6OEJRKE3Vs0BluzhGfxou5dbZZ4joOuQel7RS4E7S3qde0TNDcBya0ZHHT7oUEIx3kOwEnJ2Pj2GH9bODIblHctzziXmsg7MA6oxEhyUPPFyNeMo" 
              alt="User profile"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-slate-800 dark:text-white">Alex Rivera</p>
              <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center space-x-8">
            <div className="md:hidden flex items-center space-x-2">
               <span className="material-icons-round text-primary text-2xl">insights</span>
               <h1 className="font-bold text-lg tracking-tight">MarketFlow</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-1">
              <button 
                onClick={() => onViewChange('board')}
                className={`px-4 py-2 transition-all font-semibold border-b-2 ${activeView === 'board' ? 'text-primary border-primary' : 'text-slate-500 border-transparent hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Board
              </button>
              <button 
                onClick={() => onViewChange('reports')}
                className={`px-4 py-2 transition-all font-semibold border-b-2 ${activeView === 'reports' ? 'text-primary border-primary' : 'text-slate-500 border-transparent hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Analytics
              </button>
              <button 
                onClick={() => onViewChange('team')}
                className={`px-4 py-2 transition-all font-semibold border-b-2 ${activeView === 'team' ? 'text-primary border-primary' : 'text-slate-500 border-transparent hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Team
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden lg:block">
              <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input 
                className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary" 
                placeholder="Search..." 
                type="text"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons-round">notifications</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              <span className="material-icons-round text-lg">add</span>
              <span className="hidden sm:inline">Create</span>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
        </div>

        {/* Footer Status */}
        <footer className="h-10 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between text-[11px] text-slate-500 flex-shrink-0">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> System Live</span>
            <span>V 2.4.0</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Powered by Gemini 3.0</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Layout;
