
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import FunnelBuilder from './components/FunnelBuilder';
import StoreManagement from './components/StoreManagement';
import MessageLogs from './components/MessageLogs';
import Settings from './components/Settings';
import { UserRole, Plan } from './types';
import { 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Upload, 
  Lock,
  Clock,
  CreditCard,
  AlertCircle,
  Package,
  Rocket,
  Crown,
  Check,
  ShieldCheck,
  Star,
  X,
  Smartphone,
  FileText
} from 'lucide-react';

const PLANS: Plan[] = [
  { 
    id: 'basic', 
    name: 'Essencial', 
    price: '8.000 Kz', 
    smsLimit: 1500,
    allowedMedias: ['text', 'image'],
    features: ['1.500 SMS / mês', '1 Funil Ativo', 'Texto + Imagem', 'Suporte Básico'] 
  },
  { 
    id: 'plus', 
    name: 'Profissional', 
    price: '15.000 Kz', 
    smsLimit: 10000,
    allowedMedias: ['text', 'image', 'video'],
    features: ['10.000 SMS / mês', '1 Funil Ativo', 'Texto + Imagem + Vídeo', 'Sem Áudio', 'IA Humanizada'] 
  },
  { 
    id: 'premium', 
    name: 'Enterprise', 
    price: '32.000 Kz', 
    smsLimit: 0, 
    allowedMedias: ['text', 'image', 'video', 'audio'],
    features: ['SMS Ilimitado', '1 Funil Ativo', 'Todas as Mídias (Áudio incl.)', 'IA Ilimitada', 'Suporte 24/7'] 
  }
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<UserRole>(UserRole.HOST);
  const [authStep, setAuthStep] = useState<'login' | 'register' | 'plan' | 'payment' | 'pending'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [password, setPassword] = useState('');
  const [regData, setRegData] = useState({ name: '', email: '', whatsapp: '' });
  const [paymentData, setPaymentData] = useState({ phone: '', iban: '', reference: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shake, setShake] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan>(PLANS[1]);
  const [paymentStatus, setPaymentStatus] = useState<'active' | 'pending' | 'expired'>('active');
  const [showToast, setShowToast] = useState(false);

  const triggerError = (newErrors: Record<string, string>) => {
    setErrors(newErrors);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleLogin = () => {
    if (password === 'Cassindula.2023') {
      setRole(UserRole.OWNER);
      setSelectedPlan(PLANS[2]);
      setIsLoggedIn(true);
    } else if (password === 'cliente') {
      setRole(UserRole.HOST);
      setSelectedPlan(PLANS[1]);
      setIsLoggedIn(true);
    } else {
      triggerError({ login: 'Acesso negado. Senha incorreta.' });
    }
  };

  const validateRegister = () => {
    const e: Record<string, string> = {};
    if (!regData.name.trim()) e.name = 'Nome obrigatório';
    if (!regData.email.includes('@')) e.email = 'E-mail inválido';
    if (regData.whatsapp.replace(/\D/g, '').length < 9) e.whatsapp = 'Mínimo 9 dígitos';
    
    if (Object.keys(e).length > 0) {
      triggerError(e);
      return false;
    }
    return true;
  };

  const validatePayment = () => {
    const e: Record<string, string> = {};
    const phoneDigits = paymentData.phone.replace(/\D/g, '');
    const ibanDigits = paymentData.iban.replace(/\D/g, '');

    if (!phoneDigits.startsWith('9') || phoneDigits.length !== 9) {
      e.phone = 'Telefone inválido (Ex: 9XXXXXXXX)';
    }
    if (ibanDigits.length !== 21) {
      e.iban = 'IBAN inválido (Deve conter 21 dígitos)';
    }
    if (!paymentData.reference.trim()) {
      e.reference = 'Referência ou ID obrigatório';
    }

    if (Object.keys(e).length > 0) {
      triggerError(e);
      return false;
    }
    return true;
  };

  const handleSendComprovativo = () => {
    if (validatePayment()) {
      setAuthStep('pending');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthStep('login');
    setPassword('');
    setRegData({ name: '', email: '', whatsapp: '' });
    setPaymentData({ phone: '', iban: '', reference: '' });
  };

  const getPlanIcon = (id: string) => {
    switch (id) {
      case 'basic': return <Package className="w-8 h-8" />;
      case 'plus': return <Rocket className="w-8 h-8" />;
      case 'premium': return <Crown className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 font-inter overflow-hidden relative">
        <div className={`w-full transition-all ${shake ? 'animate-shake' : ''}`}>
          {authStep === 'login' && (
            <div className="max-w-md mx-auto bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 shadow-2xl">
              <div className="flex flex-col items-center mb-10 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-blue-600/20">
                  <Zap className="w-8 h-8 text-white" fill="white" />
                </div>
                <h1 className="text-2xl font-black text-white uppercase italic">Envestcommmer</h1>
                <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Painel Administrativo</p>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 ${errors.login ? 'text-red-500' : 'text-slate-500'}`} size={18} />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
                    placeholder="Palavra-passe"
                    className={`w-full bg-[#0f172a] border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none transition-all ${errors.login ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/30'}`}
                  />
                </div>
                {errors.login && <p className="text-[10px] text-red-500 font-bold uppercase text-center">{errors.login}</p>}

                <button onClick={handleLogin} className="w-full py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black text-white shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 transition-all">
                  Entrar <ArrowRight size={18} />
                </button>
                <button onClick={() => setAuthStep('register')} className="w-full py-4 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-white">Criar Nova Conta</button>
              </div>
            </div>
          )}

          {authStep === 'register' && (
            <div className="max-w-md mx-auto bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 shadow-2xl">
              <h2 className="text-xl font-black mb-8 uppercase text-center">Registo de Loja</h2>
              <div className="space-y-4">
                <div className="space-y-1">
                  <input type="text" placeholder="Nome da Loja" value={regData.name} onChange={e => setRegData({...regData, name: e.target.value})} className={`w-full bg-[#0f172a] border rounded-2xl px-5 py-4 text-sm outline-none ${errors.name ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20'}`} />
                  {errors.name && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.name}</p>}
                </div>
                <div className="space-y-1">
                  <input type="email" placeholder="E-mail" value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})} className={`w-full bg-[#0f172a] border rounded-2xl px-5 py-4 text-sm outline-none ${errors.email ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20'}`} />
                  {errors.email && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.email}</p>}
                </div>
                <div className="space-y-1">
                  <input type="tel" placeholder="WhatsApp (9XXXXXXXX)" value={regData.whatsapp} onChange={e => setRegData({...regData, whatsapp: e.target.value})} className={`w-full bg-[#0f172a] border rounded-2xl px-5 py-4 text-sm outline-none ${errors.whatsapp ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20'}`} />
                  {errors.whatsapp && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.whatsapp}</p>}
                </div>
                <button onClick={() => validateRegister() && setAuthStep('plan')} className="w-full py-5 bg-blue-600 rounded-2xl font-black uppercase text-sm shadow-xl shadow-blue-600/20 mt-4">Próximo Passo</button>
                <button onClick={() => setAuthStep('login')} className="w-full text-slate-500 text-[10px] font-black uppercase mt-4">Voltar</button>
              </div>
            </div>
          )}

          {authStep === 'plan' && (
            <div className="max-w-7xl mx-auto animate-in fade-in duration-700 py-12 px-4">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/10 border border-blue-500/20 rounded-full mb-4">
                  <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Nossos Planos</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">Invista no seu Crescimento</h2>
                <p className="text-slate-400 max-w-xl mx-auto font-medium text-sm">Escolha a potência ideal para automatizar as suas vendas no WhatsApp hoje mesmo.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PLANS.map((p) => {
                  const isSelected = selectedPlan.id === p.id;
                  const isPopular = p.id === 'plus';

                  return (
                    <div 
                      key={p.id} 
                      onClick={() => setSelectedPlan(p)}
                      className={`relative bg-[#1e293b] border-2 rounded-[3rem] p-10 flex flex-col cursor-pointer transition-all duration-300 hover:scale-[1.02] ${isSelected ? 'border-blue-500 ring-8 ring-blue-500/5 shadow-2xl' : 'border-slate-700 hover:border-slate-600 shadow-xl'}`}
                    >
                      {isPopular && (
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-lg whitespace-nowrap">
                          Mais Popular
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-8">
                        <div className={`p-4 rounded-3xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                          {getPlanIcon(p.id)}
                        </div>
                        {isSelected && (
                          <div className="bg-blue-500 rounded-full p-1 shadow-lg shadow-blue-500/30">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        )}
                      </div>

                      <h3 className="text-xl font-black uppercase tracking-tight mb-2 italic">{p.name}</h3>
                      <div className="flex items-baseline gap-1 mb-8">
                        <span className="text-4xl font-black text-white">{p.price}</span>
                        <span className="text-slate-500 text-sm font-bold uppercase">/mês</span>
                      </div>

                      <ul className="space-y-4 mb-12 flex-1">
                        {p.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-500'}`}>
                              <CheckCircle2 size={14} />
                            </div>
                            <span className="text-xs font-bold text-slate-300 uppercase tracking-tight">{f}</span>
                          </li>
                        ))}
                      </ul>

                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedPlan(p); setAuthStep('payment'); }} 
                        className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${isSelected ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/30 active:scale-95' : 'bg-slate-800 hover:bg-slate-750 text-slate-400'}`}
                      >
                        Começar Agora
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-16 text-center">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4">Pagamento 100% Seguro via BFA em Angola</p>
                <div className="flex justify-center gap-8 opacity-30 grayscale">
                  <ShieldCheck size={40} className="text-slate-400" />
                  <Zap size={40} className="text-slate-400" />
                  <CheckCircle2 size={40} className="text-slate-400" />
                </div>
              </div>
            </div>
          )}

          {authStep === 'payment' && (
            <div className="max-w-xl mx-auto bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
               <div className="flex items-center gap-4 mb-8">
                 <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400">
                    <CreditCard size={32} />
                 </div>
                 <h2 className="text-xl font-black uppercase italic tracking-tighter">Dados para Pagamento</h2>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                 <div className="bg-[#0f172a] p-6 rounded-3xl border border-slate-700 space-y-4">
                    <div className="border-b border-slate-800 pb-3">
                      <span className="text-[9px] font-black text-slate-500 uppercase block tracking-widest">Titular da Conta (BFA)</span>
                      <span className="text-sm font-black text-white uppercase italic">José Bandua Candieiro Cassindula</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-500 uppercase block tracking-widest">IBAN</span>
                      <span className="text-xs font-mono font-bold text-slate-200">AO06 0000 4773 3488 3010 5</span>
                    </div>
                    <div className="bg-emerald-500/5 p-4 rounded-2xl border border-emerald-500/20">
                      <span className="text-[9px] font-black text-emerald-500 uppercase block tracking-widest mb-1">BFA Express</span>
                      <span className="text-lg font-mono font-bold text-emerald-400">937 401 670</span>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Seus dados de confirmação</p>
                    
                    <div className="space-y-1">
                      <div className="relative">
                        <Smartphone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${paymentData.phone ? (errors.phone ? 'text-red-500' : 'text-emerald-500') : 'text-slate-500'}`} />
                        <input 
                          type="tel" 
                          placeholder="Telemóvel do Envio (9XXXXXXXX)" 
                          value={paymentData.phone}
                          onChange={(e) => { setPaymentData({...paymentData, phone: e.target.value}); setErrors({}); }}
                          className={`w-full bg-[#0f172a] border rounded-2xl pl-10 pr-4 py-3 text-xs outline-none transition-all ${errors.phone ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20 text-white'}`}
                        />
                      </div>
                      {errors.phone && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.phone}</p>}
                    </div>

                    <div className="space-y-1">
                      <div className="relative">
                        <FileText className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${paymentData.iban ? (errors.iban ? 'text-red-500' : 'text-emerald-500') : 'text-slate-500'}`} />
                        <input 
                          type="text" 
                          placeholder="Seu IBAN (21 dígitos)" 
                          value={paymentData.iban}
                          onChange={(e) => { setPaymentData({...paymentData, iban: e.target.value}); setErrors({}); }}
                          className={`w-full bg-[#0f172a] border rounded-2xl pl-10 pr-4 py-3 text-xs outline-none transition-all ${errors.iban ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20 text-white'}`}
                        />
                      </div>
                      {errors.iban && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.iban}</p>}
                    </div>

                    <div className="space-y-1">
                      <input 
                        type="text" 
                        placeholder="Ref. / ID da Transação" 
                        value={paymentData.reference}
                        onChange={(e) => { setPaymentData({...paymentData, reference: e.target.value}); setErrors({}); }}
                        className={`w-full bg-[#0f172a] border rounded-2xl px-4 py-3 text-xs outline-none transition-all ${errors.reference ? 'border-red-500 bg-red-500/5' : 'border-slate-700 focus:ring-2 focus:ring-blue-500/20 text-white'}`}
                      />
                      {errors.reference && <p className="text-[9px] text-red-500 font-bold uppercase ml-2">{errors.reference}</p>}
                    </div>
                 </div>
               </div>

               <button 
                onClick={handleSendComprovativo} 
                className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-black uppercase text-sm shadow-xl shadow-emerald-600/20 transition-all active:scale-95 flex items-center justify-center gap-3"
               >
                 <Upload size={18} /> Enviar Comprovativo
               </button>
               <button onClick={() => setAuthStep('plan')} className="w-full text-slate-500 text-[10px] font-black uppercase mt-6 hover:text-white transition-colors">Alterar Plano</button>
            </div>
          )}

          {authStep === 'pending' && (
            <div className="max-w-md mx-auto text-center bg-[#1e293b] p-12 rounded-[3rem] border border-slate-700 shadow-2xl">
               <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-500/20">
                 <Clock className="text-emerald-500 animate-spin-slow" size={48} />
               </div>
               <h2 className="text-2xl font-black uppercase mb-4 italic tracking-tighter">Em Validação</h2>
               <p className="text-slate-400 text-sm leading-relaxed italic">O seu acesso será liberado em até 60 minutos. A nossa equipa está a conferir o depósito em Luanda.</p>
               <button onClick={handleLogout} className="mt-12 text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors tracking-widest">Voltar ao Início</button>
            </div>
          )}
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-10 fade-in duration-500">
            <div className="bg-[#1e293b] border border-emerald-500/30 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[320px]">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
                <CheckCircle2 size={24} />
              </div>
              <div className="flex-1">
                <p className="text-white text-xs font-black uppercase tracking-tight">Sucesso</p>
                <p className="text-slate-400 text-[10px] font-medium leading-tight">Comprovativo enviado com sucesso. Aguarde a validação.</p>
              </div>
              <button onClick={() => setShowToast(false)} className="text-slate-500 hover:text-white">
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <Layout role={role} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} status={paymentStatus} planName={selectedPlan.name}>
      <div className="pb-20">
        {activeTab === 'dashboard' && <Dashboard role={role} plan={selectedPlan} />}
        {activeTab === 'funnels' && <FunnelBuilder plan={selectedPlan} />}
        {activeTab === 'messages' && <MessageLogs role={role} />}
        {activeTab === 'stores' && role === UserRole.OWNER && <StoreManagement />}
        {activeTab === 'settings' && <Settings role={role} />}
      </div>
    </Layout>
  );
};

export default App;
