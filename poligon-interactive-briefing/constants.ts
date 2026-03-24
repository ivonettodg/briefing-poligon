import { ArchetypeDetails, Objective, MarketPerception } from './types';

export const ARCHETYPES: ArchetypeDetails[] = [
  { id: 'O Inocente', description: 'Otimismo, Segurança, Simplicidade', icon: 'Sun' },
  { id: 'O Cara Comum', description: 'Conexão, Pertencimento, Realismo', icon: 'Users' },
  { id: 'O Herói', description: 'Maestria, Coragem, Conquista', icon: 'Award' },
  { id: 'O Cuidador', description: 'Serviço, Apoio, Cuidado', icon: 'Heart' },
  { id: 'O Explorador', description: 'Liberdade, Descoberta, Autonomia', icon: 'Compass' },
  { id: 'O Criador', description: 'Inovação, Visão, Arte', icon: 'PenTool' },
  { id: 'O Governante', description: 'Controle, Liderança, Prosperidade', icon: 'Crown' },
  { id: 'O Mago', description: 'Transformação, Poder, Visão', icon: 'Zap' },
  { id: 'O Amante', description: 'Intimidade, Paixão, Sensualidade', icon: 'Flame' },
  { id: 'O Bobo da Corte', description: 'Alegria, Humor, Diversão', icon: 'Smile' },
  { id: 'O Sábio', description: 'Conhecimento, Verdade, Sabedoria', icon: 'BookOpen' },
  { id: 'O Fora da Lei', description: 'Libertação, Ruptura, Liberdade', icon: 'Skull' },
];

export const MONTHS = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
];

export const WEEKS_OF_MONTH = [
  'Primeira semana', 'Segunda semana', 'Terceira semana', 'Última semana'
];

export const DAYS_OF_WEEK = [
  'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'
];

export const OBJECTIVES: Objective[] = [
  'Reconhecimento de Marca', 'Geração de Leads', 'Retenção', 
  'Lançamento', 'Expansão', 'Reposicionamento'
];

export const COMMUNICATION_CHANNELS = [
  'E-mail', 'Site', 'Facebook', 'Instagram', 
  'Telefone', 'Twitter', 'Chat online', 
  'Linkedin', 'Blog', 'Outros'
];

export const SALES_CHANNELS = [
  'Boca a boca', 'Telefone', 'E-mail', 'Redes Sociais', 'Outro'
];

export const MARKET_PERCEPTIONS: MarketPerception[] = [
  'Saturado', 'Tranquilo/tem espaço', 'Promissor'
];

export const COLORS = {
  blue: '#0b1380',
  orange: '#d97904',
};