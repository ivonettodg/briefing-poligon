import React from 'react';
import { FormData, TypographyStyle, Archetype, Objective, MarketPerception } from '../types';
import { ARCHETYPES, MONTHS, OBJECTIVES, COMMUNICATION_CHANNELS, WEEKS_OF_MONTH, DAYS_OF_WEEK, MARKET_PERCEPTIONS, SALES_CHANNELS } from '../constants';
import * as Icons from 'lucide-react';

interface StepProps {
  data: FormData;
  updateData: (fields: Partial<FormData>) => void;
}

// --- Step 1: Identidade ---
export const Step1Identity: React.FC<StepProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Nome do Responsável *</label>
          <input
            type="text"
            value={data.contactName}
            onChange={(e) => updateData({ contactName: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="Seu nome completo"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Nome da Empresa</label>
          <input
            type="text"
            value={data.companyName}
            onChange={(e) => updateData({ companyName: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="Nome da sua marca"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Telefone / WhatsApp</label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => updateData({ phone: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="(00) 00000-0000"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">E-mail Corporativo</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => updateData({ email: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="nome@empresa.com.br"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Slogan / Tagline</label>
        <input
          type="text"
          value={data.slogan}
          onChange={(e) => updateData({ slogan: e.target.value })}
          className="w-full px-5 py-4 neu-input"
          placeholder="Ex: Just Do It"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Diferencial Principal (USP)</label>
        <textarea
          value={data.usp}
          onChange={(e) => updateData({ usp: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="O que torna sua empresa única no mercado?"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Portfólio de Produtos/Serviços</label>
        <textarea
          value={data.portfolio}
          onChange={(e) => updateData({ portfolio: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Liste brevemente o que você vende."
        />
      </div>
    </div>
  );
};

// --- Step 2: Arquétipos ---
export const Step2Archetypes: React.FC<StepProps> = ({ data, updateData }) => {
  const toggleArchetype = (id: Archetype) => {
    const current = data.selectedArchetypes;
    if (current.includes(id)) {
      updateData({ selectedArchetypes: current.filter(a => a !== id) });
    } else {
      if (current.length < 3) {
        updateData({ selectedArchetypes: [...current, id] });
      }
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-[#0b1380]">Selecione até 3 Arquétipos</h3>
        <p className="text-sm text-gray-500 mt-1">Quais personalidades definem a alma da sua marca?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {ARCHETYPES.map((arch) => {
          const isSelected = data.selectedArchetypes.includes(arch.id);
          const IconComponent = (Icons as any)[arch.icon] || Icons.HelpCircle;

          return (
            <div
              key={arch.id}
              onClick={() => toggleArchetype(arch.id)}
              className={`
                cursor-pointer relative p-5 rounded-2xl flex flex-col items-center text-center gap-3 transition-all duration-300
                ${isSelected 
                  ? 'neu-pressed border border-[#d97904]' 
                  : 'neu-flat-sm hover:translate-y-[-4px] border border-transparent'
                }
              `}
            >
              <div className={`
                p-4 rounded-full transition-all
                ${isSelected ? 'bg-[#d97904] text-white shadow-inner' : 'text-[#0b1380] neu-flat-sm'}
              `}>
                <IconComponent size={24} strokeWidth={isSelected ? 2.5 : 2} />
              </div>
              <div className="z-10">
                <h4 className={`font-bold text-sm ${isSelected ? 'text-[#d97904]' : 'text-gray-600'}`}>{arch.id}</h4>
                <p className="text-[10px] text-gray-400 mt-1 font-medium leading-tight">{arch.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-center text-sm text-[#0b1380] font-bold mt-6 py-2 px-4 neu-pressed inline-block mx-auto rounded-full">
        Selecionados: {data.selectedArchetypes.length} / 3
      </p>
    </div>
  );
};

// --- Step 3: Identidade Visual ---
export const Step3Visual: React.FC<StepProps> = ({ data, updateData }) => {
  const typographies: TypographyStyle[] = ['Serifa', 'Sem Serifa', 'Manuscrita', 'Decorativa'];
  const visualStyleOptions = ['Minimalista', 'Retrô', 'Sutil', 'Sério', 'Clássico', 'Moderno', 'Vintage'];
  
  // Mapping styles to visual font families
  const fontStyles: Record<string, React.CSSProperties> = {
    'Serifa': { fontFamily: "'Playfair Display', serif", fontSize: '1.4rem' },
    'Sem Serifa': { fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 800 },
    'Manuscrita': { fontFamily: "'Dancing Script', cursive", fontSize: '1.6rem' },
    'Decorativa': { fontFamily: "'Cinzel', serif", fontSize: '1rem', fontWeight: 700, letterSpacing: '1px' },
  };

  const toggleStyleOption = (style: string) => {
    const current = data.logoStyles || [];
    if (current.includes(style)) {
      updateData({ logoStyles: current.filter(s => s !== style) });
    } else {
      updateData({ logoStyles: [...current, style] });
    }
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-2xl mx-auto py-4">
      
      {/* Visual Style Keywords */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-4 tracking-wide text-center">
          Qual estilo visual sua logo deve ter?
        </label>
        <div className="flex flex-wrap justify-center gap-3">
          {visualStyleOptions.map((style) => {
            const isSelected = (data.logoStyles || []).includes(style);
            return (
              <button
                key={style}
                onClick={() => toggleStyleOption(style)}
                className={`
                  py-2 px-4 rounded-full text-sm font-semibold transition-all
                  ${isSelected
                    ? 'neu-pressed text-[#d97904] border border-[#d97904]/20'
                    : 'neu-flat-sm text-gray-500 hover:text-[#0b1380]'
                  }
                `}
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>

      {/* Typography */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-6 tracking-wide text-center">Preferência Tipográfica</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {typographies.map((type) => (
            <button
              key={type}
              onClick={() => updateData({ typography: type })}
              className={`
                py-6 px-2 rounded-xl transition-all flex flex-col items-center justify-center gap-2 h-28
                ${data.typography === type
                  ? 'neu-pressed text-[#d97904] border border-[#d97904]/20'
                  : 'neu-flat-sm text-gray-500 hover:text-[#0b1380] hover:scale-[1.02]'
                }
              `}
            >
              <span style={fontStyles[type]}>
                Logotipo
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70 font-sans">{type}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colors Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Quais cores sua logo deve ter?</label>
          <div className="relative">
             <Icons.Palette className="absolute left-4 top-4 text-gray-400" size={20} />
             <input
              type="text"
              value={data.desiredColors}
              onChange={(e) => updateData({ desiredColors: e.target.value })}
              className="w-full pl-12 pr-5 py-4 neu-input"
              placeholder="Ex: Azul marinho, Dourado..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Cores a evitar</label>
          <div className="relative">
            <Icons.Ban className="absolute left-4 top-4 text-gray-400" size={20} />
            <input
              type="text"
              value={data.avoidColors}
              onChange={(e) => updateData({ avoidColors: e.target.value })}
              className="w-full pl-12 pr-5 py-4 neu-input"
              placeholder="Ex: Marrom, Rosa neon..."
            />
          </div>
        </div>
      </div>

      {/* Reference Logos */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Cite duas logos que sua marca mais deve se identificar?</label>
        <textarea
          value={data.referenceLogos}
          onChange={(e) => updateData({ referenceLogos: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Ex: Apple (pela simplicidade) e Nike (pelo movimento)..."
        />
      </div>

    </div>
  );
};

// --- Step 4: Comunicação ---
export const StepCommunication: React.FC<StepProps> = ({ data, updateData }) => {
  
  const toggleChannel = (channel: string) => {
    const current = data.existingChannels || [];
    if (current.includes(channel)) {
      updateData({ existingChannels: current.filter(c => c !== channel) });
    } else {
      updateData({ existingChannels: [...current, channel] });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Existing Channels */}
      <div className="neu-flat p-8">
        <h4 className="font-bold text-[#0b1380] mb-6 flex items-center gap-2">
          <Icons.Share2 size={22} className="text-[#d97904]" /> Canais de Comunicação Atuais
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {COMMUNICATION_CHANNELS.map((channel) => {
            const isChecked = data.existingChannels?.includes(channel);
            return (
              <label key={channel} className={`
                flex items-center space-x-3 cursor-pointer p-3 rounded-xl transition-all
                ${isChecked ? 'neu-pressed' : 'hover:bg-white/30'}
              `}>
                 <div className={`
                  w-5 h-5 flex items-center justify-center rounded transition-all flex-shrink-0
                  ${isChecked 
                    ? 'bg-[#d97904] text-white shadow-inner' 
                    : 'neu-flat-sm'
                  }
                `}>
                  {isChecked && <Icons.Check size={12} strokeWidth={3} />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={isChecked}
                  onChange={() => toggleChannel(channel)}
                />
                <span className={`text-sm font-medium ${isChecked ? 'text-[#0b1380]' : 'text-gray-600'}`}>{channel}</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Best Return & Monitoring */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Qual canal traz mais retorno?</label>
          <div className="relative">
             <select
               value={data.bestChannel}
               onChange={(e) => updateData({ bestChannel: e.target.value })}
               className="w-full px-5 py-4 neu-input appearance-none"
             >
               <option value="" disabled>Selecione um canal...</option>
               {COMMUNICATION_CHANNELS.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
             <Icons.ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Os canais são monitorados?</label>
           <div className="flex items-center justify-between p-4 neu-flat-sm">
             <span className="text-gray-600 text-sm font-semibold">Monitoramento/Atualização</span>
             <button
              onClick={() => updateData({ channelsMonitored: !data.channelsMonitored })}
              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.channelsMonitored ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
            >
              <div className={`
                w-6 h-6 rounded-full shadow-md transform duration-300
                ${data.channelsMonitored ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
              `} />
            </button>
           </div>
        </div>
      </div>

      {/* Preferred Contact & History */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Canais de contato preferidos</label>
        <input
          type="text"
          value={data.preferredContactChannels}
          onChange={(e) => updateData({ preferredContactChannels: e.target.value })}
          className="w-full px-5 py-4 neu-input"
          placeholder="Ex: WhatsApp e E-mail"
        />
      </div>

      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Histórico de Marketing (Pontos Fortes/Fracos)</label>
        <textarea
          value={data.marketingHistory}
          onChange={(e) => updateData({ marketingHistory: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Quais ações funcionaram? Quais não?"
        />
      </div>

       {/* Toggles Group */}
      <div className="neu-flat p-8 space-y-6">
        <h4 className="font-bold text-[#0b1380] mb-4 flex items-center gap-2">
          <Icons.Settings size={22} className="text-[#d97904]" /> Estrutura & Planejamento
        </h4>

        {/* Marketing Plan */}
        <div className="flex items-center justify-between">
          <span className="text-gray-600 font-semibold">Já existiu um Plano de Marketing?</span>
          <button
            onClick={() => updateData({ hadMarketingPlan: !data.hadMarketingPlan })}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.hadMarketingPlan ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
          >
            <div className={`
              w-6 h-6 rounded-full shadow-md transform duration-300
              ${data.hadMarketingPlan ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
            `} />
          </button>
        </div>

        {/* Digital Team */}
        <div className="flex items-center justify-between border-t border-gray-200/50 pt-4">
          <span className="text-gray-600 font-semibold">Possui equipe/colaborador de Marketing?</span>
          <button
            onClick={() => updateData({ hasDigitalTeam: !data.hasDigitalTeam })}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.hasDigitalTeam ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
          >
            <div className={`
              w-6 h-6 rounded-full shadow-md transform duration-300
              ${data.hasDigitalTeam ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
            `} />
          </button>
        </div>
      </div>

       {/* Agency History */}
       <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Experiência com Agências de Publicidade</label>
        <textarea
          value={data.agencyHistory}
          onChange={(e) => updateData({ agencyHistory: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Já trabalhou com alguma? Como foi a experiência?"
        />
      </div>

    </div>
  );
};

// --- Step 5: Concorrentes ---
export const StepCompetitors: React.FC<StepProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Main Competitors */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide flex items-center gap-2">
           <Icons.Users size={18} className="text-[#d97904]" /> Quem são seus principais concorrentes?
        </label>
        <textarea
          value={data.mainCompetitors}
          onChange={(e) => updateData({ mainCompetitors: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Liste os nomes das empresas..."
        />
      </div>

      {/* Strongest Competitor */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Qual concorrente é o mais forte?</label>
          <input
            type="text"
            value={data.strongestCompetitor}
            onChange={(e) => updateData({ strongestCompetitor: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="Nome da empresa"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide">Por que ele é o mais forte?</label>
          <input
            type="text"
            value={data.strongestCompetitorWhy}
            onChange={(e) => updateData({ strongestCompetitorWhy: e.target.value })}
            className="w-full px-5 py-4 neu-input"
            placeholder="Preço? Qualidade? Marca?"
          />
        </div>
      </div>

      {/* Reference */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide flex items-center gap-2">
           <Icons.Star size={18} className="text-[#d97904]" /> Referência de Comunicação (Benchmark)
        </label>
        <p className="text-xs text-gray-500 mb-2">Existe alguma marca (mesmo de outro setor) que você considere ter uma comunicação excelente?</p>
        <textarea
          value={data.goodCommunicationReference}
          onChange={(e) => updateData({ goodCommunicationReference: e.target.value })}
          rows={2}
          className="w-full px-5 py-4 neu-input"
          placeholder="Ex: Nubank, pela linguagem simples..."
        />
      </div>

      {/* Weaknesses */}
      <div>
         <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide flex items-center gap-2">
           <Icons.AlertTriangle size={18} className="text-red-500" /> Onde você perde para a concorrência?
        </label>
        <textarea
          value={data.productWeakness}
          onChange={(e) => updateData({ productWeakness: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Preço alto? Prazo de entrega? Atendimento?"
        />
      </div>

      {/* Market Perception */}
      <div className="neu-flat p-8">
        <h4 className="font-bold text-[#0b1380] mb-4 flex items-center gap-2">
          <Icons.TrendingUp size={22} className="text-[#d97904]" /> Visão de Mercado
        </h4>
        <p className="text-sm text-gray-500 mb-4">Como você enxerga o cenário atual do seu nicho?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARKET_PERCEPTIONS.map((option) => {
             const isSelected = data.marketPerception === option;
             return (
               <label key={option} className={`
                 cursor-pointer p-4 rounded-xl transition-all flex items-center gap-3 border
                 ${isSelected 
                   ? 'neu-pressed border-[#d97904] bg-white/50' 
                   : 'neu-flat-sm border-transparent hover:bg-white/30'
                 }
               `}>
                 <div className={`
                   w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                   ${isSelected ? 'border-[#d97904]' : 'border-gray-400'}
                 `}>
                   {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#d97904]" />}
                 </div>
                 <input 
                   type="radio" 
                   name="marketPerception"
                   value={option}
                   checked={isSelected}
                   onChange={() => updateData({ marketPerception: option })}
                   className="hidden" 
                 />
                 <span className={`text-sm font-bold ${isSelected ? 'text-[#0b1380]' : 'text-gray-600'}`}>
                   {option}
                 </span>
               </label>
             )
          })}
        </div>
      </div>
    </div>
  );
};

// --- Step 6: Vendas (NEW) ---
export const StepSales: React.FC<StepProps> = ({ data, updateData }) => {
  const toggleSalesChannel = (channel: string) => {
    const current = data.salesChannels || [];
    if (current.includes(channel)) {
      updateData({ salesChannels: current.filter(c => c !== channel) });
    } else {
      updateData({ salesChannels: [...current, channel] });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
       {/* Processo de Vendas */}
       <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide flex items-center gap-2">
           <Icons.Briefcase size={18} className="text-[#d97904]" /> Como é o seu processo de vendas?
        </label>
        <textarea
          value={data.salesProcess}
          onChange={(e) => updateData({ salesProcess: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="É estruturado? Descreva as etapas principais..."
        />
      </div>

      {/* CRM & Funnel */}
      <div className="neu-flat p-8 space-y-6">
        <h4 className="font-bold text-[#0b1380] mb-4 flex items-center gap-2">
          <Icons.Settings size={22} className="text-[#d97904]" /> Ferramentas e Gestão
        </h4>
        
        {/* CRM Toggle */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 font-semibold">Utiliza software CRM?</span>
            <button
              onClick={() => updateData({ hasCRM: !data.hasCRM })}
              className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.hasCRM ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
            >
              <div className={`
                w-6 h-6 rounded-full shadow-md transform duration-300
                ${data.hasCRM ? 'translate-x-6 bg-[#d97904]' : 'bg-gray-400'}
              `} />
            </button>
          </div>
          {data.hasCRM && (
            <input
              type="text"
              value={data.crmTool}
              onChange={(e) => updateData({ crmTool: e.target.value })}
              placeholder="Qual CRM você utiliza?"
              className="mt-3 w-full px-4 py-2 text-sm neu-input bg-transparent"
            />
          )}
        </div>

        {/* Funnel Toggle */}
        <div className="flex flex-col space-y-3 border-t border-gray-200/50 pt-4">
          <div className="flex items-center justify-between">
             <span className="text-gray-600 font-semibold">Existe um funil de vendas desenhado?</span>
             <button
               onClick={() => updateData({ hasSalesFunnel: !data.hasSalesFunnel })}
               className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.hasSalesFunnel ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
             >
               <div className={`
                 w-6 h-6 rounded-full shadow-md transform duration-300
                 ${data.hasSalesFunnel ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
               `} />
             </button>
          </div>
          {data.hasSalesFunnel && (
            <input
              type="text"
              value={data.salesConversionRate}
              onChange={(e) => updateData({ salesConversionRate: e.target.value })}
              placeholder="Qual sua porcentagem média de conversão?"
              className="mt-3 w-full px-4 py-2 text-sm neu-input bg-transparent"
            />
          )}
        </div>
      </div>

      {/* Team & Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Sales Team */}
        <div className="neu-flat p-6">
           <h5 className="font-bold text-[#0b1380] mb-4">Equipe de Vendas</h5>
           <div className="flex items-center justify-between mb-4">
             <span className="text-gray-600 font-semibold text-sm">Pessoas dedicadas?</span>
             <button
               onClick={() => updateData({ hasSalesTeam: !data.hasSalesTeam })}
               className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.hasSalesTeam ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
             >
               <div className={`
                 w-6 h-6 rounded-full shadow-md transform duration-300
                 ${data.hasSalesTeam ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
               `} />
             </button>
           </div>
           {data.hasSalesTeam && (
            <input
              type="text"
              value={data.salesTeamSize}
              onChange={(e) => updateData({ salesTeamSize: e.target.value })}
              placeholder="Quantas pessoas?"
              className="w-full px-4 py-2 text-sm neu-input mt-3"
            />
          )}
        </div>

        {/* CAC */}
        <div className="neu-flat p-6">
           <h5 className="font-bold text-[#0b1380] mb-4">Métricas (CAC)</h5>
           <div className="flex items-center justify-between mb-4">
             <span className="text-gray-600 font-semibold text-sm">Acompanha o CAC?</span>
             <button
               onClick={() => updateData({ tracksCAC: !data.tracksCAC })}
               className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 flex items-center ${data.tracksCAC ? 'neu-pressed bg-gray-100' : 'neu-flat-sm'}`}
             >
               <div className={`
                 w-6 h-6 rounded-full shadow-md transform duration-300
                 ${data.tracksCAC ? 'translate-x-6 bg-[#0b1380]' : 'bg-gray-400'}
               `} />
             </button>
           </div>
           {data.tracksCAC && (
            <div className="relative mt-3">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs">R$</span>
              <input
                type="text"
                value={data.cacValue}
                onChange={(e) => updateData({ cacValue: e.target.value })}
                placeholder="Qual o custo médio?"
                className="w-full pl-10 pr-4 py-2 text-sm neu-input"
              />
            </div>
          )}
        </div>
      </div>

      {/* Sales Channels */}
      <div className="neu-flat p-8">
        <h4 className="font-bold text-[#0b1380] mb-6 flex items-center gap-2">
          <Icons.Megaphone size={22} className="text-[#d97904]" /> Canais de Venda Utilizados
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {SALES_CHANNELS.map((channel) => {
            const isChecked = data.salesChannels?.includes(channel);
            return (
              <label key={channel} className={`
                flex items-center space-x-3 cursor-pointer p-3 rounded-xl transition-all
                ${isChecked ? 'neu-pressed' : 'hover:bg-white/30'}
              `}>
                 <div className={`
                  w-5 h-5 flex items-center justify-center rounded transition-all flex-shrink-0
                  ${isChecked 
                    ? 'bg-[#d97904] text-white shadow-inner' 
                    : 'neu-flat-sm'
                  }
                `}>
                  {isChecked && <Icons.Check size={12} strokeWidth={3} />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={isChecked}
                  onChange={() => toggleSalesChannel(channel)}
                />
                <span className={`text-sm font-medium ${isChecked ? 'text-[#0b1380]' : 'text-gray-600'}`}>{channel}</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Predictability */}
      <div>
        <label className="block text-sm font-bold text-[#0b1380] mb-2 tracking-wide flex items-center gap-2">
           <Icons.LineChart size={18} className="text-[#d97904]" /> Previsibilidade e Projeção
        </label>
        <p className="text-xs text-gray-500 mb-2">Existe uma previsibilidade de novos clientes? Qual a projeção para os próximos meses?</p>
        <textarea
          value={data.newClientsPredictability}
          onChange={(e) => updateData({ newClientsPredictability: e.target.value })}
          rows={3}
          className="w-full px-5 py-4 neu-input"
          placeholder="Descreva sua visão de futuro..."
        />
      </div>

    </div>
  );
};

// --- Step 7: Estratégia ---
export const StepStrategy: React.FC<StepProps> = ({ data, updateData }) => {
  
  const toggleObjective = (obj: Objective) => {
    const current = data.objectives;
    if (current.includes(obj)) {
      updateData({ objectives: current.filter(o => o !== obj) });
    } else {
      updateData({ objectives: [...current, obj] });
    }
  };

  const toggleMonth = (month: string) => {
    const current = data.seasonality;
    if (current.includes(month)) {
      updateData({ seasonality: current.filter(m => m !== month) });
    } else {
      updateData({ seasonality: [...current, month] });
    }
  };

  const toggleDay = (day: string, field: 'strongestDays' | 'weakestDays') => {
    const current = data[field] || [];
    if (current.includes(day)) {
      updateData({ [field]: current.filter(d => d !== day) });
    } else {
      updateData({ [field]: [...current, day] });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Objectives */}
      <div className="neu-flat p-8">
        <h4 className="font-bold text-[#0b1380] mb-6 flex items-center gap-2">
          <Icons.Target size={22} className="text-[#d97904]" /> Objetivos Principais
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OBJECTIVES.map((obj) => {
            const isChecked = data.objectives.includes(obj);
            return (
              <label key={obj} className={`
                flex items-center space-x-4 cursor-pointer p-3 rounded-xl transition-all
                ${isChecked ? 'neu-pressed' : 'hover:bg-white/30'}
              `}>
                <div className={`
                  w-6 h-6 flex items-center justify-center rounded transition-all
                  ${isChecked 
                    ? 'bg-[#d97904] text-white shadow-inner' 
                    : 'neu-flat-sm'
                  }
                `}>
                  {isChecked && <Icons.Check size={14} strokeWidth={3} />}
                </div>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={isChecked}
                  onChange={() => toggleObjective(obj)}
                />
                <span className={`text-sm font-medium ${isChecked ? 'text-[#0b1380]' : 'text-gray-600'}`}>{obj}</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Seasonality - Months */}
      <div className="neu-flat p-8">
        <h4 className="font-bold text-[#0b1380] mb-6 flex items-center gap-2">
          <Icons.Calendar size={22} className="text-[#d97904]" /> Sazonalidade Anual
        </h4>
        <p className="text-xs text-gray-500 mb-4 font-semibold uppercase tracking-wide">Quais são os meses de maior receita?</p>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mb-8">
          {MONTHS.map((month) => (
            <button
              key={month}
              onClick={() => toggleMonth(month)}
              className={`
                py-3 rounded-xl text-xs font-bold transition-all
                ${data.seasonality.includes(month)
                  ? 'neu-pressed text-[#0b1380] border border-[#0b1380]/10'
                  : 'neu-flat-sm text-gray-500 hover:text-[#0b1380]'
                }
              `}
            >
              {month}
            </button>
          ))}
        </div>

        {/* Detailed Seasonality Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-gray-200/50">
           
           {/* Strongest Period */}
           <div className="space-y-4">
              <h5 className="font-bold text-[#0b1380] text-sm flex items-center gap-2">
                <Icons.TrendingUp size={16} className="text-green-600" /> Períodos Fortes
              </h5>
              
              <div>
                <label className="text-xs text-gray-500 font-semibold block mb-2">Semana do Mês (Mais forte)</label>
                <div className="flex flex-col gap-2">
                  {WEEKS_OF_MONTH.map(week => (
                     <button
                       key={week}
                       onClick={() => updateData({ strongestWeek: week })}
                       className={`
                         text-left px-4 py-2 rounded-lg text-xs font-semibold transition-all
                         ${data.strongestWeek === week 
                           ? 'neu-pressed text-green-700 bg-green-50' 
                           : 'neu-flat-sm text-gray-500 hover:text-green-700'
                         }
                       `}
                     >
                       {week}
                     </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-semibold block mb-2">Dias da Semana (Mais fortes)</label>
                <div className="flex flex-wrap gap-2">
                   {DAYS_OF_WEEK.map(day => (
                     <button
                       key={`strong-${day}`}
                       onClick={() => toggleDay(day, 'strongestDays')}
                       className={`
                         w-10 h-10 rounded-lg text-[10px] font-bold transition-all
                         ${data.strongestDays.includes(day)
                           ? 'neu-pressed text-green-700 bg-green-50'
                           : 'neu-flat-sm text-gray-400 hover:text-green-700'
                         }
                       `}
                     >
                       {day}
                     </button>
                   ))}
                </div>
              </div>
           </div>

           {/* Weakest Period */}
           <div className="space-y-4">
              <h5 className="font-bold text-[#0b1380] text-sm flex items-center gap-2">
                <Icons.TrendingDown size={16} className="text-red-500" /> Períodos Fracos
              </h5>
              
              <div>
                <label className="text-xs text-gray-500 font-semibold block mb-2">Semana do Mês (Mais fraca)</label>
                <div className="flex flex-col gap-2">
                  {WEEKS_OF_MONTH.map(week => (
                     <button
                       key={week}
                       onClick={() => updateData({ weakestWeek: week })}
                       className={`
                         text-left px-4 py-2 rounded-lg text-xs font-semibold transition-all
                         ${data.weakestWeek === week 
                           ? 'neu-pressed text-red-600 bg-red-50' 
                           : 'neu-flat-sm text-gray-500 hover:text-red-600'
                         }
                       `}
                     >
                       {week}
                     </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-500 font-semibold block mb-2">Dias da Semana (Mais fracos)</label>
                <div className="flex flex-wrap gap-2">
                   {DAYS_OF_WEEK.map(day => (
                     <button
                       key={`weak-${day}`}
                       onClick={() => toggleDay(day, 'weakestDays')}
                       className={`
                         w-10 h-10 rounded-lg text-[10px] font-bold transition-all
                         ${data.weakestDays.includes(day)
                           ? 'neu-pressed text-red-600 bg-red-50'
                           : 'neu-flat-sm text-gray-400 hover:text-red-600'
                         }
                       `}
                     >
                       {day}
                     </button>
                   ))}
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};