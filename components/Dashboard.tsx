
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { TrendingUp, Users, MessageCircle, AlertCircle, Zap } from 'lucide-react';
import { UserRole, Plan } from '../types';

const data = [
  { name: 'Seg', msgs: 400 },
  { name: 'Ter', msgs: 300 },
  { name: 'Qua', msgs: 200 },
  { name: 'Qui', msgs: 278 },
  { name: 'Sex', msgs: 189 },
  { name: 'Sáb', msgs: 239 },
  { name: 'Dom', msgs: 349 },
];

interface DashboardProps {
  role: UserRole;
  plan: Plan;
}

const Dashboard: React.FC<DashboardProps> = ({ role, plan }) => {
  const isOwner = role === UserRole.OWNER;
  const usedSMS = 450; // Mock de uso
  const smsLimit = plan.smsLimit;
  const usagePercentage = smsLimit > 0 ? (usedSMS / smsLimit) * 100 : 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter">Estado do Sistema</h2>
          <p className="text-slate-400 font-medium italic">Visão geral da sua automação em Angola.</p>
        </div>
        
        {/* SMS Usage Progress Widget */}
        {!isOwner && (
          <div className="bg-[#1e293b] p-6 rounded-3xl border border-slate-700 min-w-[300px] shadow-xl">
             <div className="flex justify-between items-end mb-3">
               <div>
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Limite de SMS ({plan.name})</p>
                 <p className="text-xl font-black text-white">{usedSMS} <span className="text-slate-500 text-xs">/ {smsLimit > 0 ? smsLimit : 'Ilimitado'}</span></p>
               </div>
               <div className="text-right">
                 <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Uso</p>
                 <p className="text-sm font-black text-blue-300">{smsLimit > 0 ? `${usagePercentage.toFixed(1)}%` : '0%'}</p>
               </div>
             </div>
             <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
               <div 
                className="h-full bg-gradient-to-r from-blue-600 to-emerald-400 rounded-full transition-all duration-1000" 
                style={{ width: `${smsLimit > 0 ? usagePercentage : 100}%` }} 
               />
             </div>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Disparos Hoje', value: usedSMS.toString(), icon: <MessageCircle className="text-blue-400" />, trend: '+12%' },
          { label: 'Plano Atual', value: plan.name, icon: <Zap className="text-emerald-400" />, trend: 'Ativo' },
          { label: 'Conversão', value: '18.2%', icon: <Users className="text-purple-400" />, trend: '+2.1%' },
          { label: 'Taxa de Erro', value: '0.8%', icon: <AlertCircle className="text-red-400" />, trend: '-0.2%' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#1e293b] p-6 rounded-3xl border border-slate-700 shadow-lg group hover:border-blue-500/30 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-800 rounded-2xl group-hover:scale-110 transition-transform">{stat.icon}</div>
              <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${stat.trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black mt-1 uppercase italic tracking-tighter">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-[#1e293b] p-8 rounded-3xl border border-slate-700 shadow-xl">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-8">Fluxo de Mensagens Mensal</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorMsgs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} fontStyle="italic" />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '16px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="msgs" stroke="#3b82f6" fillOpacity={1} fill="url(#colorMsgs)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-slate-700 flex flex-col shadow-xl">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Ações em Tempo Real</h3>
          <div className="space-y-4 flex-1">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex gap-4 items-center p-4 hover:bg-slate-800/50 rounded-2xl transition-all border border-transparent hover:border-slate-700/50">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-xs">
                  {i === 0 ? '💬' : i === 1 ? '📸' : '🎤'}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-xs font-black uppercase tracking-tight truncate">Disparo Automático</p>
                  <p className="text-[10px] text-slate-500 font-mono">+244 957 ...</p>
                </div>
                <span className="text-[9px] text-slate-600 font-black uppercase">2m</span>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-4 bg-slate-800 hover:bg-slate-700 text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl transition-all border border-slate-700">
            Ver Relatório Completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
