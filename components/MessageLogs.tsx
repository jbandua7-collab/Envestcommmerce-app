
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Filter, 
  RefreshCcw,
  User,
  MessageSquare,
  Image as ImageIcon,
  Video,
  Mic,
  Store
} from 'lucide-react';
import { UserRole } from '../types';

interface LogEntry {
  id: string;
  recipient: string;
  content: string;
  time: string;
  status: 'delivered' | 'sent' | 'failed';
  type: 'text' | 'audio' | 'image' | 'video';
  storeName?: string; // Visível apenas para o Dono
}

const MOCK_LOGS: LogEntry[] = [
  { id: '1', recipient: '+244 912 000 111', content: 'Olá! Como vai o dia por aí? Fixe?', time: '10:45:22', status: 'delivered', type: 'text', storeName: 'Eletro Angola' },
  { id: '2', recipient: '+244 957 403 660', content: 'audio_file_vendas.opus', time: '10:42:10', status: 'sent', type: 'audio', storeName: 'Fashion Boutique' },
  { id: '3', recipient: '+244 923 888 777', content: 'catalogo_luanda_2024.jpg', time: '10:30:05', status: 'failed', type: 'image', storeName: 'Eletro Angola' },
  { id: '4', recipient: '+244 911 222 333', content: 'Obrigado pelo contato! Estamos juntos.', time: '10:15:59', status: 'delivered', type: 'text', storeName: 'Loja Teste' },
  { id: '5', recipient: '+244 955 444 333', content: 'video_demonstracao.mp4', time: '09:50:12', status: 'delivered', type: 'video', storeName: 'Fashion Boutique' },
];

const MessageLogs: React.FC<{ role: UserRole }> = ({ role }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const isOwner = role === UserRole.OWNER;

  const filteredLogs = useMemo(() => {
    return MOCK_LOGS.filter(log => {
      const matchesSearch = 
        log.recipient.toLowerCase().includes(searchTerm.toLowerCase()) || 
        log.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || log.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return <MessageSquare size={14} className="text-blue-400" />;
      case 'audio': return <Mic size={14} className="text-emerald-400" />;
      case 'image': return <ImageIcon size={14} className="text-purple-400" />;
      case 'video': return <Video size={14} className="text-red-400" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Log de Mensagens</h2>
          <p className="text-slate-400 mt-1">
            {isOwner 
              ? 'Monitoramento global de todos os disparos automáticos da rede.' 
              : 'Histórico de interações automáticas da sua loja.'}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-semibold transition-colors">
            <RefreshCcw size={16} /> Atualizar
          </button>
        </div>
      </div>

      <div className="bg-[#1e293b] rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="p-4 bg-slate-800/50 flex flex-col md:flex-row gap-4 border-b border-slate-700">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por número, conteúdo ou loja..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 cursor-pointer"
            >
              <option value="all">Todos os Tipos</option>
              <option value="text">Texto</option>
              <option value="audio">Áudio</option>
              <option value="image">Imagem</option>
              <option value="video">Vídeo</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-700 bg-slate-800/30">
                {isOwner && <th className="px-6 py-4 font-bold"><div className="flex items-center gap-2"><Store size={12}/> Loja</div></th>}
                <th className="px-6 py-4 font-bold"><div className="flex items-center gap-2"><User size={12}/> Destinatário</div></th>
                <th className="px-6 py-4 font-bold">Conteúdo do Funil</th>
                <th className="px-6 py-4 font-bold">Horário</th>
                <th className="px-6 py-4 text-right font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/40 transition-colors group">
                  {isOwner && (
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-slate-300 bg-slate-700/50 px-2 py-1 rounded">
                        {log.storeName}
                      </span>
                    </td>
                  )}
                  <td className="px-6 py-4">
                    <div className="font-medium text-blue-400 text-sm">{log.recipient}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-slate-900 rounded border border-slate-700 group-hover:border-slate-500 transition-colors">
                        {getTypeIcon(log.type)}
                      </div>
                      <span className="text-sm text-slate-300 max-w-[240px] truncate">{log.content}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-500 font-mono">{log.time}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-tight uppercase ${
                      log.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      log.status === 'sent' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {log.status === 'delivered' && <CheckCircle2 size={10} />}
                      {log.status === 'sent' && <Clock size={10} />}
                      {log.status === 'failed' && <XCircle size={10} />}
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={isOwner ? 5 : 4} className="px-6 py-12 text-center text-slate-500 italic text-sm">
                    Nenhuma mensagem encontrada para os filtros aplicados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest px-2">
        <span>Mostrando {filteredLogs.length} resultados</span>
        <span>Angola Region Gateway - Operacional</span>
      </div>
    </div>
  );
};

export default MessageLogs;
