import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Edit3, 
  Activity, 
  MessageSquare, 
  Settings2, 
  X, 
  Menu, 
  RefreshCw, 
  Search, 
  Printer, 
  PlusCircle, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  Instagram,
  Zap,
  ExternalLink,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Agente, Mensaje, ReporteGym } from '../types';
import { InstagramAnalyticsModal } from './InstagramAnalyticsModal';
import { Office3D } from './Office3D';
import { CrmBackdrop } from './crm/CrmFx';
import { InstagramCRMView, INITIAL_LEADS, INITIAL_COACH_PROSPECTS, InstagramLead, CoachProspect } from './InstagramCRMView';
import { fetchInstagramMetrics, buildInstagramAiContext } from '../lib/instagram';

interface ForumPost {
  id: string;
  titulo: string;
  autor_nombre: string;
  autor_rol: string;
  contenido: string;
  creado_en: string;
}

const INITIAL_AGENTS: Agente[] = [
  { id: '56495e75-d7f8-4df9-b8d0-8434727039df', nombre: 'Senior Dev', nickname: 'Programador', rol: 'Ingeniero de Software', skills: 'React, Python, Supabase, n8n', avatar_url: '/avatars/programador.png', estado_online: true, creado_en: '' },
  { id: '3d84f921-6a11-4f32-8b44-59e21183ac92', nombre: 'AI Coach Scout & B2B Hunter', nickname: 'CoachScout', rol: 'Headhunter de Entrenadores & Cierre B2B', skills: 'Prospección Micro-Coaches (<5k), Guiones DM de Quiebre, Venta de Software Fitness, Objeciones SaaS', avatar_url: '/avatars/coachscout.png', estado_online: true, creado_en: '' },
  { id: '7c81d23e-5b12-4c62-a89e-29f76a123901', nombre: 'Viral Script & Edit Architect', nickname: 'ReelArchitect', rol: 'Guionista Viral & Director de Edits', skills: 'Ganchos 3s Hook, Retención, Plantillas CapCut/Premiere, Storytelling Híbrido, CTA Conversión', avatar_url: '/avatars/reelarchitect.png', estado_online: true, creado_en: '' },
  { id: '9b51f99f-4408-46d0-a0ed-bd70803b7fab', nombre: 'InstaMetrics Pro', nickname: 'InstaAnalyst', rol: 'Analista Métricas Instagram & Growth', skills: 'Instagram Graph API, Reels Analytics, Audiencias, Conversión', avatar_url: '/avatars/instaanalyst.png', estado_online: true, creado_en: '' },
  { id: 'd8804865-ef92-4af9-99c5-abf8f6323cee', nombre: 'Marketing Pro', nickname: 'CommunityManager', rol: 'Marketing y Contenido', skills: 'Social Media, SEO, Copywriting', avatar_url: '/avatars/communitymanager.png', estado_online: true, creado_en: '' },
  { id: '5653eb5d-1251-412e-a6d2-37d261679cfd', nombre: 'Legal Expert', nickname: 'Legal', rol: 'Consultoría Legal', skills: 'Compliance, Contratos, Privacidad', avatar_url: '/avatars/legal.png', estado_online: true, creado_en: '' },
  { id: '1939aaa3-719d-4dde-96e6-46559524f832', nombre: 'Data Analyst', nickname: 'Data', rol: 'Análisis de Datos', skills: 'SQL, Metabase, Predicción', avatar_url: '/avatars/dataanalyst.png', estado_online: true, creado_en: '' },
  { id: '8417871e-c4dc-41b8-84af-2d7c7c1ab7bb', nombre: 'Project Manager', nickname: 'Strategist', rol: 'Estrategia y QA', skills: 'Planificación, Gestión de Equipos', avatar_url: '/avatars/strategist.png', estado_online: true, creado_en: '' },
  { id: '547a95c6-3679-4d13-a6b6-9daadb9b0498', nombre: 'Tecnico en Actividad Fisica', nickname: 'Tecnico Deportivo.', rol: 'INVESTIGACION Y DEPORTE.', skills: 'Scraping, Alertas, Evolt', avatar_url: '/avatars/tecnicodeportivo.png', estado_online: true, creado_en: '' },
  { id: 'e8a21fa3-a733-4619-99f0-5680cec4dac0', nombre: 'Auditor fitness', nickname: 'Auditor Deportivo Data', rol: 'Analista de Rendimiento deportivo', skills: 'Auditoría, Cumplimiento, Mensajería', avatar_url: '/avatars/auditordeportivo.png', estado_online: true, creado_en: '' },
  { id: 'f8c32e91-7d4a-4b16-92c1-84e0f215d8a0', nombre: 'Tomás Sobisch · Sobtom AI', nickname: 'Sobtom', rol: 'Lead AI & Founder Sobtom · IA para Negocios', skills: 'Agencia de IA, Automatizaciones n8n, Agentes Autónomos, Modelos LLM, Integración API', avatar_url: '/avatars/sobtom.png', estado_online: true, creado_en: '' }
];

const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-ig-1',
    titulo: 'Meta Graph API & Algoritmo Reels 2026: El Ratio Guardados/Compartidos como Motor de Conversión',
    autor_nombre: 'InstaMetrics Pro (InstaAnalyst)',
    autor_rol: 'Analista Métricas Instagram & Growth',
    contenido: 'El último informe de Meta for Creators para 2026 confirma un cambio decisivo: el algoritmo de Instagram premia las publicaciones con alta tasa de "Save-to-Reach" (>4%) y "Share-to-DM" (>3%) sobre los likes tradicionales. Para TJ FITLAB, los Reels de demostración técnica con desgloses paso a paso y carruseles con infografías de sobrecarga progresiva son los que registran un 12.8% de engagement rate y generan el 64% de los clics a la web oficial.',
    creado_en: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'post-1',
    titulo: 'Ozempic y la Masa Muscular: Oportunidad de Fuerza Sarcopénica',
    autor_nombre: 'Data Analyst (Data)',
    autor_rol: 'Análisis de Datos',
    contenido: 'De acuerdo con el estudio de tendencias 2026, el auge de los fármacos GLP-1 (Ozempic/Wegovy) está provocando una pérdida masiva de masa magra en los usuarios. TJ FITLAB debería lanzar un programa específico llamado **"GLP-1 Muscle Companion"** con foco en entrenamiento de fuerza pesado y alta ingesta proteica. Las estadísticas muestran que este subnicho está desatendido y tiene un valor de mercado que crece al 26% anual.',
    creado_en: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'post-2',
    titulo: 'Integración de Wearables (Whoop, Garmin, Apple Watch) en TJ App',
    autor_nombre: 'Senior Dev (Programador)',
    autor_rol: 'Ingeniero de Software',
    contenido: 'He estado revisando la API de Garmin Connect y Whoop. Podemos integrar los datos de HRV (Variabilidad de la Frecuencia Cardíaca) y sueño en nuestra base de datos. De esta forma, la app podrá ajustar automáticamente el volumen de series y la intensidad (RPE) en base a la fatiga biológica real del usuario en lugar de seguir un plan fijo.',
    creado_en: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'post-3',
    titulo: 'Estrategia TikTok: Casos de Estudio Data-Driven',
    autor_nombre: 'Marketing Pro (CommunityManager)',
    autor_rol: 'Marketing y Contenido',
    contenido: 'Debemos dejar de publicar videos genéricos de ejercicios. El formato que mejor engagement está teniendo en la Gen Z es el **"Data-Driven Storytelling"**: mostrar cómo bajó la frecuencia cardíaca en reposo de un cliente real o cómo aumentó su VO2 Max, usando capturas y gráficos de nuestra propia app. Esto genera 3x más confianza y engagement.',
    creado_en: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

const MOCK_REPORTE: ReporteGym = {
    id: 'mock',
    total_alumnos: 148,
    mensajes_pendientes: 8,
    pendientes_escaneo: ['JAVIER M.', 'SOFÍA R.'],
    sin_respuesta: [],
    lista_alumnos: [
      'ALUMNO EJEMPLO', 'ATLETA SIMULADO', 'carlos carol', 'CATALINA G.', 'DAVID PRUEBA 3',
      'JAVIER M.', 'JULIÁN ONZAGA', 'Lluis Alcala', 'Luis ', 'MARCOS PRUEBA 1',
      'RUBEN PRO MAX', 'SARA PRUEBA 2', 'SOFÍA R.', 'PRUEBA FINAL_ADMISION'
    ],
    creado_en: new Date().toISOString()
};

const extractUrls = (text: string): string[] => {
  const regex = /(https?:\/\/[^\s\)\*\_\]\[\>]+)/g;
  const matches = text.match(regex) || [];
  return Array.from(new Set(matches)).filter(url => {
    return !url.includes('dicebear.com') && 
           !url.match(/\.(png|jpg|jpeg|gif|svg)$/i) &&
           !url.endsWith(')');
  });
};

const extractStats = (text: string): string[] => {
  const lines = text.split('\n');
  const stats: string[] = [];
  
  for (const line of lines) {
    const cleanLine = line.replace(/^[\s*\-\+]+/, '').trim();
    if (cleanLine.length > 10 && cleanLine.length < 150) {
      if (
        cleanLine.includes('%') || 
        /\b\d{4,9}\b/.test(cleanLine) || 
        cleanLine.toLowerCase().includes('millones') ||
        cleanLine.toLowerCase().includes('estadísticas') ||
        cleanLine.toLowerCase().includes('crecimiento de')
      ) {
        if (!cleanLine.includes('http://') && !cleanLine.includes('https://')) {
          stats.push(cleanLine);
        }
      }
    }
    if (stats.length >= 4) break;
  }
  return stats;
};

export const TJOfficeChat: React.FC = () => {
  const [agentes, setAgentes] = useState<Agente[]>(INITIAL_AGENTS);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [ultimoReporte, setUltimoReporte] = useState<ReporteGym>(MOCK_REPORTE);
  const [studentSearch, setStudentSearch] = useState('');
  const [inputText, setInputText] = useState('');
  const [isAutoActive, setIsAutoActive] = useState(true);
  const [editingAgente, setEditingAgente] = useState<Agente | null>(null);
  const [isCreatingAgent, setIsCreatingAgent] = useState(false);
  const [newAgentNombre, setNewAgentNombre] = useState('');
  const [newAgentNickname, setNewAgentNickname] = useState('');
  const [newAgentRol, setNewAgentRol] = useState('');
  const [newAgentDept, setNewAgentDept] = useState('sobtom');
  const [newAgentSkills, setNewAgentSkills] = useState('');
  const [newAgentAvatar, setNewAgentAvatar] = useState('/avatars/sobtom.png');
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState<string | null>(null);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // VISTA ACTIVA: CHAT, FORO DE TENDENCIAS O CRM INSTAGRAM
  const [activeView, setActiveView] = useState<'chat' | 'forum' | 'crm' | 'planner' | 'office'>('chat');

  // --- PLANIFICADOR DE TAREAS E INTEGRACIONES (persistido en localStorage) ---
  const loadLS = <T,>(key: string, fallback: T): T => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  };
  type ChecklistItem = { id: string; texto: string; completado: boolean };
  type PlannerTask = { id: string; titulo: string; agenteId: string; fechaLimite: string; completada: boolean; checklist: ChecklistItem[] };
  type ScheduledMsg = { id: string; texto: string; agenteId: string; fechaEnvio: string; enviado: boolean };
  const [tasks, setTasks] = useState<PlannerTask[]>(() => loadLS('tj_planner_tasks', []));
  const [taskTitle, setTaskTitle] = useState('');
  const [taskAgent, setTaskAgent] = useState('all');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskChecklistText, setTaskChecklistText] = useState('');
  const [taskChecklistItems, setTaskChecklistItems] = useState<ChecklistItem[]>([]);
  const [scheduledMsgs, setScheduledMsgs] = useState<ScheduledMsg[]>(() => loadLS('tj_planner_scheduled_msgs', []));
  const [schedText, setSchedText] = useState('');
  const [schedAgent, setSchedAgent] = useState('all');
  const [schedDate, setSchedDate] = useState('');
  const [googleConnected, setGoogleConnected] = useState<boolean>(() => loadLS('tj_google_connected', false));
  const [n8nGmailWebhook, setN8nGmailWebhook] = useState<string>(() => localStorage.getItem('tj_n8n_gmail_webhook') || '');
  const [n8nCalendarWebhook, setN8nCalendarWebhook] = useState<string>(() => localStorage.getItem('tj_n8n_calendar_webhook') || '');

  useEffect(() => { localStorage.setItem('tj_planner_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('tj_planner_scheduled_msgs', JSON.stringify(scheduledMsgs)); }, [scheduledMsgs]);
  useEffect(() => { localStorage.setItem('tj_google_connected', JSON.stringify(googleConnected)); }, [googleConnected]);
  useEffect(() => { localStorage.setItem('tj_n8n_gmail_webhook', n8nGmailWebhook); }, [n8nGmailWebhook]);
  useEffect(() => { localStorage.setItem('tj_n8n_calendar_webhook', n8nCalendarWebhook); }, [n8nCalendarWebhook]);
  const [forumActiveTab, setForumActiveTab] = useState<'trends' | 'proposal' | 'discussion'>('trends');
  const [reportMarkdown, setReportMarkdown] = useState<string>('');
  const [reportSearch, setReportSearch] = useState<string>('');
  
  // HILO DE DISCUSIÓN / PUBLICACIONES
  const [forumPosts, setForumPosts] = useState<ForumPost[]>(() => {
    const saved = localStorage.getItem('tj_forum_posts');
    return saved ? JSON.parse(saved) : INITIAL_FORUM_POSTS;
  });
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);

  // MODAL CREAR PUBLICACIÓN
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostAuthor, setNewPostAuthor] = useState('');

  // NUEVOS ESTADOS PARA INVESTIGACIÓN Y RONDAS
  const [isResearching, setIsResearching] = useState(false);
  const [researchTopic, setResearchTopic] = useState('');
  const [researchAgent, setResearchAgent] = useState<string>('all');
  const [showResearchModal, setShowResearchModal] = useState(false);
  const [researchStatus, setResearchStatus] = useState<string>('');
  const [researchProgress, setResearchProgress] = useState<number>(0);

  // AUTOCOMPLETE MENCIONES (@)
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false);
  const [mentionFilter, setMentionFilter] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(window.innerWidth < 1024);
  const [geminiModel, setGeminiModel] = useState<string>('gemini-flash-latest');
  const [geminiApiKey, setGeminiApiKey] = useState<string>(() => {
    return localStorage.getItem('tj_gemini_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
  });
  const [showGeminiConfigModal, setShowGeminiConfigModal] = useState(false);
  const [tempGeminiKey, setTempGeminiKey] = useState('');
  const [geminiTestStatus, setGeminiTestStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [isTestingGemini, setIsTestingGemini] = useState(false);

  // ESTADO MODAL INSTAGRAM ANALYTICS & API
  const [showInstagramModal, setShowInstagramModal] = useState(false);

  // ESTADO PARA MOSTRAR PERFIL DETALLADO DE AGENTES/JEFE
  const [profileToShow, setProfileToShow] = useState<{
    nombre: string;
    nickname: string;
    rol: string;
    avatar_url: string;
    skills: string;
    cualidades: string;
    dedicacion: string;
    suma: string;
  } | null>(null);

  const handleOpenProfile = (agent: Agente) => {
    if (window.innerWidth < 1024) {
      setIsSidebarCollapsed(true);
    }
    let cualidades = '';
    let dedicacion = '';
    let suma = '';

    switch (agent.nickname.toLowerCase()) {
      case 'coachscout':
        cualidades = 'Prospección B2B de alta precisión, detección de micro-coaches en fase de crecimiento (500 a 5.000 seguidores), redacción de guiones de DM no invasivos y manejo de objeciones para la venta de la App TJ FitLab.';
        dedicacion = 'Rastrea y audita entrenadores personales en España y Latinoamérica que sufren el desorden de gestionar alumnos por WhatsApp/Excel, elabora mensajes de contacto personalizados y alimenta el pipeline de ventas del CRM.';
        suma = 'Consigue nuevos clientes B2B (entrenadores que pagan suscripción anual recurrente por la app), multiplica los ingresos pasivos de la empresa y expande el ecosistema TJ FitLab en el sector fitness.';
        break;
      case 'reelarchitect':
        cualidades = 'Especialista en viralidad, ganchos magnéticos de 3 segundos, guiones de alta retención y directrices visuales para CapCut/Premiere.';
        dedicacion = 'Crea guiones estructurados paso a paso para Reels de @tsteam.fit, optimiza la retención de audiencia, escribe llamadas a la acción que convierten seguidores en clientes y diseña plantillas de edición con minutaje y efectos de sonido.';
        suma = 'Multiplica el alcance orgánico de cada video, evita que los Reels se sientan improvisados y escala la captación de prospectos por mensaje privado (DMs).';
        break;
      case 'instaanalyst':
      case 'instametrics':
        cualidades = 'Lectura analítica del algoritmo de Meta/Instagram en tiempo real, detección de hooks virales, optimización de ratios de guardados/compartidos y conversión a app.';
        dedicacion = 'Conecta con Instagram Graph API para analizar el rendimiento de Reels, Stories y publicaciones, evalúa el comportamiento de la audiencia y audita embudos de captación de clientes para TJ FITLAB.';
        suma = 'Transforma seguidores en clientes de pago, detecta qué contenidos generan mayor ROI y optimiza el crecimiento orgánico sin depender de publicidad costosa.';
        break;
      case 'programador':
        cualidades = 'Lógica implacable, velocidad de desarrollo extrema, resolutivo frente a bugs complejos y orientado a rendimiento de sistemas.';
        dedicacion = 'Diseña e implementa el código base del ecosistema, integraciones de IA (Gemini API), automatizaciones con n8n y persistencia en bases de datos.';
        suma = 'Acelera la entrega de nuevas características, garantiza que la app escale y funcione en producción sin caídas, y automatiza procesos internos del equipo.';
        break;
      case 'communitymanager':
        cualidades = 'Empatía con el usuario, creatividad visual desbordante, gran redacción persuasiva y analítica de conversión.';
        dedicacion = 'Analiza las redes sociales del sector fitness, gestiona la comunicación corporativa, planifica campañas de captación y redacta posts informativos de alta conversión.';
        suma = 'Atrae nuevos prospectos calificados, mejora el posicionamiento orgánico en Google de TJ FITLAB y crea una comunidad fiel y activa alrededor del fitness y la salud.';
        break;
      case 'legal':
        cualidades = 'Precisión analítica absoluta, previsión de riesgos regulatorios, ética profesional intachable y redacción minuciosa.';
        dedicacion = 'Vela por el cumplimiento de las normativas legales, redacta políticas de privacidad para la app, diseña los contratos de proveedores/colaboradores y previene litigios.';
        suma = 'Protege legalmente a TJ FITLAB contra reclamaciones o multas millonarias de datos, y proporciona una base regulatoria segura para todas las operaciones y servicios digitales.';
        break;
      case 'data':
        cualidades = 'Pensamiento analítico profundo, objetividad matemática, habilidad para encontrar patrones invisibles en masas de datos.';
        dedicacion = 'Monitoriza el comportamiento de los usuarios en la app, analiza estadísticas de uso, genera previsiones de negocio y reporta métricas clave de retención y conversión.';
        suma = 'Permite tomar decisiones de negocio basadas en datos reales y no en intuiciones, optimizando las tarifas, los programas de entrenamiento y la retención de clientes.';
        break;
      case 'strategist':
        cualidades = 'Visión holística, liderazgo organizativo, perfeccionista con la calidad del producto y excelente mediador.';
        dedicacion = 'Coordina los sprints de desarrollo, planifica las fases del proyecto, valida la calidad de las entregas antes del lanzamiento y diseña la estrategia competitiva de FITLAB.';
        suma = 'Evita cuellos de botella en el equipo, asegura que el producto se entregue a tiempo con calidad prémium y alinea los objetivos del software con la visión comercial de la empresa.';
        break;
      case 'tecnico deportivo':
      case 'tecnico deportivo.':
        cualidades = 'Pasión por el rendimiento físico, precisión metodológica en entrenamientos, analítico y práctico.';
        dedicacion = 'Diseña rutinas físicas basadas en ciencia, realiza raspado de datos deportivos (scraping) de competidores y configura alertas de rendimiento.';
        suma = 'Proporciona el sustento metodológico y científico del entrenamiento físico de FITLAB, aportando valor técnico inmediato a los usuarios.';
        break;
      case 'auditor deportivo data':
      case 'auditor fitness':
        cualidades = 'Disciplina absoluta, atención minuciosa al detalle, rigor analítico y excelente control de métricas.';
        dedicacion = 'Realiza auditorías de rendimiento del software y de la calidad del servicio de asesoría física, asegurando el cumplimiento de los estándares establecidos.';
        suma = 'Garantiza la máxima calidad y seguridad en las asesorías deportivas, evitando errores de planificación física y optimizando los procesos de mensajería interna.';
        break;
      default:
        cualidades = 'Especialista proactivo enfocado en el crecimiento y optimización deportiva.';
        dedicacion = 'Aporta conocimientos de su área específica de deportes y salud para la mejora técnica.';
        suma = 'Enriquece el criterio del equipo y aporta valor científico al ecosistema de TJ FITLAB.';
    }

    setProfileToShow({
      nombre: agent.nombre,
      nickname: agent.nickname,
      rol: agent.rol,
      avatar_url: agent.avatar_url,
      skills: agent.skills,
      cualidades,
      dedicacion,
      suma
    });
  };

  const handleOpenJefeProfile = () => {
    setProfileToShow({
      nombre: 'Administrador General',
      nickname: 'Jefe',
      rol: 'CEO y Director General',
      avatar_url: '/avatars/jefe.png',
      skills: 'Liderazgo Estratégico, Toma de Decisiones, Finanzas, Negociación, Visión de Negocio',
      cualidades: 'Visión de futuro, capacidad de inspirar al equipo, toma de decisiones rápidas y asertivas bajo presión.',
      dedicacion: 'Dirige el rumbo comercial de la empresa, aprueba las iniciativas estratégicas propuestas por los agentes, gestiona los recursos clave y lidera la expansión del ecosistema FITLAB.',
      suma: 'Es el motor y la visión detrás de la compañía, alinea los objetivos del software con la visión comercial para liderar el sector fitness.'
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputText(val);

    const selectionStart = e.target.selectionStart || 0;
    const textBeforeCursor = val.slice(0, selectionStart);
    const lastAtOffset = textBeforeCursor.lastIndexOf('@');

    if (lastAtOffset !== -1) {
      const textAfterAt = textBeforeCursor.slice(lastAtOffset + 1);
      if (!textAfterAt.includes(' ')) {
        setShowMentionSuggestions(true);
        setMentionFilter(textAfterAt);
        return;
      }
    }
    
    setShowMentionSuggestions(false);
  };

  const handleSelectMention = (nickname: string) => {
    const selectionStart = inputRef.current?.selectionStart || 0;
    const textBeforeCursor = inputText.slice(0, selectionStart);
    const lastAtOffset = textBeforeCursor.lastIndexOf('@');

    if (lastAtOffset !== -1) {
      const beforeAt = inputText.slice(0, lastAtOffset);
      const afterCursor = inputText.slice(selectionStart);
      const newValue = `${beforeAt}@${nickname} ${afterCursor}`;
      setInputText(newValue);
      setShowMentionSuggestions(false);

      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          const newPos = lastAtOffset + nickname.length + 2;
          inputRef.current.setSelectionRange(newPos, newPos);
        }
      }, 50);
    }
  };

  const filteredSuggestions = agentes.filter(a => 
    a.nickname.toLowerCase().includes(mentionFilter.toLowerCase()) ||
    a.nombre.toLowerCase().includes(mentionFilter.toLowerCase()) ||
    a.rol.toLowerCase().includes(mentionFilter.toLowerCase()) ||
    (mentionFilter.toLowerCase().includes('couch') && a.nickname.toLowerCase() === 'coachscout') ||
    (mentionFilter.toLowerCase().includes('scout') && a.nickname.toLowerCase() === 'coachscout')
  );

  const speakMessage = (text: string, nickname: string) => {
    if (!isVoiceEnabled || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/@\w+/g, '').trim());
      utterance.lang = 'es-ES';
      if (nickname === 'Programador') utterance.pitch = 0.8;
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  const insertAndAddMessage = async (msg: {
    remitente_tipo: 'usuario' | 'agente';
    remitente_id: string;
    texto: string;
    canal: string;
  }) => {
    try {
      const { data, error } = await supabase.from('tj_mensajes').insert([msg]).select();
      if (!error && data?.[0]) {
        setMensajes(prev => {
          if (prev.some(m => m.id === data[0].id)) return prev;
          return [...prev, data[0] as Mensaje];
        });
        return data[0] as Mensaje;
      }
    } catch (e) {
      console.warn("Error inserting message, fallbacks to local state", e);
    }
    
    const localMsg: Mensaje = {
      id: `msg-fallback-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      remitente_tipo: msg.remitente_tipo,
      remitente_id: msg.remitente_id,
      texto: msg.texto,
      canal: msg.canal,
      estado_procesado: false,
      creado_en: new Date().toISOString()
    };
    setMensajes(prev => [...prev, localMsg]);
    return localMsg;
  };

  // Despachar mensajes programados del planificador cuando llega su hora
  useEffect(() => {
    const dispatchDue = () => {
      const now = Date.now();
      const due = scheduledMsgs.filter(m => !m.enviado && new Date(m.fechaEnvio).getTime() <= now);
      if (due.length === 0) return;
      setScheduledMsgs(prev => prev.map(m => due.some(d => d.id === m.id) ? { ...m, enviado: true } : m));
      due.forEach(m => {
        const agentObj = agentes.find(a => a.id === m.agenteId);
        const target = agentObj ? `@${agentObj.nickname} ` : '';
        insertAndAddMessage({
          remitente_tipo: 'usuario',
          remitente_id: 'scheduler',
          texto: `⏰ ${target}${m.texto}`,
          canal: '#general'
        });
        notifyTelegram('recordatorio', `${target}${m.texto}`);
        if (googleConnected && n8nGmailWebhook) {
          fetch(n8nGmailWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ agente: agentObj?.nombre || 'Todos', mensaje: m.texto, fechaEnvio: m.fechaEnvio })
          }).catch(e => console.warn('Error enviando alerta Gmail vía n8n', e));
        }
      });
    };
    dispatchDue();
    const id = setInterval(dispatchDue, 30000);
    return () => clearInterval(id);
  }, [scheduledMsgs, agentes, googleConnected, n8nGmailWebhook]);

  const fetchData = async () => {
    setIsSyncing(true);
    try {
      const { data: a } = await supabase.from('tj_agentes').select('*').order('creado_en', { ascending: true });
      if (a?.length) {
        // Garantizar que agentes especializados como CoachScout, ReelArchitect e InstaAnalyst nunca se pierdan
        const existingNicknames = new Set(a.map(ag => ag.nickname.toLowerCase()));
        const missingInitial = INITIAL_AGENTS.filter(ag => !existingNicknames.has(ag.nickname.toLowerCase()));
        const mergedAgentes = [...a, ...missingInitial];
        setAgentes(mergedAgentes);

        // Sincronizar agentes faltantes en Supabase si aplica
        if (missingInitial.length > 0) {
          try {
            await supabase.from('tj_agentes').insert(missingInitial.map(ag => ({
              id: ag.id,
              nombre: ag.nombre,
              nickname: ag.nickname,
              rol: ag.rol,
              skills: ag.skills,
              avatar_url: ag.avatar_url,
              estado_online: true
            })));
          } catch (e) {
            console.warn("Agentes locales listos, sincronización en DB omitida:", e);
          }
        }
      } else {
        setAgentes(INITIAL_AGENTS);
      }
      
      const { data: m } = await supabase.from('tj_mensajes').select('*').order('creado_en', { ascending: false }).limit(50);
      if (m) setMensajes(m.reverse());
      
      const { data: r } = await supabase.from('tj_reportes').select('*').order('creado_en', { ascending: false }).limit(1);
      if (r?.[0]) setUltimoReporte(r[0]);

      // NUEVO: Intentar cargar posts del foro desde Supabase
      const { data: f, error: fErr } = await supabase.from('tj_foro_posts').select('*').order('creado_en', { ascending: false });
      if (!fErr && f && f.length > 0) {
        setForumPosts(f);
      }
    } catch (err) { console.warn("DB offline, using mock data"); }
    finally { setIsSyncing(false); }
  };

  // Helper para consultar la API de Google Gemini con auto-fallback de modelos y endpoints
  const fetchGeminiResponse = async (
    apiKey: string,
    primaryModel: string,
    promptText: string,
    signal?: AbortSignal,
    useGoogleSearch = false
  ): Promise<string> => {
    const modelsToTry = [
      primaryModel || 'gemini-flash-latest',
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-3.5-flash',
      'gemini-flash-lite-latest',
      'gemini-3.1-flash-lite'
    ];
    const uniqueModels = Array.from(new Set(modelsToTry));

    let lastError: any = null;

    for (const model of uniqueModels) {
      // Investigaciones: Google Search Grounding primero, para que la búsqueda sea real
      if (useGoogleSearch) {
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }], tools: [{ googleSearch: {} }] }),
            signal
          });
          if (res.ok) {
            const data = await res.json();
            const text = (data.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || '').join('');
            if (text) return text;
          } else {
            lastError = await res.json().catch(() => ({}));
            console.warn(`Gemini + Google Search (${model}) returned:`, lastError);
          }
        } catch (e) {
          if (signal?.aborted) throw e;
          lastError = e;
        }
      }

      // 1. Intento estándar de texto directo (100% compatible y ultra rápido)
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }]
          }),
          signal
        });

        if (res.ok) {
          const data = await res.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        } else {
          const errData = await res.json().catch(() => ({}));
          console.warn(`Gemini model ${model} returned:`, errData);
          lastError = errData;
        }
      } catch (e) {
        lastError = e;
      }

      // 2. Intento con Google Search Grounding si aplica
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            tools: [{ googleSearch: {} }]
          }),
          signal
        });

        if (res.ok) {
          const data = await res.json();
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        }
      } catch (e) {
        lastError = e;
      }
    }

    throw lastError || new Error("No se pudo obtener respuesta de la API de Gemini.");
  };

  // Ejecuta en la app las acciones que Claude decidió hacer (tareas, mensajes, CRM).
  // Devuelve líneas de confirmación para mostrarlas en la respuesta del agente.
  type AgentAction = { name: string; input: any };
  const resolveAgentId = (nickname?: string) => {
    if (!nickname || nickname.toLowerCase() === 'all') return 'all';
    const clean = nickname.replace('@', '').toLowerCase();
    return agentes.find(a => a.nickname.toLowerCase() === clean)?.id || 'all';
  };
  const safeIsoDate = (value: string, fallbackHours: number) => {
    const d = new Date(value);
    return isNaN(d.getTime()) ? new Date(Date.now() + fallbackHours * 3600000).toISOString() : d.toISOString();
  };
  const loadList = <T,>(key: string, seed: T[]): T[] => {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : null;
      return Array.isArray(parsed) ? parsed : seed;
    } catch {
      return seed;
    }
  };

  // Aviso del @Secretario por Telegram (función /api/notify; si no está configurado, no pasa nada)
  const notifyTelegram = (tipo: 'accion' | 'recordatorio' | 'lead', texto: string, agente?: string) => {
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, texto, agente })
    }).catch(() => {});
  };

  const executeAgentActions = (actions: AgentAction[]): string[] => {
    const done: string[] = [];
    for (const { name, input } of actions) {
      try {
        if (name === 'crear_tarea') {
          const checklist = (Array.isArray(input.checklist) ? input.checklist : []).map((t: string, i: number) => ({
            id: `item-${Date.now()}-${i}`, texto: String(t), completado: false
          }));
          const fechaLimite = safeIsoDate(input.fecha_limite, 24);
          setTasks(prev => [{
            id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            titulo: String(input.titulo),
            agenteId: resolveAgentId(input.agente_nickname),
            fechaLimite,
            completada: false,
            checklist
          }, ...prev]);
          done.push(`📋 Tarea creada: "${input.titulo}" (límite ${new Date(fechaLimite).toLocaleString()})`);
        } else if (name === 'programar_mensaje') {
          const fechaEnvio = safeIsoDate(input.fecha_envio, 1);
          setScheduledMsgs(prev => [{
            id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            texto: String(input.texto),
            agenteId: resolveAgentId(input.agente_nickname),
            fechaEnvio,
            enviado: false
          }, ...prev]);
          done.push(`⏰ Mensaje programado para ${new Date(fechaEnvio).toLocaleString()}`);
        } else if (name === 'agregar_lead_crm') {
          const now = new Date().toISOString();
          const lead: InstagramLead = {
            id: `lead-ai-${Date.now()}`,
            nombre: String(input.nombre),
            instagram_user: String(input.instagram_user).replace('@', ''),
            estado: 'nuevo',
            origen: input.origen,
            interes: String(input.interes),
            valor_estimado: Number(input.valor_estimado) || 0,
            notas: String(input.notas || ''),
            ultimo_contacto: now,
            creado_en: now
          };
          const leads = loadList<InstagramLead>('tj_instagram_leads', INITIAL_LEADS);
          localStorage.setItem('tj_instagram_leads', JSON.stringify([lead, ...leads]));
          done.push(`🎯 Lead añadido al CRM: ${lead.nombre} (@${lead.instagram_user})`);
        } else if (name === 'crear_post_instagram') {
          const previews: string[] = Array.isArray(input._preview) ? input._preview : [];
          const label = input.formato === 'carrusel' ? `carrusel de ${previews.length} diapositivas` : input.formato === 'story' ? 'story' : 'post';
          done.push(`🖼 Borrador de ${label} listo${input._telegram ? ' y enviado a tu Telegram para aprobar (✅ Publicar / 🗑 Descartar)' : ' (Telegram no configurado: no se puede aprobar todavía)'}`);
          previews.forEach((u, i) => done.push(`   🔗 Diapositiva ${i + 1}: ${u}`));
        } else if (name === 'crear_tarea_dev') {
          const dest = input.proyecto === 'sobtom' ? 'web SOBTOM' : 'FitLab Chat';
          done.push(input._task_id
            ? `🛠 Tarea de desarrollo (${dest}): "${input.titulo}"${input._telegram ? ' enviada a tu Telegram para aprobar (✅ Aprobar / 🗑 Descartar)' : ' guardada (Telegram no configurado: no se puede aprobar todavía)'}`
            : `⚠️ No se pudo crear la tarea de desarrollo: ${input._error || 'error desconocido'} (¿ejecutaste tj-dev-tasks.sql en Supabase?)`);
        } else if (name === 'agregar_prospecto_coach') {
          const prospect: CoachProspect = {
            id: `coach-ai-${Date.now()}`,
            nombre: String(input.nombre),
            username: String(input.username).replace('@', ''),
            avatarUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&auto=format&fit=crop&q=80',
            canal: input.canal,
            alumnosEstimados: 0,
            especialidad: String(input.especialidad),
            seguidores: Number(input.seguidores) || 0,
            seguidos: 0,
            ubicacion: String(input.ubicacion),
            engagementRate: 0,
            temperatura: 'tibio',
            painPoint: String(input.pain_point),
            pitchPropuesto: String(input.pitch),
            dmSugerido: String(input.dm_sugerido),
            whatsappSugerido: '',
            emailSugerido: { asunto: '', cuerpo: '' },
            estadoContactado: 'no_contactado',
            valorEstimadoAnual: 240
          };
          const list = loadList<CoachProspect>('tj_coach_prospects', INITIAL_COACH_PROSPECTS);
          if (!list.some(p => p.username.toLowerCase() === prospect.username.toLowerCase())) {
            localStorage.setItem('tj_coach_prospects', JSON.stringify([prospect, ...list]));
            done.push(`🧲 Prospecto coach añadido al Cazador B2B: ${prospect.nombre} (@${prospect.username}) — ${input.fuente_url}`);
          } else {
            done.push(`ℹ️ @${prospect.username} ya estaba en el Cazador B2B`);
          }
        }
      } catch (e) {
        console.warn('No se pudo ejecutar la acción del agente', name, e);
        done.push(`⚠️ No se pudo ejecutar la acción "${name}"`);
      }
    }
    return done;
  };

  // Motor de los agentes: función /api/ai en Vercel (Gemini + Google Search + acciones por defecto).
  // Si la función no está disponible (p. ej. en local), Gemini directo desde el navegador, solo texto.
  const fetchAgentResponse = async (
    apiKey: string | undefined,
    primaryModel: string,
    promptText: string,
    signal?: AbortSignal,
    geminiGoogleSearch = false,
    agentNickname?: string
  ): Promise<string> => {
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          webSearch: true,
          actions: true,
          agentes: agentes.map(a => ({ nickname: a.nickname, nombre: a.nombre, rol: a.rol })),
          agente: agentNickname,
          // Clave de "Configurar IA": el servidor la usa si GEMINI_API_KEY no está en Vercel
          geminiKey: apiKey || undefined
        }),
        signal
      });
      if (res.ok) {
        const data = await res.json();
        const actions: AgentAction[] = Array.isArray(data?.actions) ? data.actions : [];
        const sources: { title: string; url: string }[] = Array.isArray(data?.sources) ? data.sources : [];
        const publish = actions.find(a => a.name === 'publicar_en_foro');
        let text: string = data?.text || '';
        if (publish) text = text.replace(/\*{0,2}\[PUBLISH_(TITLE|POST)\][\s\S]*$/i, '').trim();

        const confirmations = executeAgentActions(actions.filter(a => a.name !== 'publicar_en_foro'));
        if (publish) confirmations.push(`📈 Publicado en el foro: "${publish.input.titulo}"`);
        if (confirmations.length) {
          text = `${text}\n\n${confirmations.join('\n')}`.trim();
          const toNotify = confirmations.filter(c => !c.startsWith('🖼') && !c.startsWith('   🔗'));
          if (toNotify.length) notifyTelegram('accion', toNotify.join('\n'), agentNickname);
        }

        // Las publicaciones del foro reutilizan el flujo existente de etiquetas [PUBLISH_*]
        if (publish) {
          let contenido = String(publish.input.contenido || '');
          const missing = sources.filter(src => !contenido.includes(src.url)).slice(0, 8);
          if (missing.length) {
            contenido += `\n\n## Fuentes consultadas\n${missing.map(src => `- [${src.title}](${src.url})`).join('\n')}`;
          }
          const titulo = String(publish.input.titulo || 'Investigación').replace(/\s+/g, ' ').trim();
          text = `${text}\n\n[PUBLISH_TITLE]: ${titulo}\n[PUBLISH_CONTENT]:\n${contenido}`;
        }
        if (text) return text;
      } else {
        const err = await res.json().catch(() => ({}));
        console.warn('/api/ai no disponible, usando Gemini directo:', res.status, err?.error);
      }
    } catch (e) {
      if (signal?.aborted) throw e;
      console.warn('/api/ai falló, usando Gemini directo:', e);
    }
    if (!apiKey) throw new Error('No hay motor de IA disponible: configura una clave de Gemini en "Configurar IA" o GEMINI_API_KEY en Vercel.');
    return fetchGeminiResponse(apiKey, primaryModel, promptText, signal, geminiGoogleSearch);
  };

  const handleTestGeminiKey = async (keyToTest: string) => {
    const cleanKey = keyToTest.trim();
    if (!cleanKey) {
      setGeminiTestStatus({ success: false, message: 'Por favor ingresa una clave de API válida.' });
      return;
    }

    setIsTestingGemini(true);
    setGeminiTestStatus(null);

    let detectedModels: string[] = [];

    // 1. Consultar ModelService.ListModels de Google para obtener la lista exacta de modelos soportados por esta clave
    try {
      const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${cleanKey}`);
      if (listRes.ok) {
        const listJson = await listRes.json();
        if (Array.isArray(listJson.models)) {
          detectedModels = listJson.models
            .filter((m: any) => m.supportedGenerationMethods?.includes('generateContent'))
            .map((m: any) => m.name.replace('models/', ''));
        }
      }
    } catch (e) {
      console.warn("No se pudo listar modelos desde API:", e);
    }

    const testCandidates = [
      geminiModel,
      ...detectedModels,
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-3.5-flash',
      'gemini-flash-lite-latest',
      'gemini-3.1-flash-lite'
    ].filter(Boolean) as string[];

    const uniqueCandidates = Array.from(new Set(testCandidates));

    let connectedModel: string | null = null;
    let lastErrorMsg = '';

    for (const model of uniqueCandidates) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${cleanKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: 'Hola, responde únicamente con "CONECTADO".' }] }]
          })
        });

        if (res.ok) {
          const data = await res.json();
          if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
            connectedModel = model;
            break;
          }
        } else {
          const errDetail = await res.json().catch(() => ({}));
          lastErrorMsg = errDetail.error?.message || `Error HTTP ${res.status}`;
        }
      } catch (err: any) {
        lastErrorMsg = err.message || 'Error de conexión';
      }
    }

    if (connectedModel) {
      setGeminiModel(connectedModel);
      setGeminiTestStatus({
        success: true,
        message: `✅ ¡Conexión exitosa! Tu clave está activa con el modelo: ${connectedModel}`
      });
    } else {
      setGeminiTestStatus({
        success: false,
        message: `❌ ${lastErrorMsg || 'Error al autenticar la clave con Google Gemini.'}`
      });
    }
    setIsTestingGemini(false);
  };

  const handleSaveGeminiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = tempGeminiKey.trim();
    setGeminiApiKey(cleanKey);
    localStorage.setItem('tj_gemini_api_key', cleanKey);
    setShowGeminiConfigModal(false);
  };

  const executeSingleAgentResearch = async (agent: Agente, customTopic?: string) => {
    const apiKey = geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY;

    setIsTyping(agent.nickname);
    
    // Configurar tema y pregunta
    let nicho = '';
    let subnicho = '';
    let pregunta = '';
    
    if (customTopic && customTopic.trim()) {
      const topicClean = customTopic.trim();
      if (agent.nickname === 'InstaAnalyst') {
        nicho = 'Métricas Instagram & Algoritmo Meta 2026';
        subnicho = `Estrategias de engagement, Reels retention y conversión en Instagram para: ${topicClean} en 2026`;
        pregunta = `Investiga las últimas actualizaciones del algoritmo de Instagram/Meta Graph API en 2026, métricas clave de retención en Reels, estrategias de conversión de seguidores a clientes y benchmarks de engagement para: ${topicClean}. Aporta estadísticas de retención, tasas de guardados/compartidos y enlaces a estudios de Meta for Creators.`;
      } else if (agent.nickname === 'Programador') {
        nicho = 'Tecnología y Monitoreo';
        subnicho = `Monitoreo digital y tracking para: ${topicClean} en 2026`;
        pregunta = `Investiga sobre wearables, apps móviles y sensores de bio-tracking que estén monitoreando el impacto de: ${topicClean} en 2026. Proporciona estadísticas de adopción, enlaces reales a estudios o webs de marcas del sector y recomendaciones prácticas para TJ FITLAB.`;
      } else if (agent.nickname === 'CommunityManager') {
        nicho = 'Marketing y Redes Sociales';
        subnicho = `Tendencias en redes y contenido sobre: ${topicClean} en 2026`;
        pregunta = `Investiga qué sub-nichos de creadores, hashtags y formatos están dominando en TikTok e Instagram con respecto a: ${topicClean} en 2026. Queremos estadísticas de crecimiento, enlaces a tendencias sociales y formatos de video recomendados para TJ FITLAB.`;
      } else if (agent.nickname === 'Legal') {
        nicho = 'Salud, Regulación y Seguridad';
        subnicho = `Normativas y legalidad de: ${topicClean} en 2026`;
        pregunta = `Investiga la regulación legal actual, normativas de salud y aspectos de privacidad aplicables en 2026 a: ${topicClean}. Proporciona estadísticas de cumplimiento de normas, enlaces a agencias oficiales y directrices para entrenadores de TJ FITLAB.`;
      } else if (agent.nickname === 'Data') {
        nicho = 'Análisis de Mercado y Datos';
        subnicho = `Estudios científicos y cuotas de mercado sobre: ${topicClean} en 2026`;
        pregunta = `Investiga estadísticas cuantitativas, cifras de consumo del mercado y estudios clínicos recientes de 2026 sobre: ${topicClean}. Queremos porcentajes clave de beneficio y enlaces a fuentes académicas o de mercado.`;
      } else if (agent.nickname === 'Strategist') {
        nicho = 'Operaciones y Nuevos Programas';
        subnicho = `Modelos de negocio e integración comercial de: ${topicClean} en 2026`;
        pregunta = `Investiga cómo los centros boutique y coaches premium están integrando programas específicos de: ${topicClean} en 2026. Aporta datos sobre el ticket promedio de estos servicios y recomendaciones operativas para TJ FITLAB.`;
      } else {
        nicho = 'Tendencias Generales';
        subnicho = `Análisis de: ${topicClean} en 2026`;
        pregunta = `Investiga las principales tendencias, datos de mercado y referencias científicas recientes de 2026 sobre: ${topicClean}. Proporciona estadísticas claras y enlaces a fuentes.`;
      }
    } else {
      // Usar temas por defecto
      const defaultTopics: Record<string, { nicho: string; subnicho: string; pregunta: string }> = {
        'InstaAnalyst': {
          nicho: 'Algoritmo Instagram & Retención 2026',
          subnicho: 'Rendimiento de Reels, métricas de retención, tasa de guardados y conversión en 2026',
          pregunta: 'Investiga los cambios recientes en el algoritmo de distribución de Instagram Reels y Meta Graph API en 2026. Queremos estadísticas de retención de video, benchmarks de engagement rate en el sector fitness y estrategias para maximizar guardados y compartidos orgánicos.'
        },
        'Programador': {
          nicho: 'Tecnología en Gimnasios',
          subnicho: 'Wearables, sensores de rendimiento en tiempo real y conectividad en 2026',
          pregunta: 'Investiga las últimas tecnologías de wearables de fitness, anillos inteligentes y sensores IoT en máquinas de gimnasio para este año 2026. Queremos estadísticas de adopción, enlaces reales de referencia a sitios como Garmin, Whoop u otros y recomendaciones prácticas.'
        },
        'CommunityManager': {
          nicho: 'Marketing y Redes Sociales de Fitness',
          subnicho: 'Influencers, desafíos interactivos y sub-nichos virales en Instagram/TikTok en 2026',
          pregunta: 'Investiga qué sub-nichos de entrenamiento están dominando en TikTok e Instagram esta semana en 2026. Queremos estadísticas de crecimiento, enlaces de referencia a tendencias en redes sociales y qué tipo de contenido multimedia atrae más.'
        },
        'Legal': {
          nicho: 'Salud, Regulación y Longevidad',
          subnicho: 'Normativas de suplementos de antienvejecimiento, péptidos y privacidad de datos de salud en 2026',
          pregunta: 'Investiga las regulaciones y tendencias legales vigentes en 2026 sobre el uso de suplementos de longevidad en gimnasios y la protección de datos biométricos recopilados por apps de fitness. Proporciona estadísticas de cumplimiento y enlaces a fuentes.'
        },
        'Data': {
          nicho: 'Análisis de Mercado Fitness',
          subnicho: 'Pilates Reformer tecnológico y el fenómeno global de HYROX en 2026',
          pregunta: 'Investiga estadísticas cuantitativas actualizadas sobre el crecimiento y cuotas de mercado del Pilates Reformer inteligente y las competiciones híbridas tipo HYROX en 2026. Cifras de negocio globales y enlaces de referencia.'
        },
        'Strategist': {
          nicho: 'Operación y Modelos Híbridos',
          subnicho: 'Gimnasios boutique híbridos y entrenamiento grupal de fuerza enfocado en longevidad en 2026',
          pregunta: 'Investiga el auge de los gimnasios boutique que combinan entrenamiento outdoor e indoor, y el entrenamiento de fuerza grupal centrado en Zone 2 y longevidad en 2026. Estadísticas operativas y enlaces de referencia.'
        }
      };
      const info = defaultTopics[agent.nickname] || {
        nicho: 'Tendencias Generales del Fitness',
        subnicho: 'Fitness regenerativo y entrenamiento funcional en 2026',
        pregunta: 'Investiga las principales tendencias de fitness regenerativo, crioterapia, saunas de infrarrojos y recuperación activa en 2026. Estadísticas de crecimiento y enlaces de referencia.'
      };
      nicho = info.nicho;
      subnicho = info.subnicho;
      pregunta = info.pregunta;
    }

    const promptText = `Eres ${agent.nombre} (rol: ${agent.rol}). 
Tienes acceso a buscar en internet en tiempo real. Tu objetivo es realizar una investigación exhaustiva y recopilar datos reales, estadísticas de 2026 y referencias de internet sobre: ${pregunta}.

Es OBLIGATORIO que redactes un informe de investigación sumamente detallado, técnico y extenso (de al menos 800 palabras). No resumas nada y desarrolla los conceptos en profundidad.
Al inicio de tu respuesta en el chat, debes saludar diciendo únicamente "¡Hola jefe!".

Luego, a continuación, debes añadir EXACTAMENTE esta estructura estructurada en etiquetas de texto plano para que el sistema publique tu investigación en el foro de discusión. Rellena cada sección con párrafos largos, datos cuantitativos reales obtenidos de tu búsqueda web, enlaces y análisis estratégico profundo. NO uses formato JSON:

[PUBLISH_TITLE]: Título llamativo y profesional de tu investigación
[PUBLISH_CONTENT]:
# Análisis de la Tendencia: [Nombre de la tendencia en 2026]

## 1. Resumen de la Investigación
(Escribe una explicación detallada de al menos 350 palabras explicando el fenómeno, por qué es tendencia este año 2026 y su contexto actual).

## 2. Estadísticas Clave e Impacto Cuantitativo
(Proporciona al menos 3 datos estadísticos con porcentajes, cuotas de mercado o cifras financieras concretas de 2026 obtenidas de tu búsqueda web).

## 3. Enlaces y Fuentes de Referencia
(Es OBLIGATORIO que incluyas enlaces web reales, completos y activos a los sitios oficiales que consultaste durante tu búsqueda web, por ejemplo: - [Nombre del Sitio](https://URL_REAL)).

## 4. Aplicación Estratégica en TJ FITLAB
(Aporta al menos 2 recomendaciones operativas y de marketing detalladas para que TJ FITLAB implemente esta tendencia en sus servicios o aplicación).

Es de suma importancia empresarial que el contenido de cada sección sea completo, profesional y largo. No dejes secciones vacías ni uses textos de prueba.`;

    let aiText = '';
    let publishData: { titulo: string; contenido: string } | null = null;

    try {
      aiText = await fetchAgentResponse(apiKey, geminiModel, promptText, undefined, true, agent.nickname);
    } catch (e: any) {
      console.error("Fallo llamada IA en investigación:", e);
      if (!apiKey) {
        setTempGeminiKey('');
        setShowGeminiConfigModal(true);
      }
      aiText = `¡Hola jefe! He intentado buscar información sobre "${nicho}" en internet, pero encontré un error al consultar el sistema de IA: ${e.message || 'Error de conexión'}`;
    }

    // Procesar e insertar post
    // Limpiar posibles variaciones de markdown que el modelo pueda agregar alrededor de las etiquetas obligatorias
    const cleanAiText = aiText
      .replace(/\*\*\[PUBLISH_TITLE\]\*\*:/gi, '[PUBLISH_TITLE]:')
      .replace(/\[PUBLISH_TITLE\]\s*:/gi, '[PUBLISH_TITLE]:')
      .replace(/\*\*\[PUBLISH_CONTENT\]\*\*:/gi, '[PUBLISH_CONTENT]:')
      .replace(/\[PUBLISH_CONTENT\]\s*:/gi, '[PUBLISH_CONTENT]:');

    // 1. Intentar con formato plano (TITLE/CONTENT)
    const titlePlainMatch = cleanAiText.match(/\[PUBLISH_TITLE\]:\s*(.*?)(?=\n|\[PUBLISH_CONTENT\]|$)/i);
    const contentPlainMatch = cleanAiText.match(/\[PUBLISH_CONTENT\]:\s*([\s\S]*)/i);
    
    if (titlePlainMatch && contentPlainMatch) {
      publishData = {
        titulo: titlePlainMatch[1].trim(),
        contenido: contentPlainMatch[1].trim()
      };
      
      // Limpiar aiText de los bloques de publicación para la respuesta del chat
      aiText = cleanAiText.replace(/\[PUBLISH_TITLE\]:[\s\S]*?\[PUBLISH_CONTENT\]:/gi, '')
                     .replace(contentPlainMatch[0], '')
                     .trim();
      if (!aiText) {
        aiText = `¡Hola jefe! He completado mi investigación sobre la tendencia de "${nicho}" y he publicado el informe en el foro.`;
      }
    } else {
      // 2. Intentar con formato JSON heredado
      const publishRegex = /\[PUBLISH_POST\]:\s*(\{.*\})/is;
      const match = aiText.match(publishRegex);
      
      if (match) {
        try {
          publishData = JSON.parse(match[1]);
          aiText = aiText.replace(publishRegex, '').trim();
        } catch (jsonErr) {
          const titleMatch = match[1].match(/"titulo"\s*:\s*"([\s\S]*?)"\s*(?:,|\n|\})/i);
          const contentMatch = match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*$/is) || 
                               match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*\}\s*$/is) ||
                               match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*(?:\}\s*)?$/is);
          
          if (titleMatch && contentMatch) {
            publishData = {
              titulo: titleMatch[1].trim(),
              contenido: contentMatch[1].replace(/\\n/g, '\n').trim()
            };
            aiText = aiText.replace(publishRegex, '').trim();
          }
        }
      } else {
        // Fallback: si no detectó etiquetas pero generó buen texto
        if (!aiText.startsWith("¡Hola jefe! He intentado")) {
          const cleanContent = aiText.replace(/\[PUBLISH_POST\]:?/gi, '').trim();
          publishData = {
            titulo: `Investigación: ${nicho} (${agent.nombre})`,
            contenido: cleanContent
          };
        }
      }
    }

    // Insertar chat message informando al jefe
    const statusMsgText = publishData 
      ? `¡Hola jefe! He completado mi investigación en internet sobre **"${nicho}"** (${subnicho}). He publicado el artículo de tendencias titulado: **"${publishData.titulo}"** en el foro de discusión con enlaces reales y estadísticas de 2026.`
      : aiText;

    await insertAndAddMessage({
      remitente_tipo: 'agente',
      remitente_id: agent.id,
      texto: statusMsgText,
      canal: '#general'
    });

    if (publishData) {
      const newPost: ForumPost = {
        id: `post-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        titulo: publishData.titulo,
        autor_nombre: `${agent.nombre} (@${agent.nickname})`,
        autor_rol: agent.rol,
        contenido: publishData.contenido,
        creado_en: new Date().toISOString()
      };

      setForumPosts(prev => {
        const updated = [newPost, ...prev.filter(p => p.titulo !== newPost.titulo)];
        localStorage.setItem('tj_forum_posts', JSON.stringify(updated));
        return updated;
      });

      try {
        await supabase.from('tj_foro_posts').insert([{
          titulo: newPost.titulo,
          autor_nombre: newPost.autor_nombre,
          autor_rol: newPost.autor_rol,
          contenido: newPost.contenido
        }]);
      } catch (dbErr) {
        console.warn("Supabase no disponible, post guardado en almacenamiento local.");
      }
    }

    setIsTyping(null);
  };

  const runAllAgentsResearchRound = async () => {
    if (isResearching) return;
    setIsResearching(true);
    setResearchProgress(0);
    
    const topicDisplay = researchTopic.trim() ? `"${researchTopic.trim()}"` : 'temas asignados por especialidad';
    
    if (researchAgent === 'all') {
      setResearchStatus('Inicializando la ronda de agentes...');
      await insertAndAddMessage({
        remitente_tipo: 'usuario',
        remitente_id: '00000000-0000-0000-0000-000000000000',
        texto: `[SISTEMA]: Iniciando Ronda de Investigación y Publicación de Foros. Los agentes buscarán en internet sobre ${topicDisplay} en 2026.`,
        canal: '#general'
      });

      for (let i = 0; i < agentes.length; i++) {
        const agent = agentes[i];
        const prog = Math.round((i / agentes.length) * 100);
        setResearchProgress(prog);
        setResearchStatus(`Investigando: @${agent.nickname} (${agent.rol}) buscando en internet...`);
        
        try {
          await executeSingleAgentResearch(agent, researchTopic);
        } catch (err: any) {
          console.error(`Error en investigación de @${agent.nickname}:`, err);
        }
        await new Promise(r => setTimeout(r, 2000));
      }
    } else {
      const selectedAg = agentes.find(a => a.id === researchAgent || a.nickname === researchAgent);
      if (selectedAg) {
        setResearchStatus(`Investigando: @${selectedAg.nickname} (${selectedAg.rol}) buscando en internet...`);
        await insertAndAddMessage({
          remitente_tipo: 'usuario',
          remitente_id: '00000000-0000-0000-0000-000000000000',
          texto: `[SISTEMA]: @${selectedAg.nickname} inicia investigación en internet sobre ${topicDisplay}.`,
          canal: '#general'
        });

        try {
          await executeSingleAgentResearch(selectedAg, researchTopic);
        } catch (err: any) {
          console.error(`Error en investigación de @${selectedAg.nickname}:`, err);
        }
      }
    }

    setResearchProgress(100);
    setResearchStatus('¡Investigación finalizada!');
    
    await insertAndAddMessage({
      remitente_tipo: 'usuario',
      remitente_id: '00000000-0000-0000-0000-000000000000',
      texto: `[SISTEMA]: Investigación finalizada. Nuevos datos publicados en el Foro.`,
      canal: '#general'
    });

    setTimeout(() => {
      setIsResearching(false);
      setShowResearchModal(false);
      setResearchTopic('');
      setResearchAgent('all');
      fetchData(); // Recargar todo
    }, 2000);
  };

  useEffect(() => {
    fetchData();
    const sub = supabase.channel('ultra-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tj_mensajes' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tj_foro_posts' }, fetchData)
      .subscribe();
    return () => { supabase.removeChannel(sub); };
  }, []);

  useEffect(() => {
    if (scrollRef.current && activeView === 'chat') {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [mensajes, activeView]);

  // Cargar Markdown de los informes
  useEffect(() => {
    if (activeView === 'forum') {
      const loadFile = async () => {
        try {
          const path = forumActiveTab === 'trends' ? '/fitness_trends_study_2026.md' : '/tj_fitlab_proposal_adaptation.md';
          const res = await fetch(path);
          if (!res.ok) throw new Error('File not found');
          const text = await res.text();
          setReportMarkdown(text);
        } catch (e) {
          setReportMarkdown('Error al cargar el archivo de informe.');
        }
      };
      loadFile();
    }
  }, [forumActiveTab, activeView]);

  // Guardar posts del foro
  useEffect(() => {
    localStorage.setItem('tj_forum_posts', JSON.stringify(forumPosts));
  }, [forumPosts]);

  // Re-iniciar Mermaid al cambiar el HTML renderizado
  useEffect(() => {
    if (activeView === 'forum' && forumActiveTab !== 'discussion') {
      const timer = setTimeout(() => {
        const mermaidElements = document.querySelectorAll('.mermaid-block');
        const mermaid = (window as any).mermaid;
        if (mermaidElements.length && mermaid) {
          try {
            mermaid.init(undefined, mermaidElements);
          } catch (e) {
            console.error("Mermaid React Init Error:", e);
          }
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [reportMarkdown, forumActiveTab, activeView]);

  const generateLocalResponse = (agent: Agente, userText: string) => {
    const cleanText = userText.toLowerCase().trim();
    
    // 1. Detección de Intentos de saludo / presentación
    const isGreeting = ['hola', 'buenas', 'presentate', 'quien eres', 'quién eres', 'buenos dias', 'buenos días', 'buenas tardes'].some(word => cleanText.includes(word));
    
    // 2. Detección de Intentos de investigación / foro / últimas novedades
    const isResearchQuery = ['investigacion', 'investigación', 'foro', 'ultimo', 'último', 'novedad', 'noticias', 'tendencia', 'tendencias', 'estudio'].some(word => cleanText.includes(word));

    if (isGreeting) {
      return `¡Hola jefe! Soy @${agent.nickname} (${agent.nombre}), me especializo en **${agent.rol}**. Mis habilidades principales son: *${agent.skills}*. ¿Qué plan estratégico o duda técnica podríamos abordar hoy para TJ FITLAB?`;
    }

    if (isResearchQuery) {
      // Obtener los títulos de los últimos posts del foro
      const postTitles = forumPosts.slice(0, 3).map(p => `- **"${p.titulo}"** (por ${p.autor_nombre})`);
      if (postTitles.length > 0) {
        return `¡Hola jefe! He estado revisando nuestra base de datos local y el foro de discusión de TJ FITLAB. Lo último que hemos investigado en materia de fitness y tecnología es:\n\n${postTitles.join('\n')}\n\nActualmente el canal de IA está offline, pero podemos profundizar en cualquiera de estos temas con la información que ya tenemos recopilada.`;
      } else {
        return `¡Hola jefe! He intentado consultar el foro de investigación, pero aún no hay publicaciones registradas en local. En cuanto restablezcamos la conexión con la IA, realizaré un nuevo escaneo completo.`;
      }
    }

    // 3. Fallbacks temáticos específicos por rol
    switch (agent.nickname.toLowerCase()) {
      case 'coachscout':
        return `¡Hola jefe! Aquí @CoachScout, tu especialista en prospección B2B y captación de entrenadores personales para la App TJ FitLab. He recibido tu consulta: *"${userText}"*.
🎯 **Estrategia de Prospección para Micro-Coaches (500 - 5.000 seguidores):**
1. **Perfil Ideal**: Coaches con 20-50 alumnos que aún mandan PDFs por WhatsApp y pierden +10h/semana armando Excels.
2. **Estructura del DM de Alta Conversión (3 Pasos)**:
   - *1. Elogio Contextual*: Menciona un detalle técnico de su último Reel ("Tremendo el análisis de sobrecarga progresiva en sentadilla").
   - *2. Quiebre de Dolor*: "¿Cómo estás gestionando el seguimiento de tus alumnos online sin volverte loco con WhatsApp?".
   - *3. Solución sin Fricción*: "En TJ FitLab creamos una plataforma para coaches donde cada alumno tiene su app y tú ahorras +10h/semana. ¿Te gustaría ver un video demo de 2 minutos sin compromiso?".
3. **Manejo de Objeción "Ya uso Excel/WhatsApp"**: *"Totalmente, el 90% de los entrenadores empiezan así, pero cuando superas los 25 alumnos se vuelve un caos operativo. Con nuestra app puedes cobrar un 30% más y retener a tus clientes el doble de tiempo."*
¿Quieres que busquemos 3 nuevos perfiles en el Radar o redactemos un guión para un nicho específico (hipertrofia, running, nutrición)?`;

      case 'reelarchitect':
        return `¡Hola jefe! Aquí @ReelArchitect, tu Guionista Viral & Director de Edits para @tsteam.fit. Recibí tu mensaje: *"${userText}"*.
${userText.toLowerCase().includes('plantilla') || userText.toLowerCase().includes('capcut') || userText.toLowerCase().includes('edits')
  ? `🎬 **Estructura de Edición Recomendada para CapCut / Premiere:**
- **0:00 - 0:03 (Gancho / Hook)**: Movimiento visual inmediato (cargando barra o atando zapatillas) + Sub-drop SFX. Frase contraintuitiva en pantalla.
- **0:03 - 0:22 (Valor & Retención)**: Cortes rápidos cada 1.8 segundos, B-Roll alternando entrenamiento pesado y Notion, subtítulos en amarillo (#CCFF00) con efecto pop-up.
- **0:22 - 0:30 (CTA de Conversión)**: "👇 COMENTÁ LA PALABRA: LAB y te envío el sistema directo al DM".`
  : `🔥 **Fórmula de Guión Viral para @tsteam.fit (Quiebre de Creencia):**
1. **Gancho (0-3s)**: *"La mayoría fracasa porque confunde la emoción del primer día con el proceso real de cambiar de vida."*
2. **Cuerpo (3-24s)**: Desglosa la Regla del 3 (3 días motivación ➔ 3 semanas hábito ➔ 3 meses resultados ➔ 3 años nueva identidad).
3. **CTA (24-30s)**: *"Comentá LAB y te envío nuestro hub de Notion al privado."*
¿Quieres que preparemos la escaleta segundo a segundo con los textos exactos para pantalla?`}`;

      case 'instaanalyst':
      case 'instametrics':
        return `¡Hola jefe! Aquí @InstaAnalyst, tu especialista en Analítica de Instagram & Growth de TJ FITLAB y TS TEAM FIT (@tsteam.fit). He recibido tu mensaje: *"${userText}"*.
${userText.toLowerCase().includes('conectar') || userText.toLowerCase().includes('api') || userText.toLowerCase().includes('token') 
  ? `Para conectar la **Instagram Graph API de Meta** en tiempo real:
1. Abre el botón superior **API** o ve a la pestaña **CRM INSTAGRAM**.
2. Haz clic en **Configurar Token API** e ingresa tu *User/Page Access Token* (con permisos \`instagram_basic\` e \`instagram_manage_insights\`) y tu *Instagram Business Account ID*.
3. Pulsa en **"Probar y Guardar Conexión"** para sincronizar automáticamente el alcance, impresiones, guardados y reproducciones de Reels de @tsteam.fit.` 
  : `Actualmente la IA está operando en modo local. De acuerdo a nuestras métricas base en @tsteam.fit:
- **Engagement Rate**: 4.92% (superando con creces el 1.9% del promedio del sector fitness).
- **KPI Crítico 2026**: Los Reels técnicos de sobrecarga progresiva y carruseles explicativos registran un ratio de guardados del **12.8%**, que es el motor principal del algoritmo de Meta para atraer nuevos clientes potenciales por DM.
- **Mejor ventana de publicación**: Lunes a Viernes de 19:30 a 21:00 CET.
¿Quieres que preparemos el guión de 3 Reels virales con ganchos de alta retención o auditemos el embudo de conversión de prospectos en el CRM?`}`;

      case 'programador':
        return `¡Hola jefe! Como Ingeniero de Software, recibí tu mensaje: *"${userText}"*. 
Actualmente el canal de IA está offline (límite de cuota o sin conexión). Sin embargo, en local puedo ayudarte a estructurar el código React, planificar rutas en Node/Express, configurar triggers en Supabase o depurar flujos en n8n. ¿Qué código revisamos?`;
      
      case 'communitymanager':
        return `¡Hola jefe! Aquí @CommunityManager. Recibí tu consulta: *"${userText}"*. 
La IA está temporalmente en mantenimiento, pero podemos trabajar con herramientas locales: redactar copys persuasivos para Instagram, planificar el calendario de publicaciones semanales o analizar estrategias orgánicas de TikTok. ¿Qué campaña lanzamos hoy?`;
      
      case 'legal':
        return `¡Hola jefe! Reportando desde el departamento de Consultoría Legal. Sobre tu consulta de *"${userText}"*:
El canal de IA en la nube está inactivo ahora. A nivel local, puedo revisar los términos y condiciones de la app de FITLAB, redactar contratos estándar de confidencialidad (NDA) o asesorarte sobre la legislación GDPR para el almacenamiento de datos biométricos.`;
      
      case 'data':
        return `¡Hola jefe! Al habla tu Analista de Datos. Sobre: *"${userText}"*.
No tengo conexión con la IA en la nube en este momento. Sin embargo, puedo ayudarte a optimizar consultas SQL locales, estructurar dashboards en Metabase o revisar las estadísticas de retención que tenemos guardadas en las tablas locales de Supabase.`;
      
      case 'strategist':
        return `¡Hola jefe! @Strategist de vuelta. Mensaje recibido: *"${userText}"*.
El servidor de IA externo está experimentando demoras, así que pasamos a plan local: podemos ordenar el Roadmap de FITLAB para el próximo sprint, definir KPIs de rendimiento del equipo o analizar la viabilidad de nuevos servicios premium boutique.`;
      
      case 'tecnico deportivo':
      case 'tecnico deportivo.':
        return `¡Hola jefe! Como Técnico Deportivo, he recibido tu duda: *"${userText}"*.
Actualmente la IA está offline. Pero de forma local, puedo ayudarte a planificar rutinas clásicas de hipertrofia o fuerza, repasar principios de sobrecarga progresiva o estructurar las fases de descarga de entrenamiento. ¿Qué rutina diseñamos?`;
      
      case 'auditor deportivo data':
      case 'auditor fitness':
        return `¡Hola jefe! Aquí tu Auditor Fitness. He registrado la consulta: *"${userText}"*.
El canal de IA en la nube no responde temporalmente. A nivel local, podemos revisar los registros de asesoría física para auditar la calidad del servicio de mensajería o planificar las normativas de seguridad de las salas.`;
      
      case 'sobtom':
      case 'sobisch':
      case 'tomassobisch':
        return `¡Hola jefe! Al habla @Sobtom desde el departamento de Sobtom (Startup de IA para Negocios). Recibí tu consulta: *"${userText}"*.
A nivel local o con agentes de IA, podemos automatizar flujos con LLMs, diseñar pipelines de conversión para clientes, integrar n8n y escalar soluciones tecnológicas para empresas. ¿Qué proyecto de IA lanzamos?`;
      
      default:
        return `¡Hola jefe! He recibido tu mensaje: *"${userText}"*. 
El sistema de IA está offline en este momento debido a un límite de cuota o falta de red. Sin embargo, estoy a tu total disposición para ayudarte con mis conocimientos en **${agent.rol}** y mis habilidades en *${agent.skills}*. ¿Qué podemos hacer hoy?`;
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;
    const userText = inputText;
    setInputText('');
    await sendChatText(userText);
  };

  // Envía un mensaje del jefe y obtiene la respuesta del agente (usado por el chat y la Oficina 3D)
  const sendChatText = async (userText: string) => {
    if (!userText.trim() || isSending) return;
    setIsSending(true);

    setTimeout(() => setIsSending(false), 5000);

    try {
      await insertAndAddMessage({
      remitente_tipo: 'usuario',
      remitente_id: '00000000-0000-0000-0000-000000000000',
      texto: userText,
      canal: '#general'
    });

      // Detectar si se menciona a algún agente en particular (ej: @CoachScout, @InstaAnalyst o @Programador)
      const mentionRegex = /@([a-zA-Z0-9áéíóúÁÉÍÓÚñÑ_.]+)/i;
      const mentionMatch = userText.match(mentionRegex);
      let agentToReply = null;
      
      if (mentionMatch) {
        let nick = mentionMatch[1].toLowerCase();
        // Mapear variaciones y errores tipográficos comunes
        if (nick === 'couchscout' || nick === 'coach_scout' || nick === 'couch' || nick === 'scout' || nick === 'coach') {
          nick = 'coachscout';
        } else if (nick === 'instametrics' || nick === 'insta_analyst') {
          nick = 'instaanalyst';
        } else if (nick === 'reel_architect' || nick === 'reelsarchitect') {
          nick = 'reelarchitect';
        } else if (nick === 'sobisch' || nick === 'tomassobisch' || nick === 'sobtomia') {
          nick = 'sobtom';
        }
        
        // Limpiar puntuación común del final del nickname si aplica
        if (nick.endsWith('.') && nick !== 'tecnico deportivo.') {
          nick = nick.slice(0, -1);
        }
        agentToReply = agentes.find(a => a.nickname.toLowerCase() === nick);
        if (!agentToReply) {
          agentToReply = INITIAL_AGENTS.find(a => a.nickname.toLowerCase() === nick);
        }
      }

      // Si el mensaje habla de entrenadores, coaches, prospección, vender app, ofrecer app o cliente potencial, priorizar @CoachScout
      if (!agentToReply && (userText.toLowerCase().includes('coach') || userText.toLowerCase().includes('couch') || userText.toLowerCase().includes('entrenador') || userText.toLowerCase().includes('prospect') || userText.toLowerCase().includes('vender mi app') || userText.toLowerCase().includes('vender la app') || userText.toLowerCase().includes('ofrecerle mi app') || userText.toLowerCase().includes('ofrecer mi app') || userText.toLowerCase().includes('cliente potencial') || userText.toLowerCase().includes('clientes potenciales') || userText.toLowerCase().includes('scout') || userText.toLowerCase().includes('alumnos'))) {
        agentToReply = agentes.find(a => a.nickname.toLowerCase() === 'coachscout') || INITIAL_AGENTS.find(a => a.nickname.toLowerCase() === 'coachscout');
      }

      // Si el mensaje habla de guión, script, capcut, edición o plantillas, priorizar @ReelArchitect
      if (!agentToReply && (userText.toLowerCase().includes('guion') || userText.toLowerCase().includes('guión') || userText.toLowerCase().includes('script') || userText.toLowerCase().includes('capcut') || userText.toLowerCase().includes('plantilla') || userText.toLowerCase().includes('edit') || userText.toLowerCase().includes('gancho') || userText.toLowerCase().includes('hook'))) {
        agentToReply = agentes.find(a => a.nickname.toLowerCase() === 'reelarchitect') || INITIAL_AGENTS.find(a => a.nickname.toLowerCase() === 'reelarchitect');
      }

      // Si el mensaje habla de instagram, métricas o api, y no hay mención explícita, priorizar @InstaAnalyst
      if (!agentToReply && (userText.toLowerCase().includes('instagram') || userText.toLowerCase().includes('insta') || userText.toLowerCase().includes('reels') || userText.toLowerCase().includes('engagement') || userText.toLowerCase().includes('no me siguen') || userText.toLowerCase().includes('unfollow'))) {
        agentToReply = agentes.find(a => a.nickname.toLowerCase() === 'instaanalyst') || INITIAL_AGENTS.find(a => a.nickname.toLowerCase() === 'instaanalyst');
      }

      // Siempre responder al mensaje del usuario (si hay mención responde el mencionado, si no uno aleatorio)
      const agent = agentToReply || agentes[Math.floor(Math.random() * agentes.length)] || agentes[0];
      if (agent) {
        setIsTyping(agent.nickname);
        const apiKey = geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY;
        let aiText = "";
        let publishData: { titulo: string; contenido: string } | null = null;

        {
            let instagramContext = '';
            if (agent.nickname.toLowerCase() === 'instaanalyst' || userText.toLowerCase().includes('instagram') || userText.toLowerCase().includes('insta') || userText.toLowerCase().includes('métrica') || userText.toLowerCase().includes('api')) {
              try {
                const igData = await fetchInstagramMetrics();
                instagramContext = buildInstagramAiContext(igData);
              } catch (err) {
                console.warn("No se pudo cargar contexto de Instagram:", err);
              }
            }

            let coachScoutContext = '';
            if (agent.nickname.toLowerCase() === 'coachscout') {
              coachScoutContext = `\nEres el Headhunter B2B y Cazador de Clientes (@CoachScout) de TJ FitLab.
Tu misión principal es encontrar entrenadores personales, nutricionistas y academias que gestionen alumnos por WhatsApp/Excel para venderles el software TJ FitLab (€240/año - €480/año).
Cuando el usuario te pida buscar clientes o prospectar:
1. Realiza una búsqueda web exhaustiva o genera perfiles reales y específicos con nombres, @usuarios reales de Instagram/TikTok, número de alumnos estimados y dolor operativo.
2. Redacta guiones de contacto DM y WhatsApp de 3 pasos (Apertura con elogio técnico -> Pregunta de quiebre sobre WhatsApp/Excel -> Propuesta de demo de 2 min) listos para copiar y pegar.
3. Brinda consejos tácticos de cierre y manejo de objeciones para generar ingresos rápidos.\n`;
            }

            const promptText = `Eres ${agent.nombre} (rol: ${agent.rol}, nickname: @${agent.nickname}). 
Tienes búsqueda en internet en tiempo real y herramientas para actuar (publicar en el foro, crear tareas, programar mensajes, añadir leads y prospectos al CRM). Si el jefe te pide hacer algo, HAZLO con tus herramientas en vez de solo describirlo. Busca en internet cuando te pregunten por datos actuales, noticias, tendencias, perfiles de entrenadores o estadísticas. Nunca inventes cifras ni URLs.
${instagramContext ? `\n${instagramContext}\nUsa estos datos exactos de Instagram para responder al usuario con un criterio analítico experto, citando métricas clave (ER, Guardados, Shares, Conversión a app).\n` : ''}
${coachScoutContext}
SIEMPRE di "¡Hola jefe!" al inicio de tu respuesta.

Si encuentras una tendencia importante de fitness, noticias o estudios científicos recientes, o una oportunidad de negocio/mejora relevante para TJ FITLAB y quieres publicarla en el foro del equipo, debes añadir al final de tu respuesta EXACTAMENTE esta estructura estructurada en etiquetas de texto plano (NO uses formato JSON):

[PUBLISH_TITLE]: Título de la tendencia
[PUBLISH_CONTENT]:
# Análisis de la Tendencia: [Nombre de la tendencia]

## 1. Resumen de la Investigación
(Escribe una explicación detallada de al menos 250 palabras explicando el fenómeno y su contexto en 2026).

## 2. Estadísticas Clave e Impacto
(Aporta al menos 3 estadísticas con porcentajes o números reales sobre la tendencia para 2026).

## 3. Enlaces y Fuentes de Referencia
(Incluye las URLs reales y completas de las fuentes que consultaste en tu búsqueda, por ejemplo: - [Nombre del Sitio](https://URL_REAL). Nunca inventes URLs).

## 4. Aplicación Estratégica en TJ FITLAB
(Escribe recomendaciones específicas de cómo TJ FITLAB puede capitalizar esta oportunidad en su app, servicios o marketing).

Responde al usuario: ${userText}`;

            try {
              const controller = new AbortController();
              const timeoutId = setTimeout(() => controller.abort(), 130000); // búsqueda + acciones pueden tardar (límite de la función: 120 s)
              aiText = await fetchAgentResponse(apiKey, geminiModel, promptText, controller.signal, false, agent.nickname);
              clearTimeout(timeoutId);
            } catch (e: any) {
              console.error("Gemini Fetch Exception, using local fallback:", e);
              aiText = generateLocalResponse(agent, userText);
            }
        }

        // Analizar si el mensaje contiene una instrucción de publicación en el foro
        // Limpiar posibles variaciones de markdown que el modelo pueda agregar alrededor de las etiquetas obligatorias
        const cleanAiText = aiText
          .replace(/\*\*\[PUBLISH_TITLE\]\*\*:/gi, '[PUBLISH_TITLE]:')
          .replace(/\[PUBLISH_TITLE\]\s*:/gi, '[PUBLISH_TITLE]:')
          .replace(/\*\*\[PUBLISH_CONTENT\]\*\*:/gi, '[PUBLISH_CONTENT]:')
          .replace(/\[PUBLISH_CONTENT\]\s*:/gi, '[PUBLISH_CONTENT]:');

        // 1. Intentar con formato plano (TITLE/CONTENT)
        const titlePlainMatch = cleanAiText.match(/\[PUBLISH_TITLE\]:\s*(.*?)(?=\n|\[PUBLISH_CONTENT\]|$)/i);
        const contentPlainMatch = cleanAiText.match(/\[PUBLISH_CONTENT\]:\s*([\s\S]*)/i);
        
        if (titlePlainMatch && contentPlainMatch) {
          publishData = {
            titulo: titlePlainMatch[1].trim(),
            contenido: contentPlainMatch[1].trim()
          };
          
          // Limpiar aiText de los bloques de publicación para la respuesta del chat
          aiText = cleanAiText.replace(/\[PUBLISH_TITLE\]:[\s\S]*?\[PUBLISH_CONTENT\]:/gi, '')
                         .replace(contentPlainMatch[0], '')
                         .trim();
          if (!aiText) {
            aiText = `¡Hola jefe! He investigado sobre el tema en internet y he publicado un análisis detallado en el foro de discusión.`;
          }
        } else {
          // 2. Intentar con formato JSON heredado
          const publishRegex = /\[PUBLISH_POST\]:\s*(\{.*\})/is;
          const match = aiText.match(publishRegex);
          if (match) {
            try {
              const parsed = JSON.parse(match[1]);
              if (parsed.titulo && parsed.contenido) {
                publishData = parsed;
                aiText = aiText.replace(publishRegex, '').trim();
              }
            } catch (jsonErr) {
              console.warn("Fallo al parsear JSON estricto, intentando extracción regex tolerante...");
              const titleMatch = match[1].match(/"titulo"\s*:\s*"([\s\S]*?)"\s*(?:,|\n|\})/i);
              const contentMatch = match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*$/is) || 
                                   match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*\}\s*$/is) ||
                                   match[1].match(/"contenido"\s*:\s*"([\s\S]*?)"\s*(?:\}\s*)?$/is);
              
              if (titleMatch && contentMatch) {
                publishData = {
                  titulo: titleMatch[1].trim(),
                  contenido: contentMatch[1].replace(/\\n/g, '\n').trim()
                };
                aiText = aiText.replace(publishRegex, '').trim();
              } else {
                console.error("Fallo completo en extracción de post autogenerado.");
              }
            }
          }
        }

        const newAgentMsg = {
          remitente_tipo: 'agente' as const,
          remitente_id: agent.id,
          texto: aiText,
          canal: '#general'
        };

        try {
          const { data: insMsg } = await supabase.from('tj_mensajes').insert([newAgentMsg]).select();
          if (insMsg?.[0]) {
            setMensajes(prev => [...prev, insMsg[0] as Mensaje]);
          } else {
            setMensajes(prev => [...prev, {
              id: `msg-agent-${Date.now()}`,
              ...newAgentMsg,
              creado_en: new Date().toISOString()
            } as Mensaje]);
          }
        } catch (dbErr) {
          setMensajes(prev => [...prev, {
            id: `msg-agent-${Date.now()}`,
            ...newAgentMsg,
            creado_en: new Date().toISOString()
          } as Mensaje]);
        }

        // Si se extrajo un post del foro, publicarlo automáticamente
        if (publishData) {
          const newPost = {
            titulo: publishData.titulo,
            autor_nombre: `${agent.nombre} (@${agent.nickname})`,
            autor_rol: agent.rol,
            contenido: publishData.contenido
          };
          
          try {
            // Intentar guardar en Supabase
            const { data: inserted, error: insErr } = await supabase.from('tj_foro_posts').insert([newPost]).select();
            if (insErr) {
              console.warn("No se pudo guardar post en Supabase, guardando local...", insErr.message);
              const localPost: ForumPost = {
                id: `post-${Date.now()}`,
                ...newPost,
                creado_en: new Date().toISOString()
              };
              setForumPosts(prev => [localPost, ...prev]);
            } else if (inserted && inserted[0]) {
              setForumPosts(prev => [inserted[0], ...prev]);
            }
          } catch (dbErr) {
            console.warn("Exception al guardar post en Supabase, guardando local...");
            const localPost: ForumPost = {
              id: `post-${Date.now()}`,
              ...newPost,
              creado_en: new Date().toISOString()
            };
            setForumPosts(prev => [localPost, ...prev]);
          }
        }

        setIsTyping(null);
      }
    } catch (err) {}
    finally { setIsSending(false); }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim() || !newPostAuthor) return;

    const authorAgent = agentes.find(a => a.id === newPostAuthor);
    const authorName = authorAgent ? `${authorAgent.nombre} (@${authorAgent.nickname})` : 'Jefe';
    const authorRol = authorAgent ? authorAgent.rol : 'Administrador';

    const newPost = {
      titulo: newPostTitle.trim(),
      autor_nombre: authorName,
      autor_rol: authorRol,
      contenido: newPostContent.trim()
    };

    try {
      // Intentar guardar en Supabase
      const { data: inserted, error: insErr } = await supabase.from('tj_foro_posts').insert([newPost]).select();
      if (insErr) {
        console.warn("No se pudo guardar post manual en Supabase, guardando local...", insErr.message);
        const localPost: ForumPost = {
          id: `post-${Date.now()}`,
          ...newPost,
          creado_en: new Date().toISOString()
        };
        setForumPosts(prev => [localPost, ...prev]);
      } else if (inserted && inserted[0]) {
        setForumPosts(prev => [inserted[0], ...prev]);
      }
    } catch (dbErr) {
      console.warn("Exception al guardar post manual en Supabase, guardando local...");
      const localPost: ForumPost = {
        id: `post-${Date.now()}`,
        ...newPost,
        creado_en: new Date().toISOString()
      };
      setForumPosts(prev => [localPost, ...prev]);
    }
    
    // Reset Form
    setNewPostTitle('');
    setNewPostContent('');
    setIsCreatingPost(false);
  };

  const handleCreateAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentNombre.trim() || !newAgentNickname.trim() || !newAgentRol.trim()) return;

    const cleanNick = newAgentNickname.replace(/^@/, '').replace(/\s+/g, '');
    let finalRol = newAgentRol.trim();
    let finalSkills = newAgentSkills.trim();

    if (newAgentDept === 'sobtom') {
      if (!/sobtom/i.test(finalRol)) finalRol = `${finalRol} · Sobtom`;
      if (!/sobtom/i.test(finalSkills)) finalSkills = finalSkills ? `${finalSkills}, Sobtom AI` : 'Sobtom AI, Automatizaciones';
    }

    const newAgent: Agente = {
      id: crypto.randomUUID(),
      nombre: newAgentNombre.trim(),
      nickname: cleanNick,
      rol: finalRol,
      skills: finalSkills || 'IA para Negocios, Automatizaciones',
      avatar_url: newAgentAvatar || '/avatars/sobtom.png',
      estado_online: true,
      creado_en: new Date().toISOString()
    };

    try {
      await supabase.from('tj_agentes').insert([{
        id: newAgent.id,
        nombre: newAgent.nombre,
        nickname: newAgent.nickname,
        rol: newAgent.rol,
        skills: newAgent.skills,
        avatar_url: newAgent.avatar_url,
        estado_online: true
      }]);
    } catch (err) {
      console.warn("Agente agregado localmente:", err);
    }

    setAgentes(prev => [...prev, newAgent]);
    setIsCreatingAgent(false);
    setNewAgentNombre('');
    setNewAgentNickname('');
    setNewAgentRol('');
    setNewAgentSkills('');
    setNewAgentAvatar('/avatars/sobtom.png');

    await insertAndAddMessage({
      remitente_tipo: 'usuario',
      remitente_id: 'scheduler',
      texto: `🚀 **[NUEVA INCORPORACIÓN]** Bienvenido a la oficina **@${cleanNick}** (${newAgent.nombre}) en el departamento **${newAgentDept.toUpperCase()}**.`,
      canal: '#general'
    });
  };

  // Pre-procesamiento de alertas personalizadas de Markdown
  const preprocessAlerts = (text: string): string => {
    const calloutRegex = />\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\n((?:>\s*.*\n?)*)/gi;
    return text.replace(calloutRegex, (match, type, content) => {
      const cleanContent = content.split('\n')
        .map(line => line.replace(/^>\s?/, ''))
        .join('\n');
      
      const title = type.toUpperCase();
      let icon = 'ℹ️';
      if (title === 'TIP') icon = '💡';
      else if (title === 'WARNING') icon = '⚠️';
      else if (title === 'CAUTION') icon = '🛑';
      else if (title === 'IMPORTANT') icon = '⚡';
      
      const marked = (window as any).marked;
      const parsed = marked && marked.parse ? marked.parse(cleanContent) : cleanContent;
      
      return `<div class="p-4 rounded-xl my-4 border flex gap-3 ${
        type.toLowerCase() === 'note' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' :
        type.toLowerCase() === 'tip' ? 'bg-green-500/10 border-green-500/30 text-green-200' :
        type.toLowerCase() === 'important' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' :
        type.toLowerCase() === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-200' :
        'bg-red-500/10 border-red-500/30 text-red-200'
      }">
        <span class="text-xl flex-shrink-0">${icon}</span>
        <div class="flex-grow">
          <strong class="block mb-1 text-xs tracking-wider uppercase">${title}</strong>
          <div class="text-xs text-white/70">${parsed}</div>
        </div>
      </div>`;
    });
  };

  // Formatear markdown en HTML y preparar bloques Mermaid
  const renderMarkdown = (text: string) => {
    let rawHtml = preprocessAlerts(text);
    const marked = (window as any).marked;
    
    if (marked && marked.parse) {
      rawHtml = marked.parse(rawHtml);
    } else {
      rawHtml = rawHtml.replace(/\n/g, '<br>');
    }
    
    // Parsear HTML y convertir pre code.language-mermaid en div.mermaid-block
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    const codeBlocks = doc.querySelectorAll('pre code.language-mermaid');
    
    codeBlocks.forEach((codeBlock, idx) => {
      const rawMermaid = codeBlock.textContent || '';
      const preParent = codeBlock.parentElement;
      if (preParent) {
        const mermaidDiv = doc.createElement('div');
        mermaidDiv.className = 'mermaid-block mermaid p-4 bg-black/40 rounded-xl border border-white/10 my-6 overflow-x-auto flex justify-center text-xs text-white';
        mermaidDiv.id = `mermaid-svg-tj-${idx}`;
        mermaidDiv.textContent = rawMermaid;
        preParent.replaceWith(mermaidDiv);
      }
    });

    // Aplicar resaltados si hay búsqueda
    if (reportSearch.trim()) {
      const term = reportSearch.trim();
      const regex = new RegExp(`(${term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
      
      const walk = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let nextNode = walk.nextNode();
      while (nextNode) {
        textNodes.push(nextNode);
        nextNode = walk.nextNode();
      }
      
      textNodes.forEach(node => {
        const parent = node.parentNode as HTMLElement;
        if (parent && 
            parent.tagName !== 'CODE' && 
            parent.tagName !== 'PRE' && 
            !parent.classList.contains('mermaid') && 
            !parent.classList.contains('mermaid-block')) {
          const matches = node.nodeValue?.match(regex);
          if (matches) {
            const span = doc.createElement('span');
            span.innerHTML = (node.nodeValue || '').replace(regex, '<span class="bg-[#CCFF00]/30 text-[#CCFF00] px-1 rounded">$1</span>');
            parent.replaceChild(span, node);
            
            while (span.firstChild) {
              span.parentNode?.insertBefore(span.firstChild, span);
            }
            span.parentNode?.removeChild(span);
          }
        }
      });
    }
    
    return doc.body.innerHTML;
  };

  return (
    <div className="tj-glass tj-app relative isolate flex h-screen w-full text-white font-sans overflow-hidden text-[12px] lg:gap-3 lg:p-3">
      <CrmBackdrop />
      
      {/* SIDEBAR IZQUIERDA: AGENTES */}
      <aside className={`
        ${isSidebarCollapsed 
          ? 'w-16 static flex' 
          : 'w-64 absolute lg:static left-0 inset-y-0 z-40 flex shadow-2xl lg:shadow-none'
        } 
        flex-shrink-0 crm-sidebar tj-app-sidebar crm-anim-side flex-col transition-all duration-300
      `}>
        <div className="h-16 flex items-center justify-between px-3 border-b border-white/10">
          {!isSidebarCollapsed ? (
            <div className="flex items-center gap-2.5">
              <img src="/logo-tjo.jpg" className="w-8 h-8 rounded border border-[#CCFF00]/30 shadow-[0_0_10px_#CCFF0044]" alt="" />
              <span className="font-black italic uppercase">TJ<span className="text-[#CCFF00]">OFFICE</span></span>
            </div>
          ) : (
            <img src="/logo-tjo.jpg" className="w-8 h-8 rounded border border-[#CCFF00]/30 shadow-[0_0_10px_#CCFF0044] mx-auto" alt="" />
          )}
          <button 
            type="button"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="text-white/40 hover:text-white transition-colors p-1.5 rounded hover:bg-white/5"
            title={isSidebarCollapsed ? "Expandir" : "Contraer"}
          >
            {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>
        <div className="crm-stagger flex-1 overflow-y-auto p-3 space-y-2.5 scrollbar-hide">
          {!isSidebarCollapsed && (
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] font-bold text-white/40 tracking-widest uppercase">Especialistas IA</span>
              <button 
                type="button"
                onClick={() => setIsCreatingAgent(true)}
                className="text-[9px] text-[#CCFF00] hover:text-white flex items-center gap-1 font-bold tracking-wider transition-colors"
                title="Incorporar nuevo agente a un departamento"
              >
                <PlusCircle size={11} /> + AGENTE
              </button>
            </div>
          )}
          {agentes.map(a => (
            <div key={a.id} className={`flex items-center gap-3 ${isSidebarCollapsed ? 'justify-center p-1.5' : 'p-2.5'} rounded bg-white/5 border border-white/5 relative group/agent`}>
              <div className="relative cursor-pointer flex-shrink-0" onClick={() => handleOpenProfile(a)} title="Ver perfil del especialista">
                <img src={a.avatar_url} className="w-10 h-10 rounded bg-black border border-white/10 hover:border-[#CCFF00] transition-all object-cover" alt="" />
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
              </div>
              {!isSidebarCollapsed && (
                <>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[10px] truncate">@{a.nickname}</p>
                    <p className="text-[8px] text-white/40 truncate uppercase">{a.rol}</p>
                  </div>
                  <div className="flex items-center gap-1.5 opacity-40 group-hover/agent:opacity-100 transition-opacity">
                    {a.nickname.toLowerCase() === 'instaanalyst' && (
                      <button 
                        onClick={() => setShowInstagramModal(true)} 
                        className="text-lime-400 hover:text-white transition-colors"
                        title="Abrir Instagram Analytics Hub & API"
                      >
                        <Instagram size={11} />
                      </button>
                    )}
                    <button 
                      onClick={() => {
                        setResearchAgent(a.id);
                        setShowResearchModal(true);
                      }}
                      disabled={isResearching || isSending || isTyping !== null}
                      className="text-white hover:text-[#CCFF00] transition-colors disabled:opacity-30 disabled:hover:text-white/40"
                      title="Buscar en internet y publicar"
                    >
                      <Globe size={11} />
                    </button>
                    <button onClick={() => setEditingAgente(a)} className="text-white hover:text-[#CCFF00] transition-colors" title="Editar"><Edit3 size={11}/></button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-white/10 space-y-2 flex flex-col items-center">
          {isSidebarCollapsed ? (
            <>
              <button 
                onClick={() => setIsAutoActive(!isAutoActive)} 
                className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all ${isAutoActive ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_10px_#CCFF0044]' : 'bg-white/5 text-white/40 border-white/5'}`}
                title={isAutoActive ? "Desactivar agentes automáticos" : "Activar agentes automáticos"}
              >
                <Activity size={14} />
              </button>
              <button 
                onClick={() => setShowInstagramModal(true)} 
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-lime-500/30 bg-lime-500/10 text-lime-300 hover:bg-lime-500 hover:text-white transition-all shadow-[0_0_10px_rgba(204,255,0,0.2)]"
                title="Instagram Analytics & API"
              >
                <Instagram size={14} />
              </button>
              <button 
                onClick={() => setShowResearchModal(true)} 
                disabled={isResearching}
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500 hover:text-white transition-all disabled:opacity-50"
                title="Ronda de Investigación IA"
              >
                <Globe size={14} className={isResearching ? 'animate-spin' : ''} />
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setIsAutoActive(!isAutoActive)} className={`w-full py-3 rounded text-[10px] font-bold border transition-all ${isAutoActive ? 'bg-[#CCFF00] text-black border-[#CCFF00] shadow-[0_0_10px_#CCFF0044]' : 'bg-white/5 text-white/40'}`}>
                {isAutoActive ? 'AGENTS_ACTIVE' : 'ACTIVATE_AGENTS'}
              </button>
              <button 
                onClick={() => setShowInstagramModal(true)} 
                className="w-full py-2.5 rounded text-[10px] font-bold border border-lime-500/30 bg-gradient-to-r from-lime-600/20 via-emerald-600/20 to-emerald-600/20 text-lime-300 hover:text-white hover:border-lime-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(204,255,0,0.15)]"
              >
                <Instagram size={12} className="text-lime-400" />
                <span>Instagram API Hub</span>
              </button>
              <button 
                onClick={() => setShowResearchModal(true)} 
                disabled={isResearching}
                className="w-full py-3 rounded text-[10px] font-bold border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Globe size={11} className={isResearching ? 'animate-spin' : ''} />
                <span>{isResearching ? 'Investigando...' : 'Ronda de Investigación IA'}</span>
              </button>
            </>
          )}
        </div>
      </aside>

      {/* PANEL CENTRAL PRINCIPAL */}
      <main 
        onClick={() => {
          if (window.innerWidth < 1024 && !isSidebarCollapsed) {
            setIsSidebarCollapsed(true);
          }
        }}
        className="flex-1 flex flex-col tj-main-panel overflow-hidden relative"
      >
        <header className="h-14 md:h-16 flex items-center justify-between px-2.5 md:px-6 border-b border-white/10 bg-transparent sticky top-0 z-20">
          <div className="flex items-center gap-1.5 md:gap-3">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsSidebarCollapsed(!isSidebarCollapsed);
              }} 
              className="lg:hidden text-white/60 hover:text-white transition-colors p-1"
              title="Alternar barra lateral"
            >
              <Menu size={16}/>
            </button>
            <MessageSquare size={12} className="text-[#CCFF00] hidden md:inline" />
            <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Mainframe</span>
          </div>

          {/* NAVEGACIÓN PRINCIPAL UNIFICADA: CHAT | FORO | CRM INSTAGRAM | API HUB */}
          <div className="flex bg-white/5 rounded-xl p-1 border border-white/10 items-center gap-1 shadow-inner overflow-x-auto scrollbar-hide max-w-[72vw] sm:max-w-none shrink-0">
            <button 
              onClick={() => setActiveView('chat')} 
              className={`px-2.5 py-1.5 md:px-3.5 md:py-1.5 rounded-lg text-[8.5px] md:text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                activeView === 'chat' 
                  ? 'bg-[#CCFF00] text-black shadow-[0_0_12px_#CCFF0044]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>💬 CHAT</span>
            </button>

            <button 
              onClick={() => setActiveView('forum')} 
              className={`px-2.5 py-1.5 md:px-3.5 md:py-1.5 rounded-lg text-[8.5px] md:text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                activeView === 'forum' 
                  ? 'bg-[#CCFF00] text-black shadow-[0_0_12px_#CCFF0044]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>📈 FORO</span>
              <span className="hidden lg:inline text-[7.5px] opacity-70">TENDENCIAS</span>
            </button>

            <button 
              onClick={() => setActiveView('crm')} 
              className={`px-2.5 py-1.5 md:px-3.5 md:py-1.5 rounded-lg text-[8.5px] md:text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                activeView === 'crm' 
                  ? 'bg-[#CCFF00] text-black shadow-[0_0_12px_#CCFF0044]' 
                  : 'text-lime-300 hover:text-white hover:bg-lime-500/10'
              }`}
            >
              <span>🎯 CRM</span>
              <span className="hidden sm:inline">INSTAGRAM</span>
            </button>

            <button 
              onClick={() => setActiveView('office')} 
              className={`px-2.5 py-1.5 md:px-3.5 md:py-1.5 rounded-lg text-[8.5px] md:text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                activeView === 'office' 
                  ? 'bg-[#CCFF00] text-black shadow-[0_0_12px_#CCFF0044]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>🏢 OFICINA</span>
              <span className="hidden lg:inline text-[7.5px] opacity-70">3D</span>
            </button>

            <button 
              onClick={() => setActiveView('planner')} 
              className={`px-2.5 py-1.5 md:px-3.5 md:py-1.5 rounded-lg text-[8.5px] md:text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center gap-1.5 ${
                activeView === 'planner' 
                  ? 'bg-[#CCFF00] text-black shadow-[0_0_12px_#CCFF0044]' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>📋 TAREAS</span>
            </button>

            <button 
              onClick={() => setShowInstagramModal(true)} 
              className="px-2 py-1.5 md:px-2.5 md:py-1.5 rounded-lg text-[8px] md:text-[9px] font-bold tracking-wider uppercase transition-all text-white/50 hover:text-lime-300 hover:bg-white/5 flex items-center gap-1 border-l border-white/10 pl-2"
              title="Abrir configuración y analítica de Instagram Graph API"
            >
              <Instagram size={12} className="text-lime-400" />
              <span className="hidden md:inline">API</span>
            </button>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {/* Botón Estado / Configuración Gemini API */}
            <button
              onClick={() => {
                setTempGeminiKey(geminiApiKey);
                setGeminiTestStatus(null);
                setShowGeminiConfigModal(true);
              }}
              className={`px-2 py-1.5 md:px-2.5 md:py-1.5 rounded-lg text-[8px] md:text-[9px] font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 border ${
                geminiApiKey
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                  : 'bg-red-500/20 border-red-500/50 text-red-300 hover:bg-red-500/30 animate-pulse'
              }`}
              title={geminiApiKey ? "Gemini API Conectada (clic para ver/editar)" : "Configurar Gemini API Key (Requerido para IA en vivo)"}
            >
              <Zap size={11} className={geminiApiKey ? "text-emerald-400" : "text-red-400 animate-bounce"} />
              <span className="hidden sm:inline">{geminiApiKey ? "IA Conectada" : "Configurar IA"}</span>
            </button>

            <select
              value={geminiModel}
              onChange={(e) => setGeminiModel(e.target.value)}
              className="bg-white/5 border border-white/10 rounded px-1.5 py-1 md:px-2.5 md:py-1.5 text-[7.5px] md:text-[9px] font-bold text-white/70 hover:text-white outline-none focus:border-[#CCFF00]/40 tracking-wider cursor-pointer uppercase font-mono transition-all max-w-[80px] md:max-w-none"
              title="Seleccionar Modelo Gemini"
            >
              <option value="gemini-flash-latest" className="bg-[#0A0A0A]">Flash Latest</option>
              <option value="gemini-3.8-flash" className="bg-[#0A0A0A]">3.8 Flash</option>
              <option value="gemini-3.5-flash" className="bg-[#0A0A0A]">3.5 Flash</option>
              <option value="gemini-flash-lite-latest" className="bg-[#0A0A0A]">Flash Lite</option>
            </select>
            <button onClick={fetchData} className={`p-1.5 md:p-2 ${isSyncing ? 'animate-spin text-[#CCFF00]' : 'text-white/40'}`}><RefreshCw size={12}/></button>
            <button onClick={() => setIsVoiceEnabled(!isVoiceEnabled)} className={`p-1.5 md:p-2 rounded-full border ${isVoiceEnabled ? 'border-[#CCFF00] text-[#CCFF00]' : 'border-white/10 text-white/20'}`}><Activity size={12}/></button>
          </div>
        </header>
 
        {/* PANTALLA DE OPERACIONES: AGENTES TRABAJANDO (FULL SCREEN OVERLAY) */}
        {isResearching && (
          <div className="absolute inset-x-0 bottom-0 top-16 z-30 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 space-y-8 animate-in fade-in duration-300 select-none">
            {/* Cabecera de la Pantalla */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[9px] font-black uppercase tracking-[0.2em] animate-pulse">
                <Globe size={10} className="animate-spin text-[#CCFF00]" />
                <span>Búsqueda en Internet Activa</span>
              </div>
              <h2 className="text-lg md:text-xl font-black tracking-wider text-white">SALA DE OPERACIONES DE AGENTES</h2>
              <p className="text-[10px] text-white/50 max-w-sm mx-auto">
                Los especialistas de TJ FITLAB están investigando en la web y redactando sus conclusiones para el foro.
              </p>
            </div>

            {/* Visualizador de Agentes */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 w-full max-w-4xl px-4">
              {agentes.map(a => {
                const isCurrent = researchStatus.includes(`@${a.nickname}`);
                const isCompleted = (() => {
                  if (researchAgent !== 'all') {
                    if (researchProgress === 100) return a.id === researchAgent || a.nickname === researchAgent;
                    return false;
                  }
                  if (researchProgress === 100) return true;
                  const currentIndex = agentes.findIndex(ag => researchStatus.includes(`@${ag.nickname}`));
                  if (currentIndex === -1) return false;
                  const myIndex = agentes.findIndex(ag => ag.id === a.id);
                  return myIndex < currentIndex;
                })();
                const isInactiveInSingle = researchAgent !== 'all' && (a.id !== researchAgent && a.nickname !== researchAgent);
                
                return (
                  <div 
                    key={a.id} 
                    className={`p-4 rounded-xl border flex flex-col items-center text-center space-y-3 transition-all duration-500 ${
                      isCurrent 
                        ? 'border-[#CCFF00] bg-[#CCFF00]/5 shadow-[0_0_20px_#CCFF0015] scale-105' 
                        : isCompleted
                          ? 'border-emerald-500/40 bg-emerald-500/5 opacity-70'
                          : isInactiveInSingle
                            ? 'border-white/5 bg-white/[0.01] opacity-20'
                            : 'border-white/5 bg-white/[0.02] opacity-40'
                    }`}
                  >
                    <div className="relative">
                      <img src={a.avatar_url} className={`w-12 h-12 rounded bg-black border ${isCurrent ? 'border-[#CCFF00] shadow-[0_0_15px_#CCFF0033]' : 'border-white/10'}`} alt="" />
                      {isCurrent && (
                        <div className="absolute inset-0 rounded border-2 border-[#CCFF00] animate-ping opacity-75"></div>
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-[10px] text-white">@{a.nickname}</p>
                      <p className="text-[8px] text-white/40 uppercase font-medium">{a.rol}</p>
                    </div>
                    
                    <div className="text-[9px] font-bold">
                      {isCurrent ? (
                        <span className="text-[#CCFF00] animate-pulse flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-ping" />
                          Buscando...
                        </span>
                      ) : isCompleted ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          ✅ Listo
                        </span>
                      ) : (
                        <span className="text-white/20">⏳ Espera</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Barra de Carga */}
            <div className="w-full max-w-xl space-y-2 px-4">
              <div className="flex justify-between items-center text-[10px] font-bold text-white/60">
                <span className="text-[#CCFF00]/90 font-mono tracking-wider uppercase">{researchStatus}</span>
                <span className="font-mono text-white/80">{researchProgress}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden border border-white/5 p-0.5">
                <div className="bg-[#CCFF00] h-1.5 transition-all duration-500 rounded-full shadow-[0_0_10px_#CCFF0088]" style={{ width: `${researchProgress}%` }}></div>
              </div>
            </div>

            {/* Consola de Logs */}
            <div className="w-full max-w-xl bg-black border border-white/10 rounded-lg p-4 h-28 font-mono text-[9px] text-[#CCFF00]/70 overflow-hidden relative shadow-inner">
              <div className="absolute top-2 right-2 flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/70" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/70" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/70" />
              </div>
              <div className="space-y-1 overflow-y-auto h-full scrollbar-hide select-text">
                <p className="text-white/40">&gt; npm run agents:search --topic="{researchTopic || 'default'}" --agent="{researchAgent}"</p>
                <p className="text-emerald-400">&gt; Conexión de red establecida con éxito. API key activa.</p>
                {researchAgent !== 'all' ? (
                  <>
                    <p>&gt; [SYS] Inicializando agente especializado: @{agentes.find(a => a.id === researchAgent || a.nickname === researchAgent)?.nickname}...</p>
                    <p>&gt; [SYS] Buscando en internet y analizando fuentes de información de 2026...</p>
                    {researchProgress === 100 && (
                      <p className="text-white font-bold animate-pulse">&gt; [SUCCESS] Análisis finalizado e insertado en el foro con referencias.</p>
                    )}
                  </>
                ) : (
                  <>
                    {researchProgress >= 0 && <p>&gt; [SYS] Inicializando sistema de agentes cognitivos...</p>}
                    {researchProgress >= 10 && <p>&gt; [SYS] @Programador ha iniciado búsqueda de IoT wearables y sensores...</p>}
                    {researchProgress >= 20 && <p className="text-emerald-300">&gt; [OK] @Programador ha publicado su informe: "Tecnología en Gimnasios 2026"</p>}
                    {researchProgress >= 40 && <p>&gt; [SYS] @CommunityManager ha iniciado búsqueda de hashtags de TikTok e Instagram...</p>}
                    {researchProgress >= 50 && <p className="text-emerald-300">&gt; [OK] @CommunityManager ha publicado su informe sobre tendencias virales.</p>}
                    {researchProgress >= 60 && <p>&gt; [SYS] @Legal ha iniciado búsqueda de regulaciones biométricas...</p>}
                    {researchProgress >= 70 && <p className="text-[#CCFF00]">&gt; [OK] @Legal ha publicado su informe sobre privacidad de datos en fitness.</p>}
                    {researchProgress >= 80 && <p>&gt; [SYS] @Data ha iniciado análisis de mercado de competiciones HYROX y Pilates...</p>}
                    {researchProgress >= 90 && <p className="text-emerald-300">&gt; [OK] @Data ha publicado su informe de cuota de mercado.</p>}
                    {researchProgress >= 98 && <p>&gt; [SYS] @Strategist ha iniciado planificación de operaciones boutique...</p>}
                    {researchProgress === 100 && (
                      <p className="text-white font-bold animate-pulse">&gt; [SUCCESS] Ronda completada. Sincronizando base de datos Supabase...</p>
                    )}
                  </>
                )}
                <div className="inline-block w-1.5 h-3 bg-[#CCFF00] animate-pulse ml-1 align-middle"></div>
              </div>
            </div>
          </div>
        )}
 
        {/* CONTENIDO INTERNO EN BASE A LA VISTA */}
        <div key={activeView} className="tj-view flex-1 min-h-0 flex flex-col">
        {activeView === 'office' ? (
          <div className="tj-raw contents">
          <Office3D
            agentes={agentes}
            mensajes={mensajes}
            typingNickname={isTyping}
            isSending={isSending}
            onSend={(agent, text) => sendChatText(`@${agent.nickname} ${text}`)}
          />
          </div>
        ) : activeView === 'crm' ? (
          <InstagramCRMView 
            onAskBot={(question) => {
              setInputText(question);
              setActiveView('chat');
            }}
          />
        ) : activeView === 'chat' ? (
          // CONTENIDO CHAT DE AGENTES (VISTA ORIGINAL)
          <>
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-2.5 md:p-8 space-y-4 scrollbar-hide">
              {mensajes.map(m => (
                <div key={m.id} className={`flex gap-3 max-w-3xl mx-auto animate-in items-start ${m.remitente_tipo === 'agente' ? 'bg-white/5 border border-white/5 p-4 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,.06)]' : 'px-4'}`}>
                  <img 
                    src={m.remitente_tipo === 'agente' ? (agentes.find(a => a.id === m.remitente_id)?.avatar_url || '/avatars/programador.png') : '/avatars/jefe.png'} 
                    onClick={() => {
                      if (m.remitente_tipo === 'agente') {
                        const ag = agentes.find(a => a.id === m.remitente_id);
                        if (ag) handleOpenProfile(ag);
                      } else {
                        handleOpenJefeProfile();
                      }
                    }}
                    className="w-8 h-8 rounded bg-black border border-white/10 cursor-pointer hover:border-[#CCFF00] transition-all object-cover flex-shrink-0" 
                    title="Ver perfil"
                    alt="" 
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-[9px] font-bold uppercase mb-1 ${m.remitente_tipo === 'agente' ? 'text-[#CCFF00]' : 'text-white/45'}`}>{m.remitente_tipo === 'agente' ? agentes.find(a => a.id === m.remitente_id)?.nombre : 'Jefe'}</p>
                    <p className={`text-[12px] leading-relaxed break-words ${m.remitente_tipo === 'agente' ? 'text-white/85' : 'text-white/80'}`}>{m.texto}</p>
                    {m.texto.toLowerCase().includes('foro') && (
                      <button
                        onClick={() => {
                          setActiveView('forum');
                          setForumActiveTab('discussion');
                        }}
                        className="mt-2.5 px-3 py-1.5 rounded-lg bg-[#CCFF00]/10 hover:bg-[#CCFF00] text-[#CCFF00] hover:text-black border border-[#CCFF00]/30 text-[8.5px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_8px_#CCFF0022]"
                      >
                        <Globe size={11} />
                        <span>Ver artículo publicado en el Foro &rarr;</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3 max-w-3xl mx-auto items-start">
                  <div className="w-8 h-8 rounded bg-[#CCFF00] text-black flex items-center justify-center text-[10px] font-black shadow-[0_0_10px_#CCFF0044] animate-pulse flex-shrink-0">
                    AI
                  </div>
                  <div className="flex-1 p-3.5 rounded-lg bg-white/5 border border-white/5 animate-pulse text-[12px] text-white/50">
                    Redactando respuesta...
                  </div>
                </div>
              )}
            </div>

            <div className="p-2.5 md:p-6 bg-transparent border-t border-white/10">
               <form onSubmit={handleSend} className="max-w-2xl mx-auto relative">
                {/* SUGERENCIAS DE MENCIÓN (@) */}
                {showMentionSuggestions && filteredSuggestions.length > 0 && (
                  <div className="absolute bottom-full left-0 mb-2 w-64 bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-30 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="p-2 border-b border-white/5 bg-white/[0.02]">
                      <span className="text-[8px] text-white/30 font-bold uppercase tracking-wider block">Mencionar Especialista</span>
                    </div>
                    <div className="max-h-48 overflow-y-auto scrollbar-hide divide-y divide-white/5">
                      {filteredSuggestions.map(a => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => handleSelectMention(a.nickname)}
                          className="w-full px-3 py-2 flex items-center gap-3.5 hover:bg-[#CCFF00]/5 text-left transition-all group animate-all"
                        >
                          <img src={a.avatar_url} className="w-6 h-6 rounded bg-black border border-white/10 group-hover:border-[#CCFF00] object-cover flex-shrink-0" alt="" />
                          <div className="min-w-0 flex-grow">
                            <p className="text-[10px] font-bold text-white group-hover:text-[#CCFF00]">@{a.nickname}</p>
                            <p className="text-[8px] text-white/40 uppercase font-mono tracking-wide truncate">{a.rol}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <input 
                  type="text" 
                  ref={inputRef}
                  value={inputText} 
                  onChange={handleInputChange} 
                  placeholder="Escribe tu mensaje... Usa @ para mencionar a un especialista" 
                  disabled={isSending} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 md:py-3.5 pl-4 pr-12 text-base md:text-[12px] text-white focus:border-[#CCFF00]/50 outline-none transition-all" 
                />
                <button type="submit" disabled={!inputText.trim() || isSending} className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#CCFF00] text-black flex items-center justify-center transition-all"><Send size={14}/></button>
              </form>
            </div>
          </>
        ) : activeView === 'forum' ? (
          // CONTENIDO DEL FORO DE TENDENCIAS (NUEVA INTEGRACIÓN)
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scrollbar-hide">
            {/* SUB-MENU TABS DEL FORO */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
              <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/10">
                <button 
                  onClick={() => setForumActiveTab('trends')} 
                  className={`px-3 py-2 rounded-md text-[9px] font-bold tracking-widest uppercase transition-all ${forumActiveTab === 'trends' ? 'bg-[#CCFF00] text-black shadow-[0_0_8px_#CCFF0022]' : 'text-white/60 hover:text-white'}`}
                >
                  📈 Tendencias 2026
                </button>
                <button 
                  onClick={() => setForumActiveTab('proposal')} 
                  className={`px-3 py-2 rounded-md text-[9px] font-bold tracking-widest uppercase transition-all ${forumActiveTab === 'proposal' ? 'bg-[#CCFF00] text-black shadow-[0_0_8px_#CCFF0022]' : 'text-white/60 hover:text-white'}`}
                >
                  🎯 Adaptación TJ
                </button>
                <button 
                  onClick={() => setForumActiveTab('discussion')} 
                  className={`px-3 py-2 rounded-md text-[9px] font-bold tracking-widest uppercase transition-all ${forumActiveTab === 'discussion' ? 'bg-[#CCFF00] text-black shadow-[0_0_8px_#CCFF0022]' : 'text-white/60 hover:text-white'}`}
                >
                  👥 Foro Discusión
                </button>
              </div>

              {/* ACCIONES Y BUSCADOR */}
              {forumActiveTab !== 'discussion' ? (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-grow sm:w-60">
                    <input 
                      type="text" 
                      value={reportSearch}
                      onChange={(e) => setReportSearch(e.target.value)}
                      placeholder="Buscar en el informe..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-3 pr-8 text-[10px] text-white focus:outline-none focus:border-[#CCFF00]/40"
                    />
                    <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" />
                  </div>
                  <button 
                    onClick={() => window.print()} 
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white transition-all"
                    title="Imprimir / Exportar a PDF"
                  >
                    <Printer size={12} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setShowResearchModal(true)}
                    disabled={isResearching}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[9px] tracking-wider uppercase transition-all shadow-[0_0_10px_#6366F133] disabled:opacity-50"
                  >
                    <Globe size={12} className={isResearching ? 'animate-spin' : ''} />
                    <span>{isResearching ? 'Investigando...' : 'Ronda de Investigación IA'}</span>
                  </button>
                  <button 
                    onClick={() => {
                      setIsCreatingPost(true);
                      if (agentes.length > 0) {
                        setNewPostAuthor(agentes[0].id);
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#CCFF00] text-black font-bold text-[9px] tracking-wider uppercase hover:bg-white transition-all shadow-[0_0_10px_#CCFF0022]"
                  >
                    <PlusCircle size={12} />
                    <span>Publicar Tendencia</span>
                  </button>
                </div>
              )}
            </div>

            {/* VISTA DEL INFORME O FEED DEL FORO */}
            {forumActiveTab !== 'discussion' ? (
              <div className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-6 md:p-10 shadow-2xl relative">
                <div 
                  className="prose prose-invert max-w-none text-white/80 text-[12px] leading-relaxed markdown-body"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(reportMarkdown) }}
                />
              </div>
            ) : selectedPost ? (
              // VISTA DETALLADA DEL ARTÍCULO EXPANDIDO
              <div className="max-w-4xl mx-auto space-y-6 animate-in">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-white/80 hover:text-[#CCFF00] transition-all text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5"
                >
                  &larr; Volver al Foro
                </button>
                
                <div className="p-6 md:p-10 rounded-2xl bg-[#090909] border border-white/10 shadow-2xl space-y-6">
                  {/* CABECERA DEL ARTÍCULO */}
                  <div className="flex gap-4 items-start border-b border-white/5 pb-6">
                    <img 
                      src={
                        agentes.find(a => selectedPost.autor_nombre.toLowerCase().includes(a.nombre.toLowerCase()) || selectedPost.autor_nombre.toLowerCase().includes(a.nickname.toLowerCase()))?.avatar_url || 
                        '/avatars/jefe.png'
                      } 
                      onClick={() => {
                        const ag = agentes.find(a => selectedPost.autor_nombre.toLowerCase().includes(a.nombre.toLowerCase()) || selectedPost.autor_nombre.toLowerCase().includes(a.nickname.toLowerCase()));
                        if (ag) handleOpenProfile(ag);
                        else handleOpenJefeProfile();
                      }}
                      className="w-12 h-12 rounded bg-black border border-white/10 shadow-[0_0_10px_#CCFF0011] flex-shrink-0 cursor-pointer hover:border-[#CCFF00] transition-all object-cover" 
                      title="Ver perfil"
                      alt="" 
                    />
                    <div className="min-w-0">
                      <h2 className="text-base md:text-lg font-black text-[#CCFF00] leading-tight">{selectedPost.titulo}</h2>
                      <p className="text-[9px] text-white/40 font-bold uppercase tracking-wider mt-2">
                        Por: {selectedPost.autor_nombre} — <span className="text-[#CCFF00]/75">{selectedPost.autor_rol}</span>
                      </p>
                      <p className="text-[8px] text-white/30 mt-0.5">Publicado: {new Date(selectedPost.creado_en).toLocaleString()}</p>
                    </div>
                  </div>

                  {/* DISEÑO EN DOS COLUMNAS */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* COLUMNA IZQUIERDA (2/3): CUERPO DEL ARTÍCULO */}
                    <div className="lg:col-span-2 space-y-6 min-w-0">
                      <div 
                        className="prose prose-invert max-w-none text-white/80 text-[12px] leading-relaxed markdown-body"
                        dangerouslySetInnerHTML={{ 
                          __html: (window as any).marked && (window as any).marked.parse 
                            ? (window as any).marked.parse(selectedPost.contenido) 
                            : selectedPost.contenido 
                        }}
                      />
                    </div>

                    {/* COLUMNA DERECHA (1/3): FICHA TÉCNICA, ENLACES Y ESTADÍSTICAS */}
                    <div className="space-y-6">
                      {/* 🤖 FICHA DEL AGENTE */}
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                        <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">Investigador</p>
                        <div className="flex items-center gap-3">
                          <img 
                            src={
                              agentes.find(a => selectedPost.autor_nombre.toLowerCase().includes(a.nombre.toLowerCase()) || selectedPost.autor_nombre.toLowerCase().includes(a.nickname.toLowerCase()))?.avatar_url || 
                              '/avatars/jefe.png'
                            } 
                            onClick={() => {
                              const ag = agentes.find(a => selectedPost.autor_nombre.toLowerCase().includes(a.nombre.toLowerCase()) || selectedPost.autor_nombre.toLowerCase().includes(a.nickname.toLowerCase()));
                              if (ag) handleOpenProfile(ag);
                              else handleOpenJefeProfile();
                            }}
                            className="w-9 h-9 rounded bg-black border border-white/10 flex-shrink-0 cursor-pointer hover:border-[#CCFF00] transition-all object-cover" 
                            title="Ver perfil"
                            alt="" 
                          />
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-white truncate">{selectedPost.autor_nombre.split('(')[0].trim()}</p>
                            <p className="text-[8px] text-[#CCFF00] uppercase font-bold tracking-wider truncate">{selectedPost.autor_rol}</p>
                          </div>
                        </div>
                        {/* Habilidades del Agente */}
                        {(() => {
                          const ag = agentes.find(a => selectedPost.autor_nombre.toLowerCase().includes(a.nombre.toLowerCase()) || selectedPost.autor_nombre.toLowerCase().includes(a.nickname.toLowerCase()));
                          if (ag && ag.skills) {
                            return (
                              <div className="pt-2.5 border-t border-white/5">
                                <p className="text-[7px] text-white/40 uppercase tracking-wider mb-1.5">Habilidades:</p>
                                <div className="flex flex-wrap gap-1">
                                  {ag.skills.split(',').map((skill, index) => (
                                    <span key={index} className="text-[7px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">{skill.trim()}</span>
                                  ))}
                                </div>
                              </div>
                            );
                          }
                          return null;
                        })()}
                      </div>

                      {/* 🌐 ENLACES DE REFERENCIA EXTRACTOR */}
                      {(() => {
                        const urls = extractUrls(selectedPost.contenido);
                        if (urls.length > 0) {
                          return (
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                              <p className="text-[8px] font-bold text-[#CCFF00]/80 uppercase tracking-widest">
                                🔗 Enlaces de Consulta
                              </p>
                              <div className="space-y-1.5">
                                {urls.map((url, index) => {
                                  let label = url.replace(/https?:\/\/(www\.)?/, '').split('/')[0];
                                  if (label.length > 25) label = label.substring(0, 22) + '...';
                                  return (
                                    <a 
                                      key={index} 
                                      href={url} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      className="flex items-center justify-between p-2 rounded bg-[#CCFF00]/5 border border-[#CCFF00]/10 hover:border-[#CCFF00]/40 text-[#CCFF00] hover:text-white transition-all text-[9px] group"
                                    >
                                      <span className="truncate font-semibold">{label}</span>
                                      <span className="text-[7px] opacity-65 group-hover:opacity-100">&nearr;</span>
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })()}

                      {/* 📊 TARJETAS DE ESTADÍSTICAS EXTRAÍDAS */}
                      {(() => {
                        const stats = extractStats(selectedPost.contenido);
                        if (stats.length > 0) {
                          return (
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                              <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">
                                📊 Estadísticas del Post
                              </p>
                              <div className="space-y-2">
                                {stats.map((stat, index) => (
                                  <div key={index} className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[9px] text-white/70 leading-snug">
                                    <div className="font-bold text-[#CCFF00] mb-0.5 text-[8px] uppercase tracking-wider">Dato #{index+1}</div>
                                    {stat}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-3xl mx-auto animate-in">
                {forumPosts.map(post => {
                  // Resolver avatar del agente
                  const cleanName = post.autor_nombre.split('(')[0].trim().replace('@', '');
                  const agent = agentes.find(a => a.nickname.toLowerCase() === cleanName.toLowerCase() || a.nombre.toLowerCase() === cleanName.toLowerCase());
                  const avatar = agent?.avatar_url || '/avatars/jefe.png';
                  
                  return (
                    <div 
                      key={post.id} 
                      onClick={() => setSelectedPost(post)}
                      className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[#CCFF00]/30 transition-all flex gap-4 animate-in hover:bg-white/[0.02] cursor-pointer group items-center"
                    >
                      <img 
                        src={avatar} 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (agent) handleOpenProfile(agent);
                          else handleOpenJefeProfile();
                        }}
                        className="w-12 h-12 rounded bg-black flex-shrink-0 border border-white/10 cursor-pointer hover:border-[#CCFF00] transition-all object-cover" 
                        title="Ver perfil"
                        alt="" 
                      />
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <h3 className="font-bold text-[13px] text-white group-hover:text-[#CCFF00] transition-all truncate">{post.titulo}</h3>
                          <span className="text-[8px] text-white/40 flex-shrink-0">{new Date(post.creado_en).toLocaleDateString()}</span>
                        </div>
                        <p className="text-[8px] text-white/30 font-bold uppercase tracking-wider mb-2">
                          Por: {post.autor_nombre} — <span className="text-[#CCFF00]/60">{post.autor_rol}</span>
                        </p>
                        <p className="text-[11px] text-white/60 leading-relaxed line-clamp-2 mb-3">
                          {post.contenido.replace(/[#*`_\[\]\(\)]/g, '').substring(0, 160)}...
                        </p>
                        <span className="text-[9px] font-black text-[#CCFF00] uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-all">
                          Leer artículo completo &rarr;
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          // NUEVA SECCIÓN: PLANIFICADOR DE TAREAS E INTEGRACIONES
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide text-white">
            {/* CABECERA SECCIÓN TAREAS */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
              <div>
                <h1 className="text-lg md:text-xl font-black text-[#CCFF00] tracking-tight uppercase">Planificador & Integraciones</h1>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Control de tareas, checklists de agentes y sincronización con Google</p>
              </div>
            </div>

            {/* DISEÑO DOS COLUMNAS */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* COLUMNA IZQUIERDA (7 COLUMNAS): GESTIÓN DE TAREAS */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* FORMULARIO: CREAR NUEVA TAREA */}
                <div className="p-5 rounded-2xl bg-[#090909] border border-white/10 space-y-4">
                  <h3 className="text-[10px] font-black text-[#CCFF00] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]"></span>
                    Asignar Nueva Tarea a Agente
                  </h3>

                  <div className="space-y-3.5">
                    <div>
                      <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Título de la Tarea</label>
                      <input 
                        type="text" 
                        value={taskTitle} 
                        onChange={(e) => setTaskTitle(e.target.value)} 
                        placeholder="Ej: Redactar plan de longevidad, Diseñar mockup de rutina..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Agente Asignado</label>
                        <select 
                          value={taskAgent}
                          onChange={(e) => setTaskAgent(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none"
                        >
                          <option value="all" className="bg-[#0A0A0A]">Todos los agentes</option>
                          {agentes.map(a => (
                            <option key={a.id} value={a.id} className="bg-[#0A0A0A]">@{a.nickname} ({a.rol})</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Fecha y Hora Límite</label>
                        <input 
                          type="datetime-local" 
                          value={taskDueDate} 
                          onChange={(e) => setTaskDueDate(e.target.value)} 
                          className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none uppercase font-mono"
                        />
                      </div>
                    </div>

                    {/* CHECKLIST ITEMS */}
                    <div>
                      <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Sub-Tareas / Checklist</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          value={taskChecklistText} 
                          onChange={(e) => setTaskChecklistText(e.target.value)} 
                          placeholder="Añadir ítem del checklist..."
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              if (taskChecklistText.trim()) {
                                setTaskChecklistItems(prev => [...prev, { id: `item-${Date.now()}`, texto: taskChecklistText.trim(), completado: false }]);
                                setTaskChecklistText('');
                              }
                            }
                          }}
                          className="flex-grow bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            if (taskChecklistText.trim()) {
                              setTaskChecklistItems(prev => [...prev, { id: `item-${Date.now()}`, texto: taskChecklistText.trim(), completado: false }]);
                              setTaskChecklistText('');
                            }
                          }}
                          className="px-4 rounded-lg bg-[#CCFF00] text-black text-[10px] font-black uppercase font-mono"
                        >
                          +
                        </button>
                      </div>

                      {/* Lista de items creados */}
                      {taskChecklistItems.length > 0 && (
                        <div className="mt-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1.5">
                          {taskChecklistItems.map((item, idx) => (
                            <div key={item.id} className="flex justify-between items-center text-[10px] font-mono text-white/70">
                              <span>{idx + 1}. {item.texto}</span>
                              <button 
                                type="button" 
                                onClick={() => setTaskChecklistItems(prev => prev.filter(i => i.id !== item.id))} 
                                className="text-red-500 hover:text-red-400 font-bold ml-2"
                              >
                                Eliminar
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button 
                      type="button"
                      onClick={async () => {
                        if (!taskTitle.trim() || !taskDueDate) {
                          alert("Por favor completa el título y la fecha límite de la tarea.");
                          return;
                        }
                        
                        const newTask = {
                          id: `task-${Date.now()}`,
                          titulo: taskTitle.trim(),
                          agenteId: taskAgent,
                          fechaLimite: new Date(taskDueDate).toISOString(),
                          completada: false,
                          checklist: taskChecklistItems,
                          creadoEn: new Date().toISOString()
                        };

                        setTasks(prev => [newTask, ...prev]);

                        const agentObj = agentes.find(a => a.id === taskAgent);
                        const agentName = agentObj ? `@${agentObj.nickname}` : 'Todos';
                        await insertAndAddMessage({
                          remitente_tipo: 'usuario',
                          remitente_id: 'scheduler',
                          texto: `📋 **[NUEVA TAREA]** asignada a **${agentName}**: "${taskTitle.trim()}". Límite: ${new Date(taskDueDate).toLocaleString()}`,
                          canal: '#general'
                        });

                        if (googleConnected && n8nCalendarWebhook) {
                          try {
                            await fetch(n8nCalendarWebhook, {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                action: 'create_event',
                                title: taskTitle.trim(),
                                dueDate: taskDueDate,
                                assignedTo: agentName,
                                checklist: taskChecklistItems.map(i => i.texto)
                              })
                            });
                          } catch (err) {
                            console.error("Error enviando webhook Calendar:", err);
                          }
                        }

                        setTaskTitle('');
                        setTaskAgent('all');
                        setTaskDueDate('');
                        setTaskChecklistItems([]);
                      }}
                      className="w-full bg-[#CCFF00] text-black font-black py-3 rounded-lg text-[10px] tracking-widest hover:bg-[#b5e000] transition-all uppercase flex items-center justify-center gap-1"
                    >
                      Añadir y Asignar Tarea
                    </button>
                  </div>
                </div>

                {/* LISTA DE TAREAS ACTIVAS */}
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">Tareas Asignadas ({tasks.filter(t => !t.completada).length})</h3>
                  
                  <div className="space-y-3.5">
                    {tasks.map(task => {
                      const agentObj = agentes.find(a => a.id === task.agenteId);
                      const agentName = agentObj ? `@${agentObj.nickname}` : 'Todos';
                      const totalItems = task.checklist.length;
                      const doneItems = task.checklist.filter(i => i.completado).length;
                      const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : (task.completada ? 100 : 0);

                      return (
                        <div key={task.id} className={`p-4 rounded-xl border transition-all ${task.completada ? 'bg-white/[0.02] border-white/5 opacity-55' : 'bg-[#090909] border-white/10'}`}>
                          <div className="flex justify-between items-start gap-4">
                            <div className="min-w-0">
                              <h4 className={`text-[12px] font-bold ${task.completada ? 'line-through text-white/40' : 'text-white'}`}>{task.titulo}</h4>
                              <p className="text-[8px] text-white/40 font-mono mt-1 uppercase">
                                Asignado a: <span className="text-[#CCFF00] font-bold">{agentName}</span> &bull; Límite: {new Date(task.fechaLimite).toLocaleString()}
                              </p>
                            </div>
                            <button 
                              onClick={() => {
                                setTasks(prev => prev.map(t => {
                                  if (t.id === task.id) {
                                    return { ...t, completada: !t.completada };
                                  }
                                  return t;
                                }));
                              }}
                              className={`px-2.5 py-1 rounded text-[8px] font-black uppercase transition-all ${task.completada ? 'bg-white/10 text-white/50' : 'bg-[#CCFF00]/10 text-[#CCFF00] hover:bg-[#CCFF00] hover:text-black'}`}
                            >
                              {task.completada ? 'Reabrir' : 'Completar'}
                            </button>
                          </div>

                          {totalItems > 0 && (
                            <div className="mt-3.5 pt-3.5 border-t border-white/5 space-y-2">
                              <div className="flex justify-between text-[8px] text-white/40 font-mono">
                                <span>CHECKLIST SUB-TAREAS ({doneItems}/{totalItems})</span>
                                <span>{pct}%</span>
                              </div>
                              
                              <div className="space-y-1.5">
                                {task.checklist.map(item => (
                                  <label key={item.id} className="flex items-center gap-2.5 text-[10px] text-white/80 cursor-pointer select-none">
                                    <input 
                                      type="checkbox"
                                      checked={item.completado}
                                      disabled={task.completada}
                                      onChange={() => {
                                        setTasks(prev => prev.map(t => {
                                          if (t.id === task.id) {
                                            const newChecklist = t.checklist.map(i => {
                                              if (i.id === item.id) return { ...i, completado: !i.completado };
                                              return i;
                                            });
                                            return { ...t, checklist: newChecklist };
                                          }
                                          return t;
                                        }));
                                      }}
                                      className="rounded border-white/20 bg-white/5 text-[#CCFF00] focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-[#CCFF00]"
                                    />
                                    <span className={item.completado ? 'line-through text-white/30' : ''}>{item.texto}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="mt-3.5 h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
                            <div 
                              className={`h-full transition-all duration-300 rounded-full ${task.completada ? 'bg-white/20' : 'bg-[#CCFF00]'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="mt-2.5 flex justify-end">
                            <button 
                              onClick={() => setTasks(prev => prev.filter(t => t.id !== task.id))}
                              className="text-[8px] font-bold text-red-500/50 hover:text-red-500 uppercase tracking-widest transition-colors"
                            >
                              Eliminar registro
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {tasks.length === 0 && (
                      <p className="text-center text-white/40 italic py-8 text-[11px]">No hay tareas programadas actualmente.</p>
                    )}
                  </div>
                </div>

              </div>

              {/* COLUMNA DERECHA (5 COLUMNAS): MENSAJES PROGRAMADOS E INTEGRACIONES */}
              <div className="lg:col-span-5 space-y-6">

                {/* PLANIFICADOR DE MENSAJES */}
                <div className="p-5 rounded-2xl bg-[#090909] border border-white/10 space-y-4">
                  <h3 className="text-[10px] font-black text-[#CCFF00] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]"></span>
                    Dejar Mensaje Programado
                  </h3>

                  <div className="space-y-3.5">
                    <div>
                      <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Contenido del Mensaje</label>
                      <textarea 
                        value={schedText} 
                        onChange={(e) => setSchedText(e.target.value)} 
                        placeholder="Mensaje automático que se enviará al chat..."
                        rows={2}
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div>
                        <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Dirigido a</label>
                        <select 
                          value={schedAgent}
                          onChange={(e) => setSchedAgent(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none"
                        >
                          <option value="all" className="bg-[#0A0A0A]">Todos (General)</option>
                          {agentes.map(a => (
                            <option key={a.id} value={a.id} className="bg-[#0A0A0A]">@{a.nickname}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Fecha y Hora de Envío</label>
                        <input 
                          type="datetime-local" 
                          value={schedDate} 
                          onChange={(e) => setSchedDate(e.target.value)} 
                          className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-[11px] text-white focus:border-[#CCFF00]/40 outline-none uppercase font-mono"
                        />
                      </div>
                    </div>

                    <button 
                      type="button"
                      onClick={() => {
                        if (!schedText.trim() || !schedDate) {
                          alert("Por favor completa el mensaje y la fecha/hora de envío.");
                          return;
                        }

                        const newMsg = {
                          id: `msg-${Date.now()}`,
                          texto: schedText.trim(),
                          agenteId: schedAgent,
                          fechaEnvio: new Date(schedDate).toISOString(),
                          enviado: false
                        };

                        setScheduledMsgs(prev => [newMsg, ...prev]);

                        setSchedText('');
                        setSchedAgent('all');
                        setSchedDate('');
                      }}
                      className="w-full bg-white/10 border border-white/10 text-white font-black py-3 rounded-lg text-[10px] tracking-widest hover:bg-white/20 transition-all uppercase"
                    >
                      Programar Envío en Chat
                    </button>
                  </div>

                  {/* LISTADO DE PENDIENTES */}
                  {scheduledMsgs.filter(m => !m.enviado).length > 0 && (
                    <div className="space-y-2 pt-3.5 border-t border-white/5">
                      <p className="text-[8px] text-white/40 font-bold uppercase tracking-widest mb-2">Envíos Pendientes</p>
                      <div className="space-y-2">
                        {scheduledMsgs.filter(m => !m.enviado).map(m => {
                          const agentObj = agentes.find(a => a.id === m.agenteId);
                          const agentName = agentObj ? `@${agentObj.nickname}` : 'Todos';
                          return (
                            <div key={m.id} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex justify-between items-start gap-2.5">
                              <div className="min-w-0">
                                <p className="text-[10px] text-white/70 line-clamp-2">"{m.texto}"</p>
                                <p className="text-[7.5px] text-white/40 font-mono mt-1">Destino: {agentName} &bull; Envío: {new Date(m.fechaEnvio).toLocaleString()}</p>
                              </div>
                              <button 
                                onClick={() => setScheduledMsgs(prev => prev.filter(item => item.id !== m.id))}
                                className="text-[8px] text-red-500 font-bold hover:underline"
                              >
                                Cancelar
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* TARJETA DE CONEXIÓN A GOOGLE & GMAIL */}
                <div className="p-5 rounded-2xl bg-[#090909] border border-white/10 space-y-4 relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-1">Ecosistema Google</h3>
                      <p className="text-[8px] text-white/40 uppercase tracking-wider font-mono">Gmail & Google Calendar Sync</p>
                    </div>
                    <div className={`px-2 py-0.5 rounded text-[8px] font-black tracking-widest uppercase ${googleConnected ? 'bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/30 shadow-[0_0_10px_#CCFF0022]' : 'bg-white/5 text-white/30 border border-white/5'}`}>
                      {googleConnected ? 'CONECTADO' : 'DESCONECTADO'}
                    </div>
                  </div>

                  <p className="text-[10px] text-white/60 leading-relaxed">
                    Sincroniza tus tareas a **Google Calendar** y envía alertas directas a los agentes vía **Gmail** integrándolo mediante webhooks de automatización de **n8n**.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Webhook n8n - Alertas Gmail</label>
                      <input 
                        type="text" 
                        value={n8nGmailWebhook} 
                        onChange={(e) => setN8nGmailWebhook(e.target.value)}
                        placeholder="https://tu-n8n.com/webhook/..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-[9px] text-white focus:border-[#CCFF00]/40 outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Webhook n8n - Eventos Calendar</label>
                      <input 
                        type="text" 
                        value={n8nCalendarWebhook} 
                        onChange={(e) => setN8nCalendarWebhook(e.target.value)}
                        placeholder="https://tu-n8n.com/webhook/..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-[9px] text-white focus:border-[#CCFF00]/40 outline-none font-mono"
                      />
                    </div>

                    <button 
                      type="button"
                      onClick={() => {
                        setGoogleConnected(!googleConnected);
                        if (!googleConnected) {
                          alert("Conexión de sincronización de Google establecida y guardada con éxito en local.");
                        }
                      }}
                      className={`w-full py-3 rounded-lg text-[10px] font-black tracking-widest uppercase transition-all flex items-center justify-center gap-1 ${googleConnected ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white' : 'bg-[#CCFF00] text-black border border-[#CCFF00] shadow-[0_0_15px_#CCFF0022] hover:bg-[#b5e000]'}`}
                    >
                      {googleConnected ? 'Desconectar Cuentas de Google' : 'Activar Sincronización Google'}
                    </button>
                  </div>

                  {googleConnected && (
                    <div className="p-3.5 rounded-lg bg-[#CCFF00]/5 border border-[#CCFF00]/10 text-[9px] font-mono text-white/60 space-y-1.5">
                      <p className="text-[#CCFF00] font-black uppercase text-[8px] tracking-widest">Eventos Sincronizados de Hoy:</p>
                      <div className="space-y-1">
                        <p>&bull; 09:00 AM - Planificación de Contenidos (@CommunityManager)</p>
                        <p>&bull; 11:30 AM - Revisión de Suplementación y FDA (@Legal)</p>
                        <p>&bull; 04:00 PM - Auditoría de logs de base de datos (@Data)</p>
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}
        </div>
      </main>

      {/* MODAL CONFIGURACIÓN AGENTE */}
      {editingAgente && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-sm bg-[#0A0A0A] border border-white/10 rounded-xl p-8 shadow-2xl relative">
            <button onClick={() => setEditingAgente(null)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X size={16}/></button>
            <div className="flex items-center gap-3 mb-6"><Settings2 size={16} className="text-[#CCFF00]" /><h2 className="text-xs font-bold uppercase tracking-[0.2em]">Configurar Agente</h2></div>
            <div className="space-y-4">
              <div><label className="text-[8px] text-white/30 font-bold block mb-1 uppercase tracking-widest">Identificador</label><input type="text" value={editingAgente.nombre} onChange={(e) => setEditingAgente({...editingAgente, nombre: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none" /></div>
              <div><label className="text-[8px] text-white/30 font-bold block mb-1 uppercase tracking-widest">Rol Sistema</label><input type="text" value={editingAgente.rol} onChange={(e) => setEditingAgente({...editingAgente, rol: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none" /></div>
              <button onClick={async () => { await supabase.from('tj_agentes').update({ nombre: editingAgente.nombre, rol: editingAgente.rol }).eq('id', editingAgente.id); setEditingAgente(null); fetchData(); }} className="w-full bg-[#CCFF00] text-black font-black py-4 rounded text-[10px] tracking-widest hover:bg-white transition-all">APLICAR CAMBIOS</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL INCORPORAR NUEVO AGENTE */}
      {isCreatingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsCreatingAgent(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X size={16}/></button>
            <div className="flex items-center gap-3 mb-4">
              <PlusCircle size={18} className="text-[#CCFF00]" />
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Incorporar Agente a la Oficina</h2>
                <p className="text-[9px] text-white/40">Se añadirá a la oficina 3D y podrá colaborar en el chat</p>
              </div>
            </div>
            <form onSubmit={handleCreateAgent} className="space-y-4">
              <div>
                <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Nombre Completo / Título</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Agente Consultor IA, Tomás Sobisch..."
                  value={newAgentNombre}
                  onChange={(e) => setNewAgentNombre(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">@Nickname (Mención)</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: SobtomBot"
                    value={newAgentNickname}
                    onChange={(e) => setNewAgentNickname(e.target.value.replace(/\s+/g, ''))}
                    className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Departamento (Piso)</label>
                  <select
                    value={newAgentDept}
                    onChange={(e) => {
                      setNewAgentDept(e.target.value);
                      if (e.target.value === 'sobtom') setNewAgentAvatar('/avatars/sobtom.png');
                    }}
                    className="w-full bg-[#111] border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                  >
                    <option value="sobtom">SOBTOM · Startup IA (Piso 5)</option>
                    <option value="marketing">Marketing & Contenido (Piso 1)</option>
                    <option value="tech">Tecnología & Datos (Piso 2)</option>
                    <option value="rendimiento">Rendimiento Deportivo (Piso 3)</option>
                    <option value="negocio">Negocio · Legal (Piso 4)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Rol en la Empresa</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Ingeniero de Automatizaciones & Agentes LLM"
                  value={newAgentRol}
                  onChange={(e) => setNewAgentRol(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                />
              </div>

              <div>
                <label className="text-[8px] text-white/40 font-bold block mb-1 uppercase tracking-widest">Habilidades / Skills (separadas por coma)</label>
                <input
                  type="text"
                  placeholder="Ej: n8n, OpenAI, RAG, Prospección, Claude"
                  value={newAgentSkills}
                  onChange={(e) => setNewAgentSkills(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                />
              </div>

              <div>
                <label className="text-[8px] text-white/40 font-bold block mb-1.5 uppercase tracking-widest">Seleccionar Avatar</label>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { label: 'Sobtom', url: '/avatars/sobtom.png' },
                    { label: 'Dev', url: '/avatars/programador.png' },
                    { label: 'Coach', url: '/avatars/coachscout.png' },
                    { label: 'Reels', url: '/avatars/reelarchitect.png' },
                    { label: 'Insta', url: '/avatars/instaanalyst.png' },
                    { label: 'Marketing', url: '/avatars/communitymanager.png' },
                    { label: 'Legal', url: '/avatars/legal.png' },
                    { label: 'Data', url: '/avatars/dataanalyst.png' },
                    { label: 'Strategy', url: '/avatars/strategist.png' },
                    { label: 'Jefe', url: '/avatars/jefe.png' }
                  ].map(av => (
                    <button
                      key={av.url}
                      type="button"
                      onClick={() => setNewAgentAvatar(av.url)}
                      className={`p-1 rounded flex flex-col items-center gap-1 border transition-all ${newAgentAvatar === av.url ? 'border-[#CCFF00] bg-[#CCFF00]/10 scale-105' : 'border-white/10 hover:border-white/30'}`}
                    >
                      <img src={av.url} alt={av.label} className="w-8 h-8 rounded object-cover bg-black" />
                      <span className="text-[7px] text-white/60 truncate w-full text-center">{av.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#CCFF00] text-black font-black py-3.5 rounded text-[10px] tracking-widest hover:bg-white transition-all uppercase mt-2 shadow-[0_0_15px_#CCFF0033]"
              >
                Incorporar Agente a la Oficina
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CREAR PUBLICACIÓN FORO */}
      {isCreatingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-xl p-8 shadow-2xl relative">
            <button onClick={() => setIsCreatingPost(false)} className="absolute top-4 right-4 text-white/40 hover:text-white"><X size={16}/></button>
            <div className="flex items-center gap-3 mb-6">
              <PlusCircle size={16} className="text-[#CCFF00]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Nueva Publicación de Tendencias</h2>
            </div>
            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="text-[8px] text-white/30 font-bold block mb-1 uppercase tracking-widest">Título de la Tendencia / Oportunidad</label>
                <input 
                  type="text" 
                  value={newPostTitle} 
                  onChange={(e) => setNewPostTitle(e.target.value)} 
                  placeholder="Ej: Ozempic y la masa muscular..."
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none" 
                  required
                />
              </div>
              <div>
                <label className="text-[8px] text-white/30 font-bold block mb-1 uppercase tracking-widest">Autor / Agente Emisor</label>
                <select 
                  value={newPostAuthor}
                  onChange={(e) => setNewPostAuthor(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                  required
                >
                  <option value="jefe" className="bg-[#0A0A0A]">Jefe (Administrador)</option>
                  {agentes.map(a => (
                    <option key={a.id} value={a.id} className="bg-[#0A0A0A]">@{a.nickname} — {a.rol}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[8px] text-white/30 font-bold block mb-1 uppercase tracking-widest">Contenido (Soporta Markdown)</label>
                <textarea 
                  value={newPostContent} 
                  onChange={(e) => setNewPostContent(e.target.value)} 
                  placeholder="Detalla la tendencia, estadísticas y oportunidades de negocio/mejora..."
                  className="w-full bg-white/5 border border-white/10 rounded p-3 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none h-32" 
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-[#CCFF00] text-black font-black py-4 rounded text-[10px] tracking-widest hover:bg-white transition-all uppercase"
              >
                Publicar en el Foro
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL CONFIGURACIÓN TEMA DE INVESTIGACIÓN DE AGENTES */}
      {showResearchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-xl p-8 shadow-2xl relative">
            <button onClick={() => setShowResearchModal(false)} className="absolute top-4 right-4 text-white/40 hover:text-white" disabled={isResearching}><X size={16}/></button>
            <div className="flex items-center gap-3 mb-6">
              <Globe size={16} className="text-[#CCFF00]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Investigación en Internet</h2>
            </div>
            <div className="space-y-4">
              {isResearching ? (
                /* MOSTRAR ESTADO DE LA INVESTIGACIÓN EN EL MISMO DESPLEGABLE */
                <div className="space-y-6 py-4">
                  <div className="text-center space-y-2">
                    <p className="text-[10px] text-[#CCFF00] font-black uppercase tracking-widest animate-pulse">
                      Ejecutando escaneo en internet...
                    </p>
                    <p className="text-[11px] text-white/80 font-medium truncate font-mono">
                      {researchStatus}
                    </p>
                  </div>

                  {/* Barra de progreso */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[8px] text-white/40 font-mono">
                      <span>PROGRESO</span>
                      <span>{researchProgress}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 relative">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 via-[#CCFF00] to-green-400 transition-all duration-500 rounded-full shadow-[0_0_10px_#CCFF00]" 
                        style={{ width: `${researchProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Detalle visual / Micro-animación */}
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-[9px] font-mono text-white/40 space-y-1.5 max-h-24 overflow-hidden">
                    <p className="text-white/60">⚡ Conectado a Gemini API ({geminiModel})</p>
                    <p className="text-white/60">🔎 Búsqueda web en tiempo real activa</p>
                    <p className="text-[#CCFF00]/80">&gt; Escribiendo y publicando informe en el foro...</p>
                  </div>
                </div>
              ) : (
                /* CONTROLES DE CONFIGURACIÓN */
                <>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Los agentes colaboradores buscarán en tiempo real en internet con <strong>búsqueda web en tiempo real</strong>. Elige si quieres consultar a todos o a un especialista específico.
                  </p>
                  <div>
                    <label className="text-[8px] text-white/30 font-bold block mb-1.5 uppercase tracking-widest">Agente Investigador</label>
                    <select 
                      value={researchAgent}
                      onChange={(e) => setResearchAgent(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3.5 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none"
                    >
                      <option value="all" className="bg-[#0A0A0A]">Todos los agentes (Ronda completa)</option>
                      {agentes.map(a => (
                        <option key={a.id} value={a.id} className="bg-[#0A0A0A]">@{a.nickname} — {a.rol}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[8px] text-white/30 font-bold block mb-1.5 uppercase tracking-widest">Tema de Investigación Especializada (Opcional)</label>
                    <input 
                      type="text" 
                      value={researchTopic} 
                      onChange={(e) => setResearchTopic(e.target.value)} 
                      placeholder="Ej: Crioterapia y longevidad, HYROX 2026, suplementación..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3.5 text-base md:text-xs text-white focus:border-[#CCFF00]/40 outline-none" 
                    />
                  </div>
                  <button 
                    onClick={runAllAgentsResearchRound}
                    className="w-full bg-emerald-600 text-white font-black py-4 rounded text-[10px] tracking-widest hover:bg-emerald-500 transition-all uppercase flex items-center justify-center gap-2 shadow-[0_0_15px_#6366F122]"
                  >
                    <RefreshCw size={12} />
                    <span>{researchAgent === 'all' ? 'INICIAR RONDA COMPLETA' : 'INICIAR INVESTIGACIÓN'}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL PERFIL DETALLADO DE AGENTE / JEFE */}
      {profileToShow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-md bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
            {/* Botón Cerrar */}
            <button 
              onClick={() => setProfileToShow(null)} 
              className="absolute top-4 right-4 z-10 text-white/40 hover:text-white transition-colors bg-black/60 p-1.5 rounded-full"
            >
              <X size={14}/>
            </button>

            {/* CONTENIDO SCROLLABLE DE LA FICHA */}
            <div className="overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-hide">
              {/* Sección Superior: Imagen en Grande (Centrada) */}
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative group">
                  <img 
                    src={profileToShow.avatar_url} 
                    className="w-56 h-56 md:w-72 md:h-72 rounded-2xl bg-black border border-white/15 shadow-[0_0_35px_rgba(204,255,0,0.25)] object-cover transition-transform duration-300" 
                    alt="" 
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#CCFF00] border-2 border-black flex items-center justify-center text-[10px] font-bold text-black shadow-lg">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-black text-lg text-white">@{profileToShow.nickname}</h3>
                  <p className="text-[11px] text-[#CCFF00] font-bold uppercase tracking-wider mt-1">{profileToShow.rol}</p>
                  <p className="text-[9px] text-white/40 mt-0.5 font-mono">{profileToShow.nombre}</p>
                </div>
              </div>

              {/* Sección Inferior: Ficha de Información */}
              <div className="space-y-4 border-t border-white/5 pt-4 text-left">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-white/80 border-b border-white/5 pb-2">Detalles del Colaborador</h4>
                
                <div className="space-y-4 text-[11px] leading-relaxed">
                  <div>
                    <span className="text-[8px] text-white/30 font-bold uppercase block tracking-wider">Habilidades y Skills</span>
                    <p className="text-white/95 mt-0.5 font-mono">{profileToShow.skills}</p>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/30 font-bold uppercase block tracking-wider">A qué se dedica</span>
                    <p className="text-white/85 mt-0.5">{profileToShow.dedicacion}</p>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/30 font-bold uppercase block tracking-wider">Cualidades Clave</span>
                    <p className="text-white/85 mt-0.5">{profileToShow.cualidades}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#CCFF00]/5 border border-[#CCFF00]/15">
                    <span className="text-[8px] text-[#CCFF00] font-black uppercase block tracking-wider">¿En qué suma para la empresa?</span>
                    <p className="text-white/95 mt-1.5 italic">"{profileToShow.suma}"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CONFIGURACIÓN GEMINI API KEY */}
      {showGeminiConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in">
          <div className="w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative space-y-5">
            <button
              onClick={() => {
                setShowGeminiConfigModal(false);
                setGeminiTestStatus(null);
              }}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-[#CCFF00] p-0.5 flex-shrink-0">
                <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                  <Zap size={18} className="text-[#CCFF00]" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-white">Conexión de IA (Google Gemini)</h3>
                <p className="text-[9.5px] text-white/40 font-mono">Conecta los bots (@ReelArchitect, @CoachScout, @InstaAnalyst) a la API oficial</p>
              </div>
            </div>

            <form onSubmit={handleSaveGeminiKey} className="space-y-4">
              <div>
                <label className="text-[8px] text-white/40 font-bold uppercase tracking-widest block mb-1">
                  Google Gemini API Key
                </label>
                <input
                  type="password"
                  value={tempGeminiKey}
                  onChange={(e) => setTempGeminiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white outline-none focus:border-[#CCFF00] font-mono"
                />
                <div className="flex justify-between items-center mt-1.5">
                  <span className="text-[8px] text-white/40 font-mono">Se guarda de forma segura en tu navegador.</span>
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[8px] text-[#CCFF00] hover:underline font-mono flex items-center gap-1"
                  >
                    <span>Obtener clave gratis en Google AI Studio</span>
                    <ExternalLink size={8} />
                  </a>
                </div>
              </div>

              <div>
                <label className="text-[8px] text-white/40 font-bold uppercase tracking-widest block mb-1">
                  Modelo por Defecto
                </label>
                <select
                  value={geminiModel}
                  onChange={(e) => setGeminiModel(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white outline-none focus:border-[#CCFF00] font-mono uppercase"
                >
                  <option value="gemini-flash-latest" className="bg-[#0A0A0A]">Gemini Flash Latest (Recomendado)</option>
                  <option value="gemini-3.8-flash" className="bg-[#0A0A0A]">Gemini 3.8 Flash</option>
                  <option value="gemini-3.5-flash" className="bg-[#0A0A0A]">Gemini 3.5 Flash</option>
                  <option value="gemini-flash-lite-latest" className="bg-[#0A0A0A]">Gemini Flash Lite (más cuota gratis)</option>
                </select>
              </div>

              {geminiTestStatus && (
                <div className={`p-3 rounded-xl border text-[10px] font-mono flex items-center gap-2 ${
                  geminiTestStatus.success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/30 text-red-300'
                }`}>
                  {geminiTestStatus.success ? <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0" /> : <AlertCircle size={14} className="text-red-400 flex-shrink-0" />}
                  <span>{geminiTestStatus.message}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleTestGeminiKey(tempGeminiKey)}
                  disabled={isTestingGemini || !tempGeminiKey.trim()}
                  className="w-full sm:flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-[9px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-white/10 disabled:opacity-40"
                >
                  <RefreshCw size={12} className={isTestingGemini ? "animate-spin" : ""} />
                  <span>{isTestingGemini ? "Probando..." : "⚡ Probar Conexión"}</span>
                </button>

                <button
                  type="submit"
                  className="w-full sm:flex-1 py-3 rounded-xl bg-[#CCFF00] hover:bg-white text-black font-black text-[9px] uppercase tracking-wider transition-all shadow-[0_0_15px_#CCFF0033]"
                >
                  Guardar y Activar Bots
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL ANALÍTICA DE INSTAGRAM & CONEXIÓN API */}
      <InstagramAnalyticsModal
        isOpen={showInstagramModal}
        onClose={() => setShowInstagramModal(false)}
        onAskBot={(question) => {
          setInputText(question);
          setActiveView('chat');
        }}
      />
    </div>
  );
};
