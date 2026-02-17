
import React, { useState } from 'react';
import { 
  Smartphone, 
  QrCode,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Zap,
  Power
} from 'lucide-react';
import { UserRole } from '../types';

const Settings: React.FC<{ role: UserRole }> = ({ role }) => {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const startConnection = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter">Configuração WhatsApp</h2>
          <p className="text-slate-500 text-sm font-bold mt-1">Ligue o seu telemóvel ao Envestcommmer.</p>
        </div>
        <div className={`px-4 py-2 rounded-2xl border flex items-center gap-2 font-black text-[10px] uppercase ${connected ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
          <div className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
          {connected ? 'Instância Ativa' : 'Desconectado'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 flex flex-col items-center justify-center text-center shadow-2xl min-h-[400px]">
          {!connected && !connecting ? (
            <>
              <div className="bg-white p-6 rounded-3xl mb-8 shadow-xl">
                <QrCode size={180} className="text-[#0f172a]" />
              </div>
              <h3 className="text-lg font-black uppercase mb-2">Escaneie o QR Code</h3>
              <p className="text-xs text-slate-500 font-bold max-w-[200px] mb-8">Abra o WhatsApp > Aparelhos Conectados > Conectar um Aparelho.</p>
              <button onClick={startConnection} className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-emerald-600/20 transition-all">Iniciar Sincronização</button>
            </>
          ) : connecting ? (
            <div className="space-y-6">
              <RefreshCw size={64} className="text-blue-500 animate-spin mx-auto" />
              <p className="text-sm font-black text-slate-300 uppercase animate-pulse">Estabelecendo Ponte Segura...</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="w-32 h-32 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-500/20">
                <CheckCircle2 size={60} className="text-emerald-500" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Tudo Pronto!</h3>
                <p className="text-xs text-slate-500 font-bold mt-2">+244 9XX XXX XXX está a responder.</p>
              </div>
              <button onClick={() => setConnected(false)} className="flex items-center gap-2 mx-auto text-red-500 font-black uppercase text-[10px] hover:text-red-400 transition-colors">
                <Power size={14} /> Desligar Instância
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-[#1e293b] rounded-[2rem] border border-slate-700 p-8">
            <h4 className="flex items-center gap-2 font-black text-xs uppercase text-blue-400 mb-6"><Zap size={14} /> Regras de Automação</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-[#0f172a] rounded-2xl border border-slate-800">
                <span className="text-xs font-bold text-slate-300">Responder Apenas Keywords</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full flex items-center px-1"><div className="w-3 h-3 bg-white rounded-full ml-auto" /></div>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#0f172a] rounded-2xl border border-slate-800">
                <span className="text-xs font-bold text-slate-300">Gravar Áudio como Resposta</span>
                <div className="w-10 h-5 bg-slate-700 rounded-full flex items-center px-1"><div className="w-3 h-3 bg-white rounded-full" /></div>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-[2rem] flex gap-4">
             <AlertTriangle className="text-amber-500 shrink-0" size={24} />
             <p className="text-[10px] font-bold text-amber-200/70 leading-relaxed italic">
               Nota de Segurança: Mantenha a aba aberta para garantir que os Webhooks funcionem em tempo real no servidor angolano.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
