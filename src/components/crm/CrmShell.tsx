import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import {
  Home,
  PieChart,
  Sparkles,
  Layers,
  Compass,
  Film,
  UserX,
  Edit3,
  Key,
  RefreshCw,
  Bell,
  ChevronLeft,
  ArrowUpRight,
  Plus,
  Users,
  Eye,
  Euro,
  Target,
  CalendarDays,
  MoreHorizontal,
  ExternalLink,
} from 'lucide-react';
import { Odometer, RingProgress, Sparkline, useTypewriter } from './CrmFx';

export type CrmTab = 'inicio' | 'pipeline' | 'analytics' | 'content' | 'scripts' | 'unfollowers' | 'scout';

/* ================================================================== */
/* SIDEBAR                                                             */
/* ================================================================== */
interface SidebarProps {
  activeTab: CrmTab;
  onTab: (t: CrmTab) => void;
  collapsed: boolean;
  onToggle: () => void;
  onAskBot: (q: string) => void;
  onEditData: () => void;
  onToken: () => void;
  tokenOpen: boolean;
  onSync: () => void;
  syncing: boolean;
  connected: boolean;
  counts: { newLeads: number; coaches: number; nonFollowers: number };
  profile: { username: string; name: string; picture: string };
}

const NAV: { section: string; items: { id: CrmTab; label: string; icon: React.ElementType }[] }[] = [
  {
    section: 'Principal',
    items: [
      { id: 'inicio', label: 'Inicio', icon: Home },
      { id: 'analytics', label: 'Analítica', icon: PieChart },
      { id: 'content', label: 'Contenido', icon: Sparkles },
    ],
  },
  {
    section: 'Negocio',
    items: [
      { id: 'pipeline', label: 'Pipeline', icon: Layers },
      { id: 'scout', label: 'Cazador B2B', icon: Compass },
    ],
  },
  {
    section: 'Crecimiento',
    items: [
      { id: 'scripts', label: 'Guiones & Edits', icon: Film },
      { id: 'unfollowers', label: 'No me siguen', icon: UserX },
    ],
  },
];

export const CrmSidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTab,
  collapsed,
  onToggle,
  onAskBot,
  onEditData,
  onToken,
  tokenOpen,
  onSync,
  syncing,
  connected,
  counts,
  profile,
}) => {
  const navRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ y: number; h: number } | null>(null);
  const [ask, setAsk] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const typed = useTypewriter([
    'Pregunta a @InstaAnalyst…',
    'Busca coaches con @CoachScout…',
    'Pide un guion a @ReelArchitect…',
  ]);

  useLayoutEffect(() => {
    const el = btnRefs.current[activeTab];
    const nav = navRef.current;
    if (!el || !nav) return;
    setIndicator({ y: el.offsetTop, h: el.offsetHeight });
  }, [activeTab, collapsed]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const badgeFor = (id: CrmTab) => {
    if (id === 'pipeline' && counts.newLeads > 0) return <span className="crm-badge">{counts.newLeads}</span>;
    if (id === 'scout' && counts.coaches > 0) return <span className="crm-badge crm-badge-lime">{counts.coaches}</span>;
    if (id === 'unfollowers' && counts.nonFollowers > 0) return <span className="crm-badge crm-badge-purple">{counts.nonFollowers}</span>;
    return null;
  };

  return (
    <aside
      className={`crm-sidebar crm-anim-side hidden md:flex flex-col shrink-0 p-3 transition-[width] duration-500 ${collapsed ? 'w-[76px]' : 'w-[250px]'}`}
      style={{ transitionTimingFunction: 'cubic-bezier(.16,1,.3,1)' }}
    >
      {/* marca */}
      <div className="relative flex items-center gap-3 px-1.5 pt-1 pb-3">
        <img src="/logo-tjfitlab.png" alt="TJ FitLab" className="w-10 h-10 rounded-xl object-cover shadow-lg shrink-0" />
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-[15px] font-semibold leading-tight truncate">TJ FitLab</div>
            <div className="text-[11.5px] text-white/55 truncate">CRM · Growth Hub</div>
          </div>
        )}
        <button
          onClick={onToggle}
          className="absolute -right-6 top-3 w-7 h-7 rounded-full bg-white text-[#0b0712] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          title={collapsed ? 'Expandir menú' : 'Contraer menú'}
        >
          <ChevronLeft size={15} className={`transition-transform duration-500 ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* buscador / pregunta a los bots */}
      <form
        onSubmit={e => {
          e.preventDefault();
          if (ask.trim()) {
            onAskBot(ask.trim());
            setAsk('');
          }
        }}
        className={`flex items-center gap-2.5 rounded-full bg-white/10 border border-white/10 ${collapsed ? 'justify-center p-2' : 'pl-2 pr-1.5 py-1.5'} hover:bg-white/[0.14] transition-colors`}
      >
        <span className="crm-orb shrink-0" />
        {!collapsed && (
          <>
            <div className="relative flex-1 min-w-0">
              <input
                ref={inputRef}
                value={ask}
                onChange={e => setAsk(e.target.value)}
                className="crm-plain w-full bg-transparent text-[13px] text-white outline-none placeholder-transparent"
                aria-label="Pregunta a tus bots"
              />
              {!ask && (
                <span className="pointer-events-none absolute inset-0 flex items-center text-[13px] text-white/70 truncate">
                  {typed}
                  <span className="crm-caret" />
                </span>
              )}
            </div>
            <kbd className="px-1.5 py-0.5 rounded-md bg-black/30 text-[10.5px] text-white/70 font-sans">⌘K</kbd>
          </>
        )}
      </form>

      {/* navegación */}
      <div ref={navRef} className="relative flex-1 overflow-y-auto scrollbar-hide mt-1">
        {indicator && (
          <div
            className="crm-nav-indicator"
            style={{ transform: `translateY(${indicator.y}px)`, height: indicator.h, top: 0 }}
          />
        )}
        {NAV.map(group => (
          <div key={group.section}>
            {!collapsed ? <div className="crm-nav-label">{group.section}</div> : <div className="h-4" />}
            {group.items.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  ref={el => {
                    btnRefs.current[item.id] = el;
                  }}
                  onClick={() => onTab(item.id)}
                  className={`crm-nav-item ${active ? 'is-active' : ''} ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={17} strokeWidth={active ? 2.4 : 2} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {!collapsed && badgeFor(item.id)}
                </button>
              );
            })}
          </div>
        ))}

        {!collapsed ? <div className="crm-nav-label">Espacio de trabajo</div> : <div className="h-4" />}
        <button onClick={onEditData} className={`crm-nav-item ${collapsed ? 'justify-center' : ''}`} title="Editar datos reales">
          <Edit3 size={17} className="shrink-0" />
          {!collapsed && <span>Editar datos</span>}
        </button>
        <button
          onClick={onToken}
          className={`crm-nav-item ${collapsed ? 'justify-center' : ''} ${tokenOpen ? '!text-[#CCFF00]' : ''}`}
          title="Token API Meta"
        >
          <Key size={17} className="shrink-0" />
          {!collapsed && <span>Token API Meta</span>}
        </button>
        <button onClick={onSync} disabled={syncing} className={`crm-nav-item ${collapsed ? 'justify-center' : ''}`} title="Sincronizar métricas">
          <RefreshCw size={17} className={`shrink-0 ${syncing ? 'animate-spin text-[#CCFF00]' : ''}`} />
          {!collapsed && <span>{syncing ? 'Sincronizando…' : 'Sincronizar'}</span>}
        </button>
      </div>

      {/* pie */}
      <div className="border-t border-white/10 pt-2 mt-2 space-y-1">
        <button
          onClick={() =>
            onAskBot(
              '@InstaAnalyst Realiza una AUDITORÍA INTEGRAL 360° de la cuenta @tsteam.fit (https://www.instagram.com/tsteam.fit/): analiza salud de seguidores, ratio de engagement, rendimiento de los últimos Reels/Posts, retención en los primeros 3 segundos, conversión de DMs a clientes agendados y entrega un plan de acción estratégico de 7 días con 3 ganchos virales.'
            )
          }
          className={`crm-nav-item ${collapsed ? 'justify-center' : ''}`}
          title="Auditar con IA"
        >
          <Bell size={17} className="shrink-0" />
          {!collapsed && <span>Auditar con IA</span>}
          {!collapsed && <span className="crm-badge crm-badge-lime">IA</span>}
        </button>
        <a
          href={`https://www.instagram.com/${profile.username}/`}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2.5 rounded-xl p-1.5 hover:bg-white/[0.08] transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={`Abrir @${profile.username}`}
        >
          <span className="relative shrink-0">
            <img src={profile.picture} alt="" className="w-9 h-9 rounded-full object-cover border border-white/20 bg-black" />
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#1a0b2b] ${connected ? 'bg-[#CCFF00]' : 'bg-white/40'}`}
            />
          </span>
          {!collapsed && (
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold truncate">{profile.name}</span>
              <span className="block text-[11px] text-white/55 truncate">
                @{profile.username} · {connected ? 'Meta API' : 'modo manual'}
              </span>
            </span>
          )}
          {!collapsed && <MoreHorizontal size={15} className="text-white/40" />}
        </a>
      </div>
    </aside>
  );
};

/* Navegación compacta para móvil */
export const CrmMobileNav: React.FC<{ activeTab: CrmTab; onTab: (t: CrmTab) => void }> = ({ activeTab, onTab }) => (
  <div className="md:hidden flex gap-1.5 overflow-x-auto scrollbar-hide -mx-1 px-1 pb-1">
    {NAV.flatMap(g => g.items).map(item => {
      const Icon = item.icon;
      const active = activeTab === item.id;
      return (
        <button
          key={item.id}
          onClick={() => onTab(item.id)}
          className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-medium transition-all ${
            active ? 'bg-[#CCFF00] text-[#0b0712] shadow-[0_8px_20px_-8px_rgba(204,255,0,.6)]' : 'bg-white/[0.08] text-white/80 border border-white/10'
          }`}
        >
          <Icon size={14} />
          {item.label}
        </button>
      );
    })}
  </div>
);

/* ================================================================== */
/* CABECERA DE PÁGINA                                                  */
/* ================================================================== */
export const CrmPageHeader: React.FC<{ title: React.ReactNode; subtitle: React.ReactNode; actions?: React.ReactNode; pageKey: string }> = ({
  title,
  subtitle,
  actions,
  pageKey,
}) => (
  <div key={pageKey} className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
    <div className="crm-title-in">
      <h1 className="text-[28px] md:text-[34px] font-semibold tracking-tight leading-[1.1]">{title}</h1>
      <p className="text-[13.5px] text-white/55 mt-1.5">{subtitle}</p>
    </div>
    {actions && (
      <div className="crm-title-in flex flex-wrap items-center gap-2" style={{ animationDelay: '120ms' }}>
        {actions}
      </div>
    )}
  </div>
);

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 6) return 'Buenas noches';
  if (h < 13) return 'Buenos días';
  if (h < 21) return 'Buenas tardes';
  return 'Buenas noches';
};

/* ================================================================== */
/* TARJETAS KPI                                                        */
/* ================================================================== */
export interface StatItem {
  label: string;
  sub: string;
  value: string;
  change?: number; // % (positivo/negativo); sin valor no se muestra la etiqueta
  icon: React.ElementType;
  spark: number[];
  accent?: boolean;
}

export const StatCards: React.FC<{ items: StatItem[] }> = ({ items }) => (
  <div className="crm-stagger grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
    {items.map((s, i) => {
      const Icon = s.icon;
      const up = (s.change ?? 0) >= 0;
      return (
        <div key={s.label} className={`crm-card ${s.accent ? 'crm-card-accent' : ''} p-4 md:p-5 overflow-hidden`}>
          <div className="flex items-start justify-between">
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center ${s.accent ? 'bg-white/20 text-white' : 'bg-white/90 text-[#0b0712]'}`}
            >
              <Icon size={16} />
            </span>
            {s.change !== undefined && (
              <span className={`crm-chip ${s.accent ? '' : up ? 'crm-chip-up' : 'crm-chip-down'}`}>
                {up ? '↗' : '↘'} {Math.abs(s.change).toFixed(1)}%
              </span>
            )}
          </div>
          <div className="mt-4 text-[26px] md:text-[32px] font-semibold tracking-tight leading-none">
            <Odometer value={s.value} delay={i * 90} />
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[13px] font-semibold truncate">{s.label}</div>
              <div className={`text-[11.5px] truncate ${s.accent ? 'text-white/70' : 'text-white/50'}`}>{s.sub}</div>
            </div>
            <div className="shrink-0">
              <Sparkline data={s.spark} color={s.accent ? '#FFFFFF' : up ? '#CCFF00' : '#ff8a8a'} delay={i * 90} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export const STAT_ICONS = { Users, Eye, Euro, Target };

/* ================================================================== */
/* INICIO (réplica del dashboard)                                      */
/* ================================================================== */
export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  sub: string;
  color: string;
}

export const CrmHome: React.FC<{
  heroPct: number;
  activeLeads: number;
  negotiating: number;
  engagement: number;
  conversionRate: number;
  scheduled: number;
  stats: StatItem[];
  agenda: AgendaItem[];
  onPipeline: () => void;
  onAddLead: () => void;
}> = ({ heroPct, activeLeads, negotiating, engagement, conversionRate, scheduled, stats, agenda, onPipeline, onAddLead }) => {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
  const dayLetters = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const weekday = now.toLocaleDateString('es-ES', { weekday: 'long' });
  const monthYear = now.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-4">
      <div className="crm-stagger grid grid-cols-1 xl:grid-cols-[1.65fr_1fr] gap-4">
        {/* HERO */}
        <div className="crm-card crm-hero p-5 md:p-7 overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1 min-w-0">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11.5px] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00] animate-pulse" />
                Pipeline · 4 bots en línea
              </span>
              <h2 className="mt-4 text-[28px] md:text-[36px] font-semibold leading-[1.08] tracking-tight">
                Una semana <span className="crm-serif text-[#CCFF00] text-[1.12em]">grande</span> para @tsteam.fit
              </h2>
              <p className="mt-3 text-[13.5px] text-white/75 max-w-md">
                El {conversionRate}% de los prospectos ya son clientes y {scheduled} {scheduled === 1 ? 'llamada está agendada' : 'llamadas están agendadas'}.
              </p>
              <div className="mt-5 flex items-stretch gap-0 divide-x divide-white/20">
                {[
                  { v: activeLeads, l: 'prospectos activos' },
                  { v: negotiating, l: 'en negociación' },
                  { v: `${engagement}%`, l: 'engagement' },
                ].map((s, i) => (
                  <div key={s.l} className={`${i === 0 ? 'pr-5' : 'px-5'}`}>
                    <div className="text-[22px] font-semibold leading-none">
                      <Odometer value={s.v} delay={200 + i * 120} />
                    </div>
                    <div className="text-[11.5px] text-white/65 mt-1.5">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <button onClick={onPipeline} className="crm-btn-white">
                  Ver pipeline <ArrowUpRight size={15} />
                </button>
                <button onClick={onAddLead} className="crm-btn-outline">
                  <Plus size={15} /> Añadir prospecto
                </button>
              </div>
            </div>
            <div className="self-center md:pr-4">
              <RingProgress
                pct={heroPct}
                size={170}
                label="en marcha"
                avatars={['/avatars/instaanalyst.png', '/avatars/coachscout.png', '/avatars/reelarchitect.png']}
              />
            </div>
          </div>
        </div>

        {/* AGENDA */}
        <div className="crm-card p-5 flex flex-col">
          <div className="flex items-start justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-[46px] font-semibold leading-none text-[#CCFF00] tracking-tight">
                <Odometer value={String(now.getDate()).padStart(2, '0')} />
              </span>
              <div>
                <div className="text-[16px] font-semibold capitalize">{weekday}</div>
                <div className="text-[12px] text-white/55">
                  {monthYear.charAt(0).toUpperCase() + monthYear.slice(1)} · {agenda.length} seguimientos
                </div>
              </div>
            </div>
            <span className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
              <CalendarDays size={16} />
            </span>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 rounded-2xl bg-white/[0.06] border border-white/10 p-1.5">
            {week.map((d, i) => {
              const today = d.toDateString() === now.toDateString();
              return (
                <div
                  key={i}
                  className={`flex flex-col items-center py-1.5 rounded-xl transition-all ${today ? 'bg-[#CCFF00] text-[#0b0712] shadow-[0_8px_20px_-8px_rgba(204,255,0,.7)]' : 'text-white/80'}`}
                >
                  <span className={`text-[10px] ${today ? 'text-[#0b0712]/70' : 'text-white/45'}`}>{dayLetters[i]}</span>
                  <span className="text-[14px] font-semibold">{d.getDate()}</span>
                  <span className={`w-1 h-1 rounded-full mt-0.5 ${today ? 'bg-[#0b0712]' : i < 5 ? 'bg-white/40' : 'bg-transparent'}`} />
                </div>
              );
            })}
          </div>
          <div className="mt-3 space-y-2 flex-1">
            {agenda.slice(0, 3).map((a, i) => (
              <button
                key={a.id}
                onClick={onPipeline}
                className="w-full flex items-center gap-3 rounded-2xl bg-white/[0.07] border border-white/10 px-3 py-2.5 text-left hover:bg-white/[0.12] hover:translate-x-1 transition-all"
              >
                <span className="text-[12px] text-white/60 w-10 shrink-0 tabular-nums">{a.time}</span>
                <span className="w-[3px] self-stretch rounded-full" style={{ background: a.color }} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold truncate">{a.title}</span>
                  <span className="block text-[11px] text-white/50 truncate">{a.sub}</span>
                </span>
                {i === 0 && <span className="crm-chip crm-chip-up shrink-0">Siguiente</span>}
              </button>
            ))}
            {agenda.length === 0 && <p className="text-[12.5px] text-white/50 px-1 py-3">Sin seguimientos pendientes.</p>}
          </div>
        </div>
      </div>

      <StatCards items={stats} />

      <a
        href="https://www.instagram.com/tsteam.fit/"
        target="_blank"
        rel="noopener noreferrer"
        className="crm-title-in inline-flex items-center gap-1.5 text-[12px] text-white/45 hover:text-[#CCFF00] transition-colors"
        style={{ animationDelay: '600ms' }}
      >
        Abrir @tsteam.fit en Instagram <ExternalLink size={12} />
      </a>
    </div>
  );
};
