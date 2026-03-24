import React, { useEffect, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { FormData, INITIAL_DATA } from '../types';
import { PoligonLogo } from './PoligonLogo';
import { Download, ArrowLeft, LogOut, Loader2, RefreshCw, FileText, Calendar, User, Search, Phone } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { MONTHS } from '../constants';
import { jsPDF } from 'jspdf';

const COLORS_PIE = ['#0b1380', '#d97904', '#4b5563', '#9ca3af', '#e5e7eb', '#1d4ed8', '#b45309', '#0f766e'];

interface AdminProps {
  onBack: () => void;
  lastBriefing: FormData | null;
}

export const AdminDashboard: React.FC<AdminProps> = ({ onBack }) => {
  const [briefings, setBriefings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [seasonData, setSeasonData] = useState<any[]>([]);
  const [archetypeData, setArchetypeData] = useState<any[]>([]);
  const [topArchetype, setTopArchetype] = useState<string>('-');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "briefings"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBriefings(docs);
      processStats(docs);
    } catch (error) {
      console.error("Error fetching documents: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const processStats = (data: any[]) => {
    // 1. Process Seasonality
    const seasonCounts: Record<string, number> = {};
    MONTHS.forEach(m => seasonCounts[m] = 0);

    data.forEach(item => {
      if (Array.isArray(item.seasonality)) {
        item.seasonality.forEach((month: string) => {
          if (seasonCounts[month] !== undefined) seasonCounts[month]++;
        });
      }
    });

    const formattedSeasonData = MONTHS.map(m => ({
      name: m,
      value: seasonCounts[m]
    }));
    setSeasonData(formattedSeasonData);

    // 2. Process Archetypes
    const archetypeCounts: Record<string, number> = {};
    data.forEach(item => {
      if (Array.isArray(item.selectedArchetypes)) {
        item.selectedArchetypes.forEach((arch: string) => {
          archetypeCounts[arch] = (archetypeCounts[arch] || 0) + 1;
        });
      }
    });

    const formattedArchetypeData = Object.entries(archetypeCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    setArchetypeData(formattedArchetypeData);
    if (formattedArchetypeData.length > 0) {
      setTopArchetype(formattedArchetypeData[0].name);
    }
  };

  const sanitizeFilename = (str: string) => {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Remove accents
      .replace(/[^a-zA-Z0-9 ]/g, "")   // Keep only alphanumeric and spaces
      .trim()
      .replace(/\s+/g, "_")            // Replace spaces with underscores
      .toLowerCase();
  };

  const generatePDF = (data: any) => {
    const doc = new jsPDF();
    const lineHeight = 7;
    let y = 20;

    // Header
    doc.setTextColor(11, 19, 128); // Blue
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text("Poligon Comunicação", 20, y);
    
    y += 8;
    doc.setTextColor(217, 121, 4); // Orange
    doc.setFontSize(14);
    doc.text("Relatório de Briefing Interativo", 20, y);
    
    y += 15;
    
    // Function to add sections
    const addSection = (title: string, content: string | string[]) => {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }

        doc.setTextColor(11, 19, 128);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(title.toUpperCase(), 20, y);
        y += 6;

        doc.setTextColor(60, 60, 60);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');

        if (Array.isArray(content)) {
            content.forEach(line => {
                 const splitTitle = doc.splitTextToSize(`• ${line}`, 170);
                 doc.text(splitTitle, 20, y);
                 y += (lineHeight * splitTitle.length);
            });
        } else {
             const splitText = doc.splitTextToSize(content || "-", 170);
             doc.text(splitText, 20, y);
             y += (lineHeight * splitText.length);
        }
        y += 4; // Spacing after section
    };

    // Identidade
    addSection("Identidade & Contato", [
        `Empresa: ${data.companyName}`,
        `Responsável: ${data.contactName}`,
        `Email: ${data.email}`,
        `Telefone: ${data.phone}`,
        `Slogan: ${data.slogan}`,
        `USP: ${data.usp}`,
        `Portfólio: ${data.portfolio}`
    ]);

    // Arquétipos
    addSection("Arquétipos Selecionados", data.selectedArchetypes);

    // Estilo Visual
    addSection("Preferências Visuais", [
        `Estilos Desejados: ${(data.logoStyles || []).join(', ') || 'Nenhum selecionado'}`,
        `Tipografia: ${data.typography}`,
        `Cores Desejadas: ${data.desiredColors || '-'}`,
        `Cores a Evitar: ${data.avoidColors || '-'}`,
        `Referências de Logo: ${data.referenceLogos || '-'}`
    ]);

    // Comunicação
    addSection("Comunicação & Marketing", [
      `Canais Existentes: ${(data.existingChannels || []).join(', ') || 'Nenhum'}`,
      `Melhor Retorno: ${data.bestChannel || 'Não informado'}`,
      `Monitoramento: ${data.channelsMonitored ? 'Sim' : 'Não'}`,
      `Contato Preferido: ${data.preferredContactChannels || '-'}`,
      `Já teve Plano de Mkt: ${data.hadMarketingPlan ? 'Sim' : 'Não'}`,
      `Equipe Digital: ${data.hasDigitalTeam ? 'Sim' : 'Não'}`,
      `Histórico de Mkt: ${data.marketingHistory || '-'}`,
      `Exp. com Agências: ${data.agencyHistory || '-'}`
    ]);

    // Concorrência
    addSection("Concorrência & Mercado", [
        `Principais Concorrentes: ${data.mainCompetitors || '-'}`,
        `Concorrente Mais Forte: ${data.strongestCompetitor || '-'}`,
        `Por que é forte: ${data.strongestCompetitorWhy || '-'}`,
        `Referência Boa: ${data.goodCommunicationReference || '-'}`,
        `Onde Perde (Fraquezas): ${data.productWeakness || '-'}`,
        `Visão de Mercado: ${data.marketPerception || '-'}`
    ]);

    // Vendas (NEW)
    addSection("Processo de Vendas", [
        `Descrição do Processo: ${data.salesProcess || '-'}`,
        `Usa CRM: ${data.hasCRM ? 'Sim' : 'Não'} ${data.crmTool ? `(${data.crmTool})` : ''}`,
        `Funil de Vendas: ${data.hasSalesFunnel ? 'Sim' : 'Não'} ${data.salesConversionRate ? `(Conv: ${data.salesConversionRate})` : ''}`,
        `Equipe Dedicada: ${data.hasSalesTeam ? 'Sim' : 'Não'} ${data.salesTeamSize ? `(${data.salesTeamSize} pessoas)` : ''}`,
        `Canais de Venda: ${(data.salesChannels || []).join(', ') || '-'}`,
        `Acompanha CAC: ${data.tracksCAC ? 'Sim' : 'Não'} ${data.cacValue ? `(${data.cacValue})` : ''}`,
        `Previsibilidade: ${data.newClientsPredictability || '-'}`
    ]);

    // Estratégia
    addSection("Estratégia de Negócio", [
        `Objetivos: ${data.objectives.join(', ')}`,
        `Meses de Alta: ${data.seasonality.join(', ')}`,
        `Semana Forte: ${data.strongestWeek || '-'}`,
        `Dias Fortes: ${(data.strongestDays || []).join(', ')}`,
        `Semana Fraca: ${data.weakestWeek || '-'}`,
        `Dias Fracos: ${(data.weakestDays || []).join(', ')}`,
    ]);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 20, 290);

    // Save
    const safeCompany = sanitizeFilename(data.companyName || "Empresa");
    const safeContact = sanitizeFilename(data.contactName || "Responsavel");
    
    doc.save(`briefing_${safeCompany}_${safeContact}.pdf`);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      onBack();
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  // Filter Logic
  const filteredBriefings = briefings.filter(b => 
    (b.companyName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (b.contactName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (b.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E0E5EC] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#0b1380]" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E0E5EC] text-gray-700 font-sans pb-12">
      {/* Admin Header */}
      <div className="neu-flat rounded-none mb-8 px-6 py-4 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-4">
           <PoligonLogo className="h-6 w-auto" />
           <span className="text-xs font-bold text-gray-400 uppercase tracking-widest border-l border-gray-300 pl-4">Admin Dashboard</span>
        </div>
        <div className="flex gap-4">
          <button onClick={fetchData} className="neu-btn px-3 py-2 text-sm flex items-center gap-2 hover:text-[#0b1380]">
            <RefreshCw size={14} /> Atualizar
          </button>
          <button onClick={handleLogout} className="neu-btn px-4 py-2 text-sm flex items-center gap-2 hover:text-red-600">
            <LogOut size={14} /> Sair
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 space-y-8 max-w-6xl">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="neu-flat p-6 flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold text-gray-500 uppercase">Briefings Recebidos</p>
                    <h3 className="text-3xl font-bold text-[#0b1380] mt-2">{briefings.length}</h3>
                </div>
                <div className="w-12 h-12 neu-pressed rounded-full flex items-center justify-center text-[#0b1380]">
                    <Download size={20} />
                </div>
            </div>
            <div className="neu-flat p-6">
                <p className="text-xs font-bold text-gray-500 uppercase">Arquétipo Dominante</p>
                <h3 className="text-3xl font-bold text-[#d97904] mt-2 truncate pr-2" title={topArchetype}>{topArchetype}</h3>
            </div>
             <div className="neu-flat p-6">
                <p className="text-xs font-bold text-gray-500 uppercase">Status do Banco</p>
                <h3 className="text-3xl font-bold text-green-600 mt-2 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div> Online
                </h3>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Chart 1: Sazonalidade Global */}
          <div className="neu-flat p-8">
            <h3 className="text-lg font-bold text-[#0b1380] mb-6">Sazonalidade (Meses Selecionados)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={seasonData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#718096'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#718096'}} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#E0E5EC', borderRadius: '12px', border: 'none', boxShadow: '9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff', color: '#0b1380' }}
                    cursor={{ fill: 'rgba(11, 19, 128, 0.05)' }}
                  />
                  <Bar dataKey="value" fill="#0b1380" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Arquétipos */}
          <div className="neu-flat p-8">
            <h3 className="text-lg font-bold text-[#0b1380] mb-6">Distribuição de Arquétipos</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={archetypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {archetypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS_PIE[index % COLORS_PIE.length]} style={{filter: 'drop-shadow(3px 3px 6px rgba(163,177,198,0.3))'}} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#E0E5EC', borderRadius: '12px', border: 'none', boxShadow: '5px 5px 10px #a3b1c6' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle"/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* List of Recent Briefings */}
        <div className="neu-flat p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h3 className="text-lg font-bold text-[#0b1380] flex items-center gap-2">
                  <FileText size={20} /> Briefings Recebidos
                </h3>
                <div className="relative w-full md:w-72">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="Buscar por empresa, nome ou email..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-sm neu-input focus:ring-0"
                    />
                </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-xs text-gray-400 uppercase border-b border-gray-300">
                    <th className="py-3 pl-2 font-semibold">Empresa</th>
                    <th className="py-3 font-semibold">Dados de Contato</th>
                    <th className="py-3 font-semibold hidden md:table-cell">Data</th>
                    <th className="py-3 pr-2 text-right font-semibold">Ações</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {filteredBriefings.map((briefing) => (
                    <tr key={briefing.id} className="border-b border-gray-200/50 hover:bg-white/30 transition-colors">
                      <td className="py-4 pl-2 font-bold text-[#0b1380] align-top">{briefing.companyName || "N/A"}</td>
                      <td className="py-4 align-top">
                        <div className="flex flex-col gap-1">
                          <span className="flex items-center gap-1 font-semibold text-gray-700">
                            <User size={12} className="text-[#d97904]"/> {briefing.contactName}
                          </span>
                          <span className="text-xs text-gray-500 ml-4">{briefing.email}</span>
                          <span className="text-xs text-gray-500 ml-4 flex items-center gap-1">
                             <Phone size={10} className="text-gray-400"/> {briefing.phone || '-'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 hidden md:table-cell text-gray-500 align-top">
                        <div className="flex items-center gap-1">
                          <Calendar size={12}/>
                          {briefing.createdAt ? new Date(briefing.createdAt).toLocaleDateString('pt-BR') : "-"}
                        </div>
                      </td>
                      <td className="py-4 pr-2 text-right align-top">
                        <button 
                          onClick={() => generatePDF(briefing)}
                          className="neu-btn-sm neu-flat-sm p-2 hover:text-[#d97904] hover:bg-white transition-all inline-flex items-center gap-2 text-xs font-bold text-[#0b1380]"
                          title="Baixar PDF"
                        >
                          <Download size={16} /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredBriefings.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-gray-400 italic">
                        {briefings.length === 0 ? "Nenhum briefing encontrado no banco de dados." : "Nenhum resultado para a busca."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
        </div>
      </div>
    </div>
  );
};