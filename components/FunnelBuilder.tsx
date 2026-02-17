
import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Type, 
  Image as ImageIcon, 
  Video, 
  Mic, 
  Save, 
  Play,
  Sparkles,
  Loader2,
  Zap,
  Lock,
  ArrowRight,
  Clock,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  CheckCircle2,
  X
} from 'lucide-react';
import { FunnelStep, MessageType, Plan } from '../types';
import { humanizeMessage } from '../services/geminiService';

interface FunnelBuilderProps {
  plan: Plan;
}

const FunnelBuilder: React.FC<FunnelBuilderProps> = ({ plan }) => {
  const [isHumanizing, setIsHumanizing] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [validationErrors, setValidationErrors] = useState<Set<string>>(new Set());
  const [showPlanErrorToast, setShowPlanErrorToast] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [steps, setSteps] = useState<FunnelStep[]>([
    { id: '1', type: 'text', content: 'Olá! Como podemos ajudar hoje? Temos novidades incríveis para você.', delay: 0 },
    { id: '2', type: 'image', content: 'Dê uma olhada na nossa coleção exclusiva!', delay: 2, mediaUrl: 'https://picsum.photos/400/300' }
  ]);

  const isMediaAllowed = (type: MessageType) => plan.allowedMedias.includes(type);

  const addStep = (type: MessageType) => {
    if (!isMediaAllowed(type)) {
      setShowPlanErrorToast(true);
      return;
    }
    const newId = Date.now().toString();
    setSteps([...steps, { id: newId, type, content: '', delay: 1 }]);
    
    // Clear validation error for new step
    setValidationErrors(prev => {
      const next = new Set(prev);
      next.delete(newId);
      return next;
    });

    // Scroll to end after adding
    setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          left: scrollContainerRef.current.scrollWidth,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  useEffect(() => {
    if (showPlanErrorToast) {
      const timer = setTimeout(() => setShowPlanErrorToast(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showPlanErrorToast]);

  const updateStep = (id: string, updates: Partial<FunnelStep>) => {
    setSteps(steps.map(s => s.id === id ? { ...s, ...updates } : s));
    // Clear error for this step as the user types
    if (validationErrors.has(id)) {
      setValidationErrors(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
    if (publishStatus !== 'idle') setPublishStatus('idle');
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
    setValidationErrors(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleHumanize = async (stepId: string, currentContent: string) => {
    if (!currentContent.trim()) return;
    setIsHumanizing(stepId);
    try {
      const result = await humanizeMessage(currentContent, "WhatsApp Business em Angola");
      updateStep(stepId, { content: result });
    } finally {
      setIsHumanizing(null);
    }
  };

  const validateFunnel = () => {
    const errors = new Set<string>();
    steps.forEach(step => {
      const isEmpty = !step.content.trim();
      const isUnauthorized = !isMediaAllowed(step.type);
      
      if (isEmpty || isUnauthorized) {
        errors.add(step.id);
      }
    });
    setValidationErrors(errors);
    return errors.size === 0;
  };

  const handlePublish = async () => {
    setPublishStatus('idle');
    if (!validateFunnel()) {
      setPublishStatus('error');
      // Scroll to first error
      const firstErrorId = Array.from(validationErrors)[0] || steps.find(s => !s.content.trim())?.id;
      if (firstErrorId) {
        const index = steps.findIndex(s => s.id === firstErrorId);
        scrollContainerRef.current?.scrollTo({ left: index * 420, behavior: 'smooth' });
      }
      return;
    }

    setIsPublishing(true);
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsPublishing(false);
    setPublishStatus('success');
    
    // Reset status after 3 seconds
    setTimeout(() => setPublishStatus('idle'), 3000);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col h-full space-y-8 animate-in fade-in duration-700">
      {/* Header Fixo */}
      <div className="flex justify-between items-center bg-[#1e293b]/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-slate-700/50 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 border border-blue-400/20">
            <Zap className="text-white" size={28} fill="white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Modo de Colunas Ativo</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">Editor de Funil Master</h2>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {publishStatus === 'error' && (
            <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-[10px] font-black uppercase animate-bounce">
              <AlertCircle size={14} /> Corrija os erros antes de publicar
            </div>
          )}
          {publishStatus === 'success' && (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-[10px] font-black uppercase">
              <CheckCircle2 size={14} /> Publicado com Sucesso!
            </div>
          )}
          <button className="flex items-center gap-2 px-6 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">
            <Play size={16} /> Ver Fluxo
          </button>
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl transition-all active:scale-95 ${
              isPublishing 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/40'
            }`}
          >
            {isPublishing ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {isPublishing ? 'Publicando...' : 'Publicar no WhatsApp'}
          </button>
        </div>
      </div>

      {/* Área do Funil em Colunas */}
      <div className="relative group/container">
        {/* Controles de Scroll */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-4 bg-slate-900/80 border border-slate-700 rounded-full text-white opacity-0 group-hover/container:opacity-100 transition-opacity backdrop-blur-md shadow-2xl hover:bg-blue-600"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-4 bg-slate-900/80 border border-slate-700 rounded-full text-white opacity-0 group-hover/container:opacity-100 transition-opacity backdrop-blur-md shadow-2xl hover:bg-blue-600"
        >
          <ChevronRight size={24} />
        </button>

        <div 
          ref={scrollContainerRef}
          className="flex flex-row gap-12 overflow-x-auto pb-24 pt-4 px-4 no-scrollbar snap-x scroll-smooth"
        >
          {steps.map((step, index) => {
            const hasError = validationErrors.has(step.id);
            const isUnauthorized = !isMediaAllowed(step.type);
            const isEmpty = !step.content.trim();

            return (
              <React.Fragment key={step.id}>
                {/* Coluna da Mensagem */}
                <div className="flex-shrink-0 w-[380px] snap-center">
                  <div className={`bg-[#1e293b] rounded-[2.5rem] border transition-all duration-500 flex flex-col h-[520px] shadow-2xl relative overflow-hidden ${
                    isHumanizing === step.id 
                      ? 'border-blue-500 ring-4 ring-blue-500/10' 
                      : hasError 
                        ? 'border-red-500 ring-4 ring-red-500/10 animate-shake' 
                        : 'border-slate-700 hover:border-slate-600'
                  }`}>
                    
                    {/* Cabeçalho da Coluna */}
                    <div className={`p-6 border-b flex justify-between items-center ${hasError ? 'bg-red-500/5 border-red-500/20' : 'bg-slate-800/40 border-slate-700'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl border flex items-center justify-center text-[10px] font-black ${hasError ? 'bg-red-500/20 border-red-500/30 text-red-400' : 'bg-slate-900 border-slate-700 text-blue-400'}`}>
                          {index + 1}
                        </div>
                        <div className="flex items-center gap-2">
                          {step.type === 'text' && <Type size={16} className="text-blue-400" />}
                          {step.type === 'image' && <ImageIcon size={16} className="text-emerald-400" />}
                          {step.type === 'video' && <Video size={16} className="text-red-400" />}
                          {step.type === 'audio' && <Mic size={16} className="text-purple-400" />}
                          <span className={`text-[10px] font-black uppercase tracking-widest ${hasError ? 'text-red-400' : 'text-slate-300'}`}>{step.type}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeStep(step.id)}
                        className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Corpo da Mensagem */}
                    <div className="flex-1 p-6 space-y-4">
                      <div className="relative h-full flex flex-col">
                        <textarea 
                          value={step.content}
                          onChange={e => updateStep(step.id, { content: e.target.value })}
                          className={`w-full flex-1 bg-slate-900/50 border rounded-2xl p-5 text-sm outline-none transition-all resize-none font-medium italic placeholder:text-slate-700 ${
                            hasError && isEmpty ? 'border-red-500/50 ring-2 ring-red-500/10' : 'border-slate-800 focus:ring-2 focus:ring-blue-500/20 text-slate-200'
                          }`}
                          placeholder="Escreva a resposta do bot aqui..."
                        />
                        
                        {hasError && isEmpty && (
                          <div className="absolute top-2 right-2 text-red-500 animate-pulse">
                            <AlertCircle size={14} />
                          </div>
                        )}

                        {step.type === 'text' && (
                          <button 
                            onClick={() => handleHumanize(step.id, step.content)}
                            disabled={isHumanizing === step.id || !step.content.trim()}
                            className="absolute bottom-4 right-4 p-3 bg-blue-600 text-white rounded-xl shadow-lg hover:scale-105 transition-all disabled:opacity-50"
                            title="Humanizar com IA"
                          >
                            {isHumanizing === step.id ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                          </button>
                        )}
                      </div>
                      
                      {isUnauthorized && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2">
                          <Lock size={12} className="text-red-400" />
                          <p className="text-[9px] font-black text-red-400 uppercase tracking-tighter">Mídia Bloqueada no Plano {plan.name}</p>
                        </div>
                      )}
                    </div>

                    {/* Rodapé: Temporização de Disparo */}
                    <div className={`p-6 border-t ${hasError ? 'bg-red-500/5 border-red-500/20' : 'bg-slate-900/30 border-slate-700'}`}>
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-blue-400" />
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Tempo de Disparo</span>
                        </div>
                        <span className="text-xs font-black text-white bg-blue-600/20 px-2 py-1 rounded-lg border border-blue-600/20">
                          +{step.delay} min
                        </span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="60" 
                        value={step.delay} 
                        onChange={e => updateStep(step.id, { delay: parseInt(e.target.value) })}
                        className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between mt-2 text-[8px] font-black text-slate-600 uppercase tracking-tighter">
                        <span>Imediato</span>
                        <span>30 min</span>
                        <span>1 hora</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conector Visual entre Colunas */}
                {index < steps.length - 1 && (
                  <div className="flex items-center justify-center -mx-4 z-10">
                    <div className={`p-3 rounded-full border shadow-xl transition-colors ${hasError || validationErrors.has(steps[index+1].id) ? 'bg-red-500/20 border-red-500/30 text-red-400' : 'bg-slate-800/80 border-slate-700 text-blue-400'}`}>
                      <ArrowRight size={24} />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}

          {/* Botão de Adicionar Nova Coluna Final */}
          <div className="flex-shrink-0 flex items-center h-[520px]">
            <button 
              onClick={() => addStep('text')}
              className="w-20 h-20 rounded-[2rem] border-2 border-dashed border-slate-700 flex items-center justify-center text-slate-600 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-600/5 transition-all group"
            >
              <Plus size={32} className="group-hover:scale-125 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Barra de Ferramentas Flutuante */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
        <div className="bg-[#1e293b]/90 backdrop-blur-2xl border border-slate-700/50 p-4 rounded-[3rem] shadow-2xl flex items-center gap-3 ring-1 ring-white/10">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4 mr-2">Adicionar Coluna:</span>
          {[
            { type: 'text' as MessageType, icon: <Type size={20} />, label: 'Texto', color: 'blue' },
            { type: 'image' as MessageType, icon: <ImageIcon size={20} />, label: 'Imagem', color: 'emerald' },
            { type: 'video' as MessageType, icon: <Video size={20} />, label: 'Vídeo', color: 'red' },
            { type: 'audio' as MessageType, icon: <Mic size={20} />, label: 'Áudio', color: 'purple' },
          ].map((btn) => {
            const allowed = isMediaAllowed(btn.type);
            return (
              <button
                key={btn.type}
                onClick={() => addStep(btn.type)}
                className={`group relative flex items-center gap-3 px-6 py-3.5 rounded-full transition-all active:scale-95 ${allowed ? 'bg-slate-800 hover:bg-slate-700 border border-slate-700/50' : 'bg-slate-900/50 border border-transparent opacity-80'}`}
              >
                <div className={`${allowed ? `text-${btn.color}-400` : 'text-slate-600'}`}>{btn.icon}</div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white">{btn.label}</span>
                {!allowed && <div className="absolute -top-1 -right-1 bg-red-600 p-1 rounded-full text-white shadow-lg"><Lock size={10} /></div>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toast de Erro de Plano */}
      {showPlanErrorToast && (
        <div className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-5 fade-in duration-400">
          <div className="bg-[#1e293b] border border-red-500/30 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[320px]">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center text-red-500">
              <AlertCircle size={24} />
            </div>
            <div className="flex-1">
              <p className="text-white text-xs font-black uppercase tracking-tight">Bloqueio de Plano</p>
              <p className="text-slate-400 text-[10px] font-medium leading-tight">Este tipo de mídia não é permitido pelo seu plano.</p>
            </div>
            <button onClick={() => setShowPlanErrorToast(false)} className="text-slate-500 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          50% { transform: translateX(4px); }
          75% { transform: translateX(-4px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out infinite alternate;
          animation-iteration-count: 2;
        }
      `}</style>
    </div>
  );
};

export default FunnelBuilder;
