import React, { useState, useEffect } from 'react';
import { PoligonLogo } from './components/PoligonLogo';
import { Step1Identity, Step2Archetypes, Step3Visual, StepCommunication, StepCompetitors, StepSales, StepStrategy } from './components/WizardSteps';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { FormData, INITIAL_DATA } from './types';
import { ChevronRight, ChevronLeft, CheckCircle, ShieldCheck, Loader2 } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';

const STEPS = [
  { id: 1, title: 'Identidade' },
  { id: 2, title: 'Arquétipos' },
  { id: 3, title: 'Estilo Visual' },
  { id: 4, title: 'Comunicação' },
  { id: 5, title: 'Concorrentes' },
  { id: 6, title: 'Vendas' },
  { id: 7, title: 'Estratégia' }
];

type ViewState = 'wizard' | 'login' | 'dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('wizard');
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Monitor Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
      if (user && currentView === 'login') {
        setCurrentView('dashboard');
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [currentView]);

  const updateFormData = (fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (currentStep === 1 && !formData.contactName) {
      alert("Por favor, preencha o Nome do Responsável.");
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => prev + 1);
  };

  const handlePrev = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Save to Firebase Firestore
      await addDoc(collection(db, "briefings"), {
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'new'
      });
      
      // Simulate small delay for UX
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1000);

    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Houve um erro ao enviar o briefing. Tente novamente.");
      setIsSubmitting(false);
    }
  };

  const handleNewBriefing = () => {
    setFormData(INITIAL_DATA);
    setCurrentStep(1);
    setIsSuccess(false);
    setCurrentView('wizard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setCurrentView('dashboard');
    } else {
      setCurrentView('login');
    }
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1: return <Step1Identity data={formData} updateData={updateFormData} />;
      case 2: return <Step2Archetypes data={formData} updateData={updateFormData} />;
      case 3: return <Step3Visual data={formData} updateData={updateFormData} />;
      case 4: return <StepCommunication data={formData} updateData={updateFormData} />;
      case 5: return <StepCompetitors data={formData} updateData={updateFormData} />;
      case 6: return <StepSales data={formData} updateData={updateFormData} />;
      case 7: return <StepStrategy data={formData} updateData={updateFormData} />;
      default: return null;
    }
  };

  // --- View Routing ---

  if (currentView === 'login') {
    return (
      <AdminLogin 
        onLoginSuccess={() => setCurrentView('dashboard')} 
        onCancel={() => setCurrentView('wizard')} 
      />
    );
  }

  if (currentView === 'dashboard') {
    if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-[#0b1380]" /></div>;
    // Protect the route if logged out while on dashboard
    if (!isAuthenticated) {
        setCurrentView('login');
        return null;
    }
    return (
      <AdminDashboard 
        onBack={() => setCurrentView('wizard')} 
        lastBriefing={formData} 
      />
    );
  }

  // --- Success View ---
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="neu-flat p-10 md:p-16 max-w-lg w-full text-center space-y-8">
          <div className="w-24 h-24 neu-pressed rounded-full flex items-center justify-center mx-auto text-green-500">
             <CheckCircle size={48} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-bold text-[#0b1380]">Sucesso!</h2>
          <p className="text-gray-600">
            Seu briefing foi enviado para a equipe <span className="font-bold">Poligon</span> com segurança.
          </p>
          <button 
            onClick={handleNewBriefing}
            className="neu-btn neu-btn-primary px-8 py-3 w-full"
          >
            Novo Briefing
          </button>
        </div>
      </div>
    );
  }

  // --- Wizard View ---
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-700">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#E0E5EC]/90 backdrop-blur-sm shadow-[0_4px_10px_-4px_#a3b1c6]">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <PoligonLogo className="h-10 w-auto drop-shadow-sm" />
          <div className="text-[10px] text-gray-500 font-mono tracking-widest hidden sm:block neu-pressed px-3 py-1">BRIEFING V1.0</div>
        </div>
        
        {/* Neumorphic Progress Bar */}
        <div className="w-full px-6 pb-4">
          <div className="max-w-4xl mx-auto">
            <div className="h-3 rounded-full neu-pressed p-[2px]">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#0b1380] to-[#d97904] shadow-md transition-all duration-500 ease-in-out" 
                style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 pb-32">
        
        {/* Step Indicator */}
        <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#d97904] font-bold">Passo {currentStep} de {STEPS.length}</span>
              <h1 className="text-3xl font-bold text-[#0b1380] mt-1 leading-tight">
                {STEPS[currentStep - 1].title}
              </h1>
            </div>
        </div>

        {/* Form Container (Neumorphic Card) */}
        <div className="neu-flat p-6 md:p-12 transition-all duration-500">
          {renderStep()}
        </div>
      </main>

      {/* Sticky Footer Navigation */}
      <footer className="fixed bottom-0 w-full bg-[#E0E5EC]/95 backdrop-blur-md border-t border-white/20 z-40">
        <div className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center">
          
          <button
            onClick={handlePrev}
            disabled={currentStep === 1}
            className={`
              flex items-center px-6 py-3 neu-btn
              ${currentStep === 1 
                ? 'opacity-0 pointer-events-none' 
                : 'hover:text-[#0b1380]'
              }
            `}
          >
            <ChevronLeft size={20} className="mr-2" />
            Voltar
          </button>

          {currentStep < STEPS.length ? (
            <button
              onClick={handleNext}
              className="flex items-center px-8 py-3 neu-btn neu-btn-primary"
            >
              Próximo
              <ChevronRight size={20} className="ml-2" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center px-8 py-3 neu-btn neu-btn-accent"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="mr-2 animate-spin" /> Enviando...
                </>
              ) : (
                'Enviar Briefing'
              )}
            </button>
          )}
        </div>
      </footer>
      
      {/* Admin Trigger */}
      <div className="py-4 text-center mb-24"> 
          <button 
            onClick={handleAdminClick}
            className="text-[10px] text-gray-400 hover:text-[#0b1380] flex items-center justify-center mx-auto gap-2 transition-colors neu-flat-sm px-4 py-2"
          >
            <ShieldCheck size={12} /> {isAuthenticated ? 'Dashboard (Logado)' : 'Admin Area'}
          </button>
      </div>
    </div>
  );
};

export default App;