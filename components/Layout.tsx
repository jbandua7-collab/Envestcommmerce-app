
import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Filter, 
  Store, 
  Settings, 
  LogOut,
  Zap,
  Globe,
  CreditCard
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  status?: 'active' | 'pending' | 'expired';
  planName?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, role, activeTab, setActiveTab, onLogout, status = 'active', planName = 'Enterprise' }) => {
  const isOwner = role === UserRole.OWNER;

  const navItems = [
    { id: 'dashboard', label: 'Painel Central', icon: <LayoutDashboard size={20} /> },
    { id: 'funnels', label: 'Meu Funil', icon: <Filter size={20} /> },
    { id: 'messages', label: 'Logs de Disparo', icon: <MessageSquare size={20} /> },
    ...(isOwner ? [{ id: 'stores', label: 'Gestão de Clientes', icon: <Store size={20} /> }] : []),
    { id: 'settings', label: 'Definições', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] border-r border-slate-700 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-slate-700">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-600/20">
            <Zap size={24} className="text-white" fill="white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Envestcommmer</h1>
            <p className="text-[9px] text-blue-400 uppercase font-black tracking-widest">{planName}</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-bold text-xs uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700 space-y-4">
          <div className="bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 border border-slate-700/50">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-[10px] font-black">
               {isOwner ? 'OWN' : 'HST'}
             </div>
             <div className="flex-1 overflow-hidden">
               <p className="text-[11px] font-black truncate">{isOwner ? 'José Cassindula' : 'Cliente Angola'}</p>
               <p className="text-[9px] text-slate-500 truncate">{isOwner ? 'Cassindula.2023' : 'vendas@angola.ao'}</p>
             </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-400/70 hover:text-red-400 hover:bg-red-900/10 rounded-lg transition-colors text-[10px] font-black uppercase tracking-widest"
          >
            <LogOut size={16} />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-40 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-700 p-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-4 text-slate-400 text-sm">
             <div className="flex items-center gap-2">
               <Globe size={16} className="text-blue-400" />
               <span className="text-xs font-bold italic">Região: Angola (Luanda)</span>
             </div>
          </div>
          
          <div className="flex gap-4 items-center">
            {/* Payment Status Indicator */}
            {!isOwner && (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black border transition-all ${
                status === 'active' 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              }`}>
                <CreditCard size={14} />
                <span className="uppercase tracking-widest">
                  PLANO: {planName} ({status === 'active' ? 'VÁLIDO' : 'EM ANÁLISE'})
                </span>
                <div className={`w-1.5 h-1.5 rounded-full ${status === 'active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 animate-pulse'}`} />
              </div>
            )}
            
            {isOwner && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black border bg-blue-500/10 text-blue-400 border-blue-500/20">
                <ShieldCheck size={14} />
                <span className="uppercase tracking-widest">ADMINISTRADOR MASTER</span>
              </div>
            )}

            <div className="h-4 w-px bg-slate-700 mx-1" />

            <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-xl text-[10px] font-black border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              WHATSAPP ATIVO
            </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const ShieldCheck: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
);

export default Layout;
