
import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  ExternalLink, 
  ShieldCheck, 
  Mail, 
  Phone,
  Settings2,
  Trash2,
  MapPin,
  TrendingUp,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { MOCK_STORES } from '../constants';

const StoreManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStores = MOCK_STORES.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestão de Hospedeiros</h2>
          <p className="text-slate-400 mt-1">Controle as lojas que utilizam sua infraestrutura de funis Envestcommmer.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl text-sm font-bold shadow-lg shadow-blue-600/20 transition-all transform hover:scale-105 active:scale-95">
          <Plus size={18} /> Cadastrar Nova Loja
        </button>
      </div>

      {/* Busca e Filtros */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
        <input 
          type="text" 
          placeholder="Pesquisar loja por nome ou e-mail..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#1e293b] border border-slate-700 rounded-2xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all shadow-sm"
        />
      </div>

      {/* Grid de Lojas */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredStores.map((store) => (
          <div key={store.id} className="bg-[#1e293b] rounded-3xl border border-slate-700 overflow-hidden hover:border-slate-500 transition-all group shadow-sm">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-xl font-bold border border-slate-700 group-hover:scale-110 transition-transform">
                    {store.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{store.name}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-xs mt-1 font-medium">
                      <MapPin size={12} /> {store.location}
                    </div>
                  </div>
                </div>
                <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-xl transition-colors">
                  <MoreVertical size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-slate-300 text-sm bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
                  <Mail size={16} className="text-blue-400" />
                  <span className="truncate">{store.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-sm bg-slate-800/50 p-3 rounded-2xl border border-slate-700/50">
                  <Phone size={16} className="text-emerald-400" />
                  <span>{store.whatsapp}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700/50">
                <div className="text-center">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Funis</p>
                  <p className="text-lg font-bold">{store.activeFunnelsCount}</p>
                </div>
                <div className="text-center border-x border-slate-700/50">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Envios</p>
                  <p className="text-lg font-bold text-emerald-400">{store.totalMessagesSent.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Status</p>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                    ATIVO
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/30 p-4 border-t border-slate-700 flex justify-between items-center">
              <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-blue-400 transition-colors" title="Configurações da Loja">
                  <Settings2 size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-400 transition-colors" title="Excluir Loja">
                  <Trash2 size={18} />
                </button>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors group/link">
                ACESSAR PAINEL <ExternalLink size={14} className="group-hover/link:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6 flex items-start gap-4">
        <div className="bg-blue-600 p-3 rounded-2xl">
          <ShieldCheck className="text-white" size={24} />
        </div>
        <div>
          <h4 className="text-lg font-bold text-blue-100">Segurança de Dados</h4>
          <p className="text-sm text-blue-200/70 mt-1">Como administrador, você tem acesso total aos logs de todas as lojas. Certifique-se de seguir as normas de privacidade de Angola (APD) ao gerenciar dados de terceiros.</p>
        </div>
      </div>
    </div>
  );
};

export default StoreManagement;
