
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

  const validatePayment = () => {
    const e: Record<string, string> = {};
    const phoneDigits = paymentData.phone.replace(/\D/g, '');
    const ibanDigits = paymentData.iban.replace(/\D/g, '');

    if (!phoneDigits.startsWith('9') || phoneDigits.length !== 9) {
      e.phone = 'Telefone deve começar com 9 e ter 9 dígitos';
    }
    if (ibanDigits.length !== 21) {
      e.iban = 'IBAN Angolano deve ter 21 dígitos numéricos';
    }
    if (!paymentData.reference.trim()) {
      e.reference = 'ID da Transação é obrigatório';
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
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-inter relative overflow-x-hidden">
      {!isLoggedIn ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className={`w-full max-w-4xl transition-all ${shake ? 'animate-shake' : ''}`}>
            
            {/* Passo: Login */}
            {authStep === 'login' && (
              <div className="max-w-md mx-auto bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 shadow-2xl">
                <div className="flex flex-col items-center mb-10 text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-blue-600/20">
                    <Zap size={32} fill="white" />
                  </div>
                  <h1 className="text-2xl font-black uppercase italic">Envestcommmer</h1>
                  <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Painel Administrativo</p>
                </div>
                <div className="space-y-6">
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Palavra-passe"
                      className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-blue-500/30 outline-none"
                    />
                  </div>
                  {errors.login && <p className="text-red-500 text-[10px] font-bold text-center uppercase">{errors.login}</p>}
                  <button onClick={handleLogin} className="w-full py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black uppercase shadow-xl transition-all">Entrar</button>
                  <button onClick={() => setAuthStep('register')} className="w-full text-slate-500 text-[10px] font-black uppercase tracking-widest">Criar Nova Conta</button>
                </div>
              </div>
            )}

            {/* Passo: Seleção de Plano */}
            {authStep === 'plan' && (
              <div className="animate-in fade-in zoom-in-95 duration-500">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-black uppercase italic mb-2 tracking-tighter">Escolha o seu Poder</h2>
                  <p className="text-slate-400">Pague via BFA e ative sua automação em minutos.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PLANS.map(p => (
                    <div key={p.id} onClick={() => setSelectedPlan(p)} className={`bg-[#1e293b] p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all ${selectedPlan.id === p.id ? 'border-blue-500 ring-8 ring-blue-500/5 shadow-2xl' : 'border-slate-700 hover:border-slate-600'}`}>
                      <h3 className="text-xl font-black uppercase italic mb-4">{p.name}</h3>
                      <p className="text-3xl font-black mb-6">{p.price}</p>
                      <ul className="space-y-3 mb-8">
                        {p.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs font-bold text-slate-400">
                            <CheckCircle2 size={14} className="text-blue-500" /> {f}
                          </li>
                        ))}
                      </ul>
                      <button onClick={() => setAuthStep('payment')} className={`w-full py-4 rounded-xl font-black uppercase text-[10px] tracking-widest ${selectedPlan.id === p.id ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>Selecionar</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Passo: Pagamento Angolano */}
            {authStep === 'payment' && (
              <div className="max-w-2xl mx-auto bg-[#1e293b] rounded-[2.5rem] border border-slate-700 p-10 shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
                <h2 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
                  <CreditCard className="text-blue-500" /> Dados de Depósito BFA
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-[#0f172a] p-6 rounded-3xl border border-slate-700 space-y-4">
                    <div>
                      <span className="text-[9px] font-black text-slate-500 uppercase block tracking-widest">Titular</span>
                      <span className="text-sm font-black text-white italic">José Bandua Cassindula</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-slate-500 uppercase block tracking-widest">IBAN BFA</span>
                      <span className="text-xs font-mono font-bold text-slate-200">AO06 0000 4773 3488 3010 5</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="relative">
                      <Smartphone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${paymentData.phone.length === 9 ? 'text-emerald-500' : 'text-slate-500'}`} />
                      <input 
                        placeholder="Telefone do Envio (9XXXXXXXX)"
                        value={paymentData.phone}
                        onChange={e => setPaymentData({...paymentData, phone: e.target.value.replace(/\D/g, '').slice(0,9)})}
                        className={`w-full bg-[#0f172a] border rounded-xl pl-10 py-3 text-xs outline-none ${errors.phone ? 'border-red-500' : 'border-slate-700'}`}
                      />
                    </div>
                    <div className="relative">
                      <FileText className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${paymentData.iban.length === 21 ? 'text-emerald-500' : 'text-slate-500'}`} />
                      <input 
                        placeholder="Seu IBAN (21 dígitos)"
                        value={paymentData.iban}
                        onChange={e => setPaymentData({...paymentData, iban: e.target.value.replace(/\D/g, '').slice(0,21)})}
                        className={`w-full bg-[#0f172a] border rounded-xl pl-10 py-3 text-xs outline-none ${errors.iban ? 'border-red-500' : 'border-slate-700'}`}
                      />
                    </div>
                    <input 
                      placeholder="Ref. Transação / ID"
                      value={paymentData.reference}
                      onChange={e => setPaymentData({...paymentData, reference: e.target.value})}
                      className={`w-full bg-[#0f172a] border rounded-xl px-4 py-3 text-xs outline-none ${errors.reference ? 'border-red-500' : 'border-slate-700'}`}
                    />
                  </div>
                </div>
                <button onClick={handleSendComprovativo} className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-black uppercase shadow-xl transition-all flex items-center justify-center gap-3">
                  <Upload size={18} /> Enviar Comprovativo
                </button>
              </div>
            )}

            {/* Passo: Pendente */}
            {authStep === 'pending' && (
              <div className="max-w-md mx-auto text-center bg-[#1e293b] p-12 rounded-[3rem] border border-slate-700 shadow-2xl">
                <Clock className="text-emerald-500 mx-auto mb-6 animate-pulse" size={64} />
                <h2 className="text-2xl font-black uppercase mb-4 italic">Em Validação</h2>
                <p className="text-slate-400 text-sm">O seu acesso será liberado em até 60 minutos após a conferência em Luanda.</p>
                <button onClick={handleLogout} className="mt-8 text-xs font-black text-slate-500 uppercase tracking-widest">Voltar</button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <Layout role={role} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} status={paymentStatus} planName={selectedPlan.name}>
          <div className="pb-20">
            {activeTab === 'dashboard' && <Dashboard role={role} plan={selectedPlan} />}
            {activeTab === 'funnels' && <FunnelBuilder plan={selectedPlan} />}
            {activeTab === 'messages' && <MessageLogs role={role} />}
            {activeTab === 'stores' && role === UserRole.OWNER && <StoreManagement />}
            {activeTab === 'settings' && <Settings role={role} />}
          </div>
        </Layout>
      )}

      {/* Global Toast */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-[#1e293b] border border-emerald-500/30 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4">
            <CheckCircle2 className="text-emerald-500" size={24} />
            <p className="text-xs font-bold uppercase tracking-tight">Comprovativo enviado com sucesso. Aguarde a validação.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
