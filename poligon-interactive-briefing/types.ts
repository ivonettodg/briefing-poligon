export type Archetype = 
  | 'O Inocente' | 'O Cara Comum' | 'O Herói' | 'O Cuidador' 
  | 'O Explorador' | 'O Criador' | 'O Governante' | 'O Mago' 
  | 'O Amante' | 'O Bobo da Corte' | 'O Sábio' | 'O Fora da Lei';

export interface ArchetypeDetails {
  id: Archetype;
  description: string;
  icon: string;
}

export type Objective = 
  | 'Reconhecimento de Marca' | 'Geração de Leads' | 'Retenção' 
  | 'Lançamento' | 'Expansão' | 'Reposicionamento';

export type TypographyStyle = 'Serifa' | 'Sem Serifa' | 'Manuscrita' | 'Decorativa';

export type MarketPerception = 'Saturado' | 'Tranquilo/tem espaço' | 'Promissor' | '';

export interface FormData {
  // Step 1: Identidade
  contactName: string;
  phone: string;
  email: string;
  companyName: string;
  slogan: string;
  usp: string; // Unique Selling Proposition
  portfolio: string;

  // Step 2: Arquétipos
  selectedArchetypes: Archetype[];

  // Step 3: Visual
  logoStyles: string[]; // Specific style keywords
  typography: TypographyStyle;
  desiredColors: string;
  avoidColors: string;
  referenceLogos: string;

  // Step 4: Comunicação
  existingChannels: string[];
  bestChannel: string;
  channelsMonitored: boolean;
  preferredContactChannels: string;
  marketingHistory: string; // Ações efetivas, pontos fortes/fracos
  hadMarketingPlan: boolean;
  agencyHistory: string; // Já trabalhou com agência? Como foi?
  hasDigitalTeam: boolean;

  // Step 5: Concorrentes / Referência
  mainCompetitors: string;
  strongestCompetitor: string;
  strongestCompetitorWhy: string;
  goodCommunicationReference: string;
  productWeakness: string; // Onde perde para concorrentes
  marketPerception: MarketPerception;

  // Step 6: Vendas (Expanded)
  salesProcess: string; // Como é o processo? Estruturado?
  hasCRM: boolean;
  crmTool: string;
  hasSalesFunnel: boolean;
  salesConversionRate: string;
  hasSalesTeam: boolean;
  salesTeamSize: string; // Quantas pessoas
  salesChannels: string[]; // Boca a boca, Telefone, etc.
  tracksCAC: boolean; // Custo de Aquisição de Clientes
  cacValue: string;
  newClientsPredictability: string; // Previsibilidade e projeção

  // Step 7: Estratégia
  objectives: Objective[];
  seasonality: string[]; // Months
  
  // Granular Seasonality
  strongestWeek: string;
  weakestWeek: string;
  strongestDays: string[];
  weakestDays: string[];
}

export const INITIAL_DATA: FormData = {
  contactName: '',
  phone: '',
  email: '',
  companyName: '',
  slogan: '',
  usp: '',
  portfolio: '',
  
  selectedArchetypes: [],
  
  logoStyles: [],
  typography: 'Sem Serifa',
  desiredColors: '',
  avoidColors: '',
  referenceLogos: '',

  // Communication Init
  existingChannels: [],
  bestChannel: '',
  channelsMonitored: false,
  preferredContactChannels: '',
  marketingHistory: '',
  hadMarketingPlan: false,
  agencyHistory: '',
  hasDigitalTeam: false,
  
  // Competitors Init
  mainCompetitors: '',
  strongestCompetitor: '',
  strongestCompetitorWhy: '',
  goodCommunicationReference: '',
  productWeakness: '',
  marketPerception: '',

  // Sales Init
  salesProcess: '',
  hasCRM: false,
  crmTool: '',
  hasSalesFunnel: false,
  salesConversionRate: '',
  hasSalesTeam: false,
  salesTeamSize: '',
  salesChannels: [],
  tracksCAC: false,
  cacValue: '',
  newClientsPredictability: '',

  objectives: [],
  seasonality: [],
  strongestWeek: '',
  weakestWeek: '',
  strongestDays: [],
  weakestDays: [],
};