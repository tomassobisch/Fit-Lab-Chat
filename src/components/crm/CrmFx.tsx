import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import './crm-glass.css';

/* ------------------------------------------------------------------ */
/* Contexto "live": las animaciones esperan a que termine la intro     */
/* ------------------------------------------------------------------ */
export const CrmLiveContext = createContext<boolean>(true);
const useLive = () => useContext(CrmLiveContext);

/** Devuelve true un instante después de que el CRM está "live" (para disparar transiciones CSS). */
const useArmed = (delay = 0) => {
  const live = useLive();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => setArmed(true), 80 + delay);
    return () => clearTimeout(t);
  }, [live, delay]);
  return armed;
};

/* ------------------------------------------------------------------ */
/* Odometer: cada dígito rueda hasta su valor                          */
/* ------------------------------------------------------------------ */
export const Odometer: React.FC<{ value: string | number; className?: string; delay?: number }> = ({
  value,
  className = '',
  delay = 0,
}) => {
  const str = String(value);
  const armed = useArmed(delay);
  let digitIndex = 0;
  return (
    <span className={`crm-odo ${className}`} aria-label={str} role="text">
      {str.split('').map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={`c${i}`} aria-hidden className="crm-odo-char">
              {ch}
            </span>
          );
        }
        const idx = digitIndex++;
        return (
          <span key={`d${i}`} className="crm-odo-col" aria-hidden>
            <span
              className={`crm-odo-strip ${armed ? 'is-rolling' : ''}`}
              style={{
                transform: `translateY(-${(armed ? Number(ch) : 0) * 10}%)`,
                transitionDelay: `${delay + idx * 70}ms`,
                animationDelay: `${delay + idx * 70}ms`,
              }}
            >
              {'0123456789'.split('').map(d => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Anillo de progreso con punto en el extremo y avatares orbitando     */
/* ------------------------------------------------------------------ */
export const RingProgress: React.FC<{
  pct: number; // 0-100
  size?: number;
  stroke?: number;
  label?: string;
  avatars?: string[];
}> = ({ pct, size = 150, stroke = 9, label = 'cerrado', avatars = [] }) => {
  const armed = useArmed(250);
  const r = (size - stroke) / 2 - 6;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, pct));
  const angle = armed ? (p / 100) * 360 : 0;
  const avatarSpots = [-28, 38, 112];
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 overflow-visible">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#crmRingGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={armed ? c * (1 - p / 100) : c}
          style={{ transition: 'stroke-dashoffset 1.8s cubic-bezier(.16,1,.3,1)' }}
        />
        <defs>
          <linearGradient id="crmRingGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CCFF00" />
          </linearGradient>
        </defs>
        {/* punto inicial */}
        <circle cx={size / 2 + r} cy={size / 2} r={stroke / 2 + 1.5} fill="#0b0712" stroke="#fff" strokeWidth={2} />
        {/* punto que viaja con el arco */}
        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: `${size / 2}px ${size / 2}px`,
            transition: 'transform 1.8s cubic-bezier(.16,1,.3,1)',
          }}
        >
          <circle cx={size / 2 + r} cy={size / 2} r={stroke / 2 + 2} fill="#CCFF00" className="crm-ring-knob" />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-[30px] font-bold tracking-tight text-white leading-none">
          <Odometer value={Math.round(p)} delay={250} />
          <span className="text-[22px] ml-0.5">%</span>
        </div>
        <span className="text-[11px] text-white/60 mt-1">{label}</span>
      </div>
      {avatars.slice(0, 3).map((src, i) => {
        const a = (avatarSpots[i] * Math.PI) / 180;
        const R = size / 2 + 4;
        return (
          <img
            key={src}
            src={src}
            alt=""
            className="crm-orbit-avatar absolute w-9 h-9 rounded-full object-cover border-2 border-white/80 shadow-lg bg-black"
            style={{
              left: size / 2 + R * Math.cos(a) - 18,
              top: size / 2 + R * Math.sin(a) - 18,
              animationDelay: `${600 + i * 140}ms`,
            }}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Sparkline que se dibuja sola                                        */
/* ------------------------------------------------------------------ */
export const Sparkline: React.FC<{ data: number[]; color?: string; width?: number; height?: number; delay?: number }> = ({
  data,
  color = '#CCFF00',
  width = 64,
  height = 26,
  delay = 0,
}) => {
  const armed = useArmed(delay + 300);
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * width, height - 2 - ((v - min) / span) * (height - 4)]);
  const d = pts.reduce((acc, [x, y], i) => {
    if (i === 0) return `M${x.toFixed(1)},${y.toFixed(1)}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `${acc} C${cx.toFixed(1)},${py.toFixed(1)} ${cx.toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`;
  }, '');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={armed ? 0 : 1}
        style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)' }}
      />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Barra que crece (gráficas de barras y rankings)                     */
/* ------------------------------------------------------------------ */
export const GrowBar: React.FC<{ pct: number; className?: string; style?: React.CSSProperties; delay?: number; vertical?: boolean }> = ({
  pct,
  className = '',
  style,
  delay = 0,
  vertical = false,
}) => {
  const armed = useArmed(delay);
  const size = `${armed ? Math.max(0, Math.min(100, pct)) : 0}%`;
  return (
    <div
      className={className}
      style={{
        ...style,
        ...(vertical ? { height: size } : { width: size }),
        transition: `${vertical ? 'height' : 'width'} 1.2s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Placeholder que se escribe solo (buscador "Pregunta o busca…")      */
/* ------------------------------------------------------------------ */
export const useTypewriter = (phrases: string[], speed = 55, pause = 1600) => {
  const [text, setText] = useState('');
  const state = useRef({ p: 0, i: 0, deleting: false });
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = state.current;
      const full = phrases[s.p % phrases.length];
      if (!s.deleting) {
        s.i++;
        setText(full.slice(0, s.i));
        if (s.i >= full.length) {
          s.deleting = true;
          t = setTimeout(tick, pause);
          return;
        }
      } else {
        s.i--;
        setText(full.slice(0, s.i));
        if (s.i <= 0) {
          s.deleting = false;
          s.p++;
        }
      }
      t = setTimeout(tick, s.deleting ? speed / 2 : speed);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return text;
};

/* ------------------------------------------------------------------ */
/* Intro: logo + barra de carga, luego apertura circular               */
/* ------------------------------------------------------------------ */
export const IntroSplash: React.FC<{ onReveal: () => void; onDone: () => void }> = ({ onReveal, onDone }) => {
  const [phase, setPhase] = useState<'loading' | 'reveal'>('loading');
  const fired = useRef(false);

  const reveal = () => {
    if (fired.current) return;
    fired.current = true;
    setPhase('reveal');
    onReveal();
    setTimeout(onDone, 1250);
  };

  useEffect(() => {
    const t = setTimeout(reveal, 1650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const title = 'TJ FITLAB';
  return (
    <div
      className={`crm-intro ${phase === 'reveal' ? 'is-revealing' : ''}`}
      onClick={reveal}
      role="presentation"
    >
      <div className="crm-intro-inner">
        <div className="crm-intro-mark">
          <span className="crm-intro-slash" />
          <span className="crm-intro-slash" />
          <span className="crm-intro-dot" />
        </div>
        <div className="crm-intro-title" aria-label={title}>
          {title.split('').map((ch, i) => (
            <span key={i} style={{ animationDelay: `${250 + i * 55}ms` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </div>
        <div className="crm-intro-sub">CRM · GROWTH HUB · @TSTEAM.FIT</div>
        <div className="crm-intro-bar">
          <span />
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Fondo ambiental: manchas morado/lima que derivan detrás del cristal */
/* ------------------------------------------------------------------ */
export const CrmBackdrop: React.FC = () => (
  <div className="crm-backdrop" aria-hidden>
    <div className="crm-blob crm-blob-a" />
    <div className="crm-blob crm-blob-b" />
    <div className="crm-blob crm-blob-c" />
    <div className="crm-grain" />
  </div>
);
