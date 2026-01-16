import React, { useState } from 'react';
import { Header } from './components/Header';
import { ReportForm } from './components/ReportForm';
import { AdminPanel } from './components/AdminPanel';
import { Settings, PlusCircle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'form' | 'admin'>('form');

  return (
    <div className="min-h-screen pb-12 bg-slate-50 font-sans text-gray-800">
      <Header />

      <main className="container mx-auto px-4 lg:px-8 -mt-6 relative z-20">
        
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-gray-100 inline-flex">
            <button
              onClick={() => setView('form')}
              className={`flex items-center px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                view === 'form'
                  ? 'bg-blue-600 text-white shadow-md transform scale-105'
                  : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Laporan Baru
            </button>
            <button
              onClick={() => setView('admin')}
              className={`flex items-center px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                view === 'admin'
                  ? 'bg-gray-800 text-white shadow-md transform scale-105'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              <Settings className="w-4 h-4 mr-2" />
              Admin
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {view === 'form' ? (
            <ReportForm onSuccess={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          ) : (
            <div className="animate-fade-in-up">
               <AdminPanel />
            </div>
          )}
        </div>
      </main>

      <footer className="mt-16 text-center text-gray-400 text-sm pb-8">
        <p className="font-medium opacity-70">&copy; {new Date().getFullYear()} SJKC Mentakab 2. Portal Laporan Digital.</p>
      </footer>
    </div>
  );
};

export default App;