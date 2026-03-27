import { useEffect, useRef, useState } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────
interface Project {
  id: string;
  tag: string;
  category: string;
  title: string;
  description: string;
  mainIcon: string;
  mainLabel: string;
  mainSrc?: string;
  mainRender?: boolean;
  mainFlipX?: boolean;
  thumbnails: { icon: string; label: string; src?: string; render?: boolean; flipX?: boolean }[];
}

// ─── Data ───────────────────────────────────────────────────────────────────
const projects: Project[] = [
  {
    id: "p1",
    tag: "Projeto 01",
    category: "Residencial",
    title: "Edifício Residencial Multifamiliar",
    description:
      "Projeto residencial multifamiliar contemplando plantas arquitetônicas, cálculo estrutural e projeto de forma.",
    mainIcon: "building-2",
    mainLabel: "Planta Arquitetônica — Pavimento Tipo",
    mainSrc: "/p1-arquitetonico.png",
    thumbnails: [
      { icon: "eye", label: "Vista Frontal", src: "/p1-vista-frontal.png", render: true },
      { icon: "eye", label: "Vista Lateral", src: "/p1-vista-lateral.png", render: true },
      { icon: "layout", label: "Forma Estrutural — Laje", src: "/p1-forma-estrutural.png", render: true },
      { icon: "layout", label: "Cálculos de Estrutura", src: "/p1-calculos-estrutura.png", render: true },
    ],
  },
  {
    id: "p2",
    tag: "Projeto 02",
    category: "Residencial",
    title: "Residência Unifamiliar",
    description:
      "Projeto residencial com planta baixa, fachada renderizada, corte transversal, render estrutural 3D e projeto hidrossanitário.",
    mainIcon: "home",
    mainLabel: "Planta Baixa — Residência Unifamiliar",
    mainSrc: "/p2-planta-baixa.png",
    thumbnails: [
      { icon: "eye", label: "Fachada — Render", src: "/p2-fachada-render.png", render: true },
      { icon: "layout", label: "Corte Transversal", src: "/p2-corte-transversal.png", render: true },
      { icon: "git-branch", label: "Render Estrutural 3D", src: "/p2-render-estrutural.png", render: true },
      { icon: "eye", label: "Projeto Hidrossanitário", src: "/p2-hidrossanitario.png", render: true },
    ],
  },
  {
    id: "p3",
    tag: "Projeto 03",
    category: "Arquitetônico",
    title: "Projetos Arquitetônicos Renderizados",
    description:
      "Estudos de fachadas residenciais com renders fotorrealistas, explorando diferentes estilos — do contemporâneo ao colonial — com variações de volumetria, revestimentos, cobertura, iluminação e paisagismo integrado.",
    mainIcon: "building",
    mainLabel: "Fachada Contemporânea — Térrea com Telha e Madeira",
    mainSrc: "/p3-fachada-1.png",
    mainRender: true,
    thumbnails: [
      { icon: "eye", label: "Fachada Sobrado — Estilo Clássico", src: "/p3-fachada-2.png", render: true },
      { icon: "eye", label: "Fachada Sobrado — Estilo Contemporâneo", src: "/p3-fachada-4.png", render: true },
      { icon: "eye", label: "Fachada Térrea — Com Painel Solar", src: "/p3-fachada-5.png", render: true },
      { icon: "eye", label: "Fachada Térrea — Estilo Colonial", src: "/p3-fachada-6.png", render: true },
    ],
  },
];

// ─── Icon Map ────────────────────────────────────────────────────────────────
// Using inline SVGs matching lucide icons
const Icon = ({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) => {
  const icons: Record<string, string> = {
    "building-2": "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M6 12H4a2 2 0 0 0-2 2v6h20v-6a2 2 0 0 0-2-2h-2M10 22v-4h4v4M10 6h.01M14 6h.01M10 10h.01M14 10h.01",
    "git-branch": "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
    "box": "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
    "image": "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8.5 8.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0M21 15l-5-5L5 21",
    "menu": "M4 6h16M4 12h16M4 18h16",
    "arrow-down": "M12 5v14M5 12l7 7 7-7",
    "mail": "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
    "phone": "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z",
    "eye": "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    "layout": "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z M3 9h18M9 21V9",
    "home": "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
    "building": "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    "grid-3x3": "M3 3h6v6H3z M9 3h6v6H9z M15 3h6v6h-6z M3 9h6v6H3z M9 9h6v6H9z M15 9h6v6h-6z M3 15h6v6H3z M9 15h6v6H9z M15 15h6v6h-6z",
    "columns": "M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7m0-18H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7m0-18v18",
    "layers": "M12 2 2 7l10 5 10-5-10-5z M2 17l10 5 10-5M2 12l10 5 10-5",
    "file-text": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6M16 13H8M16 17H8M10 9H8",
    "calendar": "M3 4h18v18H3z M16 2v4M8 2v4M3 10h18",
    "file-spreadsheet": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6M8 13h2v2H8z M14 13h2v2h-2z M8 17h2v2H8z M14 17h2v2h-2z",
    "chevron-left": "M15 18l-6-6 6-6",
    "chevron-right": "M9 18l6-6-6-6",
    "x": "M18 6 6 18M6 6l12 12",
  };

  const d = icons[name] || icons["eye"];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {d.split("M").filter(Boolean).map((part, i) => (
        <path key={i} d={`M${part}`} />
      ))}
    </svg>
  );
};

// ─── Image Placeholder ──────────────────────────────────────────────────────
const ImgPlaceholder = ({
  icon,
  label,
  className = "",
  onClick,
  src,
  render = false,
  flipX = false,
}: {
  icon: string;
  label: string;
  className?: string;
  onClick?: () => void;
  src?: string;
  render?: boolean;
  flipX?: boolean;
}) => {
  if (src) {
    return (
      <div className={`relative overflow-hidden cursor-pointer group ${className}`} onClick={onClick}>
        <img
          src={src}
          alt={label}
          style={flipX ? { transform: "scaleX(-1)" } : undefined}
          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${render ? "object-cover" : "object-contain bg-[#0e0f11] p-2"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end">
          <span className="w-full text-center text-[10px] uppercase tracking-widest text-amber-400 pb-3 px-2 font-medium drop-shadow-lg">
            {label}
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className={`img-placeholder ${className}`} onClick={onClick}>
      <Icon name={icon} size={36} className="text-amber-400 opacity-30" />
      <span className="text-[11px] uppercase tracking-widest opacity-20 text-amber-400">
        {label}
      </span>
    </div>
  );
};

// ─── Image Modal ─────────────────────────────────────────────────────────────
const ImageModal = ({
  open,
  onClose,
  total,
  current,
  onPrev,
  onNext,
  images = [],
}: {
  open: boolean;
  onClose: () => void;
  total: number;
  current: number;
  onPrev: () => void;
  onNext: () => void;
  images?: { src?: string; label: string }[];
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ mx: number; my: number; px: number; py: number } | null>(null);

  const resetView = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  useEffect(() => { resetView(); }, [current]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "ArrowLeft" && zoom === 1) onPrev();
      if (e.key === "ArrowRight" && zoom === 1) onNext();
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(5, parseFloat((z + 0.25).toFixed(2))));
      if (e.key === "-") setZoom((z) => { const next = Math.max(1, parseFloat((z - 0.25).toFixed(2))); if (next === 1) setPan({ x: 0, y: 0 }); return next; });
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onPrev, onNext, onClose, zoom]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom <= 1) return;
    e.preventDefault();
    setDragging(true);
    dragStart.current = { mx: e.clientX, my: e.clientY, px: pan.x, py: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging || !dragStart.current) return;
    setPan({ x: dragStart.current.px + (e.clientX - dragStart.current.mx), y: dragStart.current.py + (e.clientY - dragStart.current.my) });
  };

  const handleMouseUp = () => { setDragging(false); dragStart.current = null; };

  const currentImage = images[current] ?? { label: "" };
  const zoomPct = Math.round(zoom * 100);

  return (
    <div
      className={`image-modal ${open ? "active" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Toolbar — zoom controls + close */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[10001] flex items-center gap-2 bg-[#17181c]/90 border border-amber-400/20 rounded-full px-4 py-2 backdrop-blur-sm">
        <button
          onClick={() => { setZoom((z) => { const next = Math.max(1, parseFloat((z - 0.25).toFixed(2))); if (next === 1) setPan({ x: 0, y: 0 }); return next; }); }}
          disabled={zoom <= 1}
          className="w-7 h-7 flex items-center justify-center rounded-full text-amber-400 hover:bg-amber-400/10 disabled:opacity-30 transition-colors text-lg font-bold"
        >−</button>
        <span className="text-amber-400 text-xs font-mono w-12 text-center">{zoomPct}%</span>
        <button
          onClick={() => setZoom((z) => Math.min(5, parseFloat((z + 0.25).toFixed(2))))}
          disabled={zoom >= 5}
          className="w-7 h-7 flex items-center justify-center rounded-full text-amber-400 hover:bg-amber-400/10 disabled:opacity-30 transition-colors text-lg font-bold"
        >+</button>
        {zoom > 1 && (
          <button onClick={resetView} className="text-[10px] uppercase tracking-wider text-amber-400/60 hover:text-amber-400 transition-colors px-2 border-l border-amber-400/20 ml-1 pl-3">
            Reset
          </button>
        )}
        <div className="w-px h-4 bg-amber-400/20 mx-1" />
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-full text-amber-400 hover:bg-amber-400/10 transition-colors"
          title="Fechar (Esc)"
        >
          <Icon name="x" size={16} />
        </button>
      </div>

      {/* Nav prev */}
      <button
        className="image-modal-nav fixed left-4 top-1/2 -translate-y-1/2 z-[10001]"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        disabled={current === 0}
      >
        <Icon name="chevron-left" size={24} />
      </button>

      {/* Image area — drag only, no scroll zoom */}
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "default" }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {currentImage?.src ? (
          <img
            src={currentImage.src}
            alt={currentImage.label}
            draggable={false}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "center center",
              transition: dragging ? "none" : "transform 0.15s ease",
              maxWidth: "92vw",
              maxHeight: "88vh",
              objectFit: "contain",
              userSelect: "none",
            }}
          />
        ) : (
          <div className="text-center opacity-30 p-16">
            <Icon name="image" size={64} className="mx-auto mb-4 text-amber-400" />
            <p className="text-amber-400 text-sm uppercase tracking-widest">{currentImage?.label || "Imagem"}</p>
          </div>
        )}
      </div>

      {/* Nav next */}
      <button
        className="image-modal-nav fixed right-4 top-1/2 -translate-y-1/2 z-[10001]"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        disabled={current === total - 1}
      >
        <Icon name="chevron-right" size={24} />
      </button>

      {/* Caption */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[10001] flex flex-col items-center gap-1 max-w-[90vw]">
        <span className="hidden md:block bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full text-[10px] text-amber-400 uppercase tracking-widest text-center max-w-full truncate">
          {currentImage?.label}
        </span>
        <span className="bg-amber-400/10 border border-amber-400/30 px-4 py-1.5 rounded-full text-[10px] text-amber-400 uppercase tracking-widest whitespace-nowrap">
          {current + 1} / {total}
        </span>
      </div>
    </div>
  );
};

// ─── Fade In Wrapper ─────────────────────────────────────────────────────────
const FadeIn = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ─── Hero Section ────────────────────────────────────────────────────────────
const Hero = () => (
  <section
    id="inicio"
    className="min-h-screen flex items-center justify-center px-6 pt-16 relative overflow-hidden"
  >
    {/* Hero background image */}
    <img
      src="/hero-banner.png"
      alt="Banner"
      className="absolute inset-0 w-full h-full object-cover z-0"
      style={{ objectPosition: "center" }}
    />
    {/* Dark overlay */}
    <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(14,15,17,0.85) 60%, rgba(14,15,17,1) 100%)" }} />

    {/* Background decorative SVG */}
    <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden z-[2]">
      <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="sketch-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
          </filter>
        </defs>
        {/* Esquadro */}
        <g opacity="0.12" filter="url(#sketch-blur)">
          <polygon points="100,150 200,150 100,280" fill="none" stroke="#c8a46e" strokeWidth="2" strokeLinecap="round" />
          <line x1="110" y1="160" x2="190" y2="160" stroke="#c8a46e" strokeWidth="0.8" />
          <line x1="110" y1="180" x2="190" y2="180" stroke="#c8a46e" strokeWidth="0.8" />
        </g>
        {/* Compasso */}
        <g opacity="0.13" filter="url(#sketch-blur)">
          <circle cx="650" cy="200" r="45" fill="none" stroke="#c8a46e" strokeWidth="2" strokeLinecap="round" />
          <line x1="650" y1="155" x2="680" y2="120" stroke="#c8a46e" strokeWidth="2" strokeLinecap="round" />
          <line x1="650" y1="155" x2="620" y2="120" stroke="#c8a46e" strokeWidth="2" strokeLinecap="round" />
          <circle cx="650" cy="200" r="3" fill="#c8a46e" />
        </g>
        {/* Planta baixa esboço */}
        <g opacity="0.11" filter="url(#sketch-blur)">
          <rect x="800" y="140" width="150" height="130" fill="none" stroke="#c8a46e" strokeWidth="2" strokeLinecap="round" />
          <line x1="875" y1="140" x2="875" y2="270" stroke="#c8a46e" strokeWidth="1" strokeDasharray="3,2" opacity="0.6" />
          <line x1="800" y1="205" x2="950" y2="205" stroke="#c8a46e" strokeWidth="1" strokeDasharray="3,2" opacity="0.6" />
        </g>
        {/* Grid */}
        <g opacity="0.06" stroke="#c8a46e" strokeWidth="0.5">
          {[0, 80, 160, 240, 320, 400, 480, 560, 640, 720, 800].map((y) => (
            <line key={y} x1="0" y1={y} x2="1200" y2={y} />
          ))}
        </g>
        {/* Anotações */}
        <g opacity="0.08">
          <text x="150" y="350" fontFamily="monospace" fontSize="12" stroke="#c8a46e" fill="none" strokeWidth="0.5">1:100</text>
          <text x="700" y="650" fontFamily="monospace" fontSize="11" stroke="#c8a46e" fill="none" strokeWidth="0.5">PLANTA BAIXA</text>
        </g>
      </svg>
    </div>

    {/* Blueprint pattern */}
    <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none z-[2]" viewBox="0 0 1000 1000" preserveAspectRatio="none">
      <defs>
        <pattern id="blueprint" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          <rect x="20" y="20" width="160" height="160" fill="none" stroke="#c8a46e" strokeWidth="1" />
          <rect x="40" y="40" width="120" height="120" fill="none" stroke="#c8a46e" strokeWidth="0.5" opacity="0.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#c8a46e" strokeWidth="0.5" opacity="0.5" />
          <line x1="60" y1="100" x2="140" y2="100" stroke="#c8a46e" strokeWidth="0.5" opacity="0.3" />
          <line x1="100" y1="60" x2="100" y2="140" stroke="#c8a46e" strokeWidth="0.5" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="1000" height="1000" fill="url(#blueprint)" />
    </svg>

    {/* Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none z-[2]" style={{ background: "rgba(200,164,110,.05)", filter: "blur(120px)" }} />

    {/* Content */}
    <div className="text-center max-w-2xl relative z-20">
      <FadeIn delay={0}>
        <div className="inline-flex items-center gap-2 text-amber-400/70 text-xs uppercase tracking-[3px] mb-6 font-medium">
          <span className="w-8 h-px bg-amber-400/40" />
          Portfólio
          <span className="w-8 h-px bg-amber-400/40" />
        </div>
      </FadeIn>
      <FadeIn delay={100}>
        <h1 className="hero-title font-serif text-5xl md:text-7xl font-bold mb-4 leading-tight">
          Victor Guilherme Pedrozo
        </h1>
      </FadeIn>
      <FadeIn delay={300}>
        <p className="text-[#8b8d97] text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          Projetos arquitetônicos, estruturais e visualização técnica
        </p>
      </FadeIn>
      <FadeIn delay={400}>
        <a
          href="#projetos"
          className="inline-flex items-center gap-2 text-amber-400 px-8 py-3 rounded text-sm font-medium transition-all duration-300"
          style={{
            background: "rgba(200,164,110,.1)",
            border: "1px solid rgba(200,164,110,.3)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(200,164,110,.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(200,164,110,.1)")}
        >
          Ver projetos
          <Icon name="arrow-down" size={16} />
        </a>
      </FadeIn>
    </div>
  </section>
);

// ─── About Section ───────────────────────────────────────────────────────────
const About = () => (
  <section id="sobre" className="py-16 md:py-32 px-4 md:px-6">
    <div className="max-w-4xl mx-auto">
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Sobre mim</span>
        </div>
        <h2 className="section-title font-serif text-2xl md:text-4xl font-semibold mb-6 md:mb-12 text-[#e4e4e7]">
          Formação &amp; Interesses
        </h2>
        <p className="text-[#8b8d97] leading-relaxed text-sm md:text-base mb-8 md:mb-12 max-w-3xl">
          Engenheiro civil com forte interesse em projeto arquitetônico, projeto estrutural, modelagem 3D, representação gráfica, renders e visualização técnica. Busco integrar criatividade e precisão técnica na concepção de soluções construtivas que equilibrem estética, funcionalidade e viabilidade estrutural.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {[
            { icon: "building-2", label: "Arquitetura" },
            { icon: "git-branch", label: "Estrutural" },
            { icon: "box", label: "Modelagem 3D" },
            { icon: "image", label: "Renders" },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="rounded-lg p-5 md:p-8 text-center card-hover stat-card"
            >
              <Icon name={icon} size={36} className="mx-auto text-amber-400 mb-4" />
              <span className="text-sm text-[#8b8d97] uppercase tracking-wider font-medium">{label}</span>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── Project Card ────────────────────────────────────────────────────────────
const ProjectCard = ({ project }: { project: Project }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const allImages = [
    { src: project.mainSrc, label: project.mainLabel },
    ...project.thumbnails.map((t) => ({ src: t.src, label: t.label })),
  ];
  const totalImages = allImages.length;

  const openModal = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  return (
    <FadeIn className="mb-10 md:mb-20">
      <div
        className="card-hover stat-card rounded-xl overflow-hidden"
        style={{ border: "1px solid rgba(200,164,110,.15)" }}
      >
        <div className="p-5 md:p-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#8b8d97] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-[#24262d]">
              {project.category}
            </span>
          </div>
          <h3 className="font-serif text-xl md:text-3xl font-semibold mb-3 text-[#e4e4e7]">
            {project.title}
          </h3>
          <p className="text-[#8b8d97] text-sm md:text-base leading-relaxed max-w-2xl">{project.description}</p>
        </div>

        {/* Main image */}
        <ImgPlaceholder
          icon={project.mainIcon}
          label={project.mainLabel}
          src={project.mainSrc}
          render={project.mainRender}
          flipX={project.mainFlipX}
          className={`border-t border-b border-[#3a3c45] bg-[#0e0f11] ${project.mainRender ? "aspect-[16/9]" : "aspect-[3/2] md:aspect-[16/7]"}`}
          onClick={() => openModal(0)}
        />

        {/* Thumbnails */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px] bg-[#3a3c45]">
          {project.thumbnails.map((thumb, i) => (
            <ImgPlaceholder
              key={i}
              icon={thumb.icon}
              label={thumb.label}
              src={thumb.src}
              render={thumb.render}
              flipX={thumb.flipX}
              className={`aspect-[4/3] ${thumb.src ? "" : "bg-[#17181c]"}`}
              onClick={() => openModal(i + 1)}
            />
          ))}
        </div>
      </div>

      <ImageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        total={totalImages}
        current={modalIndex}
        images={allImages}
        onPrev={() => setModalIndex((i) => Math.max(0, i - 1))}
        onNext={() => setModalIndex((i) => Math.min(totalImages - 1, i + 1))}
      />
    </FadeIn>
  );
};

// ─── Structural Card (with modal) ────────────────────────────────────────────
const structuralItems = [
  { icon: "grid-3x3", label: "Render Estrutural — Vista Diurna", desc: "Modelo 3D da estrutura de concreto armado com lajes, vigas e pilares em perspectiva diurna.", src: "/est-foto-dia.png", render: true },
  { icon: "columns", label: "Render Estrutural — Perspectiva Noturna", desc: "Perspectiva noturna com iluminação artifical destacando os elementos estruturais — pilares, vigas e lajes.", src: "/est-noite-perspectiva.png", render: true },
  { icon: "layers", label: "Render Estrutural — Vista Frontal Noturna", desc: "Vista frontal noturna da estrutura evidenciando a modulação dos pilares e o balanço das lajes.", src: "/est-noite-frontal.png", render: true },
];

const StructuralCard = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const openModal = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
  };

  return (
    <FadeIn className="mb-10 md:mb-20">
      <div
        className="card-hover stat-card rounded-xl overflow-hidden"
        style={{ border: "1px solid rgba(200,164,110,.15)" }}
      >
        <div className="p-5 md:p-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#8b8d97] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-[#24262d]">
              Estrutural
            </span>
          </div>
          <h3 className="font-serif text-xl md:text-3xl font-semibold mb-3 text-[#e4e4e7]">
            Projeto Estrutural
          </h3>
          <p className="text-[#8b8d97] text-sm md:text-base leading-relaxed max-w-2xl">
            Modelagem e renderização 3D da estrutura de concreto armado — pilares, vigas, lajes e fundações — com visualização fotorrealista em diferentes perspectivas e condições de iluminação.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] bg-[#3a3c45]">
          {structuralItems.map(({ icon, label, desc, src, render }, i) => (
            <div key={label} className="bg-[#0e0f11] flex flex-col">
              <ImgPlaceholder
                icon={icon}
                label={label}
                src={src}
                render={render}
                className="aspect-[16/9] bg-[#0e0f11]"
                onClick={() => openModal(i)}
              />
              <div className="p-4 border-t border-[#24262d]/50">
                <p className="text-xs font-medium text-amber-400/70 uppercase tracking-wider mb-1">{label.split("—")[0].trim()}</p>
                <p className="text-xs text-[#8b8d97] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        total={structuralItems.length}
        current={modalIndex}
        images={structuralItems.map((s) => ({ label: s.label, src: s.src }))}
        onPrev={() => setModalIndex((i) => Math.max(0, i - 1))}
        onNext={() => setModalIndex((i) => Math.min(structuralItems.length - 1, i + 1))}
      />
    </FadeIn>
  );
};

// ─── Projects Section ─────────────────────────────────────────────────────────
const Projects = () => (
  <section id="projetos" className="py-16 md:py-32 px-4 md:px-6">
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Projetos</span>
        </div>
        <h2 className="section-title font-serif text-2xl md:text-4xl font-semibold mb-4 text-[#e4e4e7]">
          Projetos
        </h2>
        <p className="text-[#8b8d97] mb-8 md:mb-16 max-w-lg text-sm md:text-base">
          Trabalhos desenvolvidos contemplando arquitetura, estrutura e representação gráfica.
        </p>
      </FadeIn>

      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}

      {/* Projeto Estrutural — unido com os projetos */}
      <StructuralCard />
    </div>
  </section>
);

// ─── Architecture Section ────────────────────────────────────────────────────
const Architecture = () => (
  <section id="arquitetura" className="py-16 md:py-32 px-4 md:px-6 border-t border-[#24262d]/30">
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Arquitetura</span>
        </div>
        <h2 className="section-title font-serif text-2xl md:text-4xl font-semibold mb-4 text-[#e4e4e7]">
          Planta Arquitetônica
        </h2>
        <p className="text-[#8b8d97] mb-8 md:mb-16 max-w-lg text-sm md:text-base">
          Representação técnica de plantas baixas com detalhamento de ambientes e dimensionamento.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "Planta Baixa — Pavimento Térreo", label: "Planta Baixa" },
            { title: "Planta Baixa — Pavimento Superior", label: "Planta Superior" },
          ].map(({ title, label }) => (
            <div
              key={title}
              className="card-hover stat-card rounded-xl overflow-hidden"
              style={{ border: "1px solid rgba(200,164,110,.15)" }}
            >
              <div className="p-5 border-b border-[#24262d]">
                <h4 className="font-serif text-lg font-semibold text-[#e4e4e7]">{title}</h4>
              </div>
              <ImgPlaceholder
                icon="image"
                label={label}
                className="aspect-[4/3] bg-[#0e0f11]"
              />
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── Structural Section ──────────────────────────────────────────────────────
const Structural = () => (
  <section id="estrutural" className="py-16 md:py-32 px-4 md:px-6 border-t border-[#24262d]/30">
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Estrutural</span>
        </div>
        <h2 className="font-serif text-2xl md:text-4xl font-semibold mb-4 text-[#e4e4e7]">
          Projeto Estrutural
        </h2>
        <p className="text-[#8b8d97] mb-8 md:mb-16 max-w-lg text-sm md:text-base">
          Detalhamento estrutural com representação de formas, armaduras e elementos de fundação.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: "grid-3x3", label: "Forma — Laje", desc: "Planta de forma — Laje do pavimento tipo" },
            { icon: "columns", label: "Pilares", desc: "Detalhamento de armadura dos pilares" },
            { icon: "layers", label: "Fundação", desc: "Planta de locação e cargas de fundação" },
          ].map(({ icon, label, desc }) => (
            <div
              key={label}
              className="card-hover rounded-xl overflow-hidden"
              style={{ background: "#17181c", border: "1px solid #24262d" }}
            >
              <ImgPlaceholder
                icon={icon}
                label={label}
                className="aspect-square bg-[#0e0f11]"
              />
              <div className="p-5">
                <p className="text-sm text-[#8b8d97]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── Documentation Section ────────────────────────────────────────────────────
const Documentation = () => (
  <section id="documentacao" className="py-16 md:py-32 px-4 md:px-6 border-t border-[#24262d]/30">
    <div className="max-w-6xl mx-auto">
      <FadeIn>
        <div className="flex items-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Documentação</span>
        </div>
        <h2 className="section-title font-serif text-2xl md:text-4xl font-semibold mb-4 text-[#e4e4e7]">
          Documentação Técnica
        </h2>
        <p className="text-[#8b8d97] mb-8 md:mb-16 max-w-lg text-sm md:text-base">
          Capacidades técnicas que desenvolvo e entrego em cada projeto — do conceito à execução documentada.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {[
            {
              icon: "file-text",
              title: "Memorial Descritivo",
              desc: "Elaboração de memórias descritivas completas, com especificação de materiais, sistemas construtivos e soluções projetuais adotadas em cada etapa do projeto.",
            },
            {
              icon: "calendar",
              title: "Cronograma de Obras",
              desc: "Desenvolvimento de cronogramas detalhados por fases construtivas, com planejamento temporal das etapas de execução e controle de prazos.",
            },
            {
              icon: "file-spreadsheet",
              title: "Orçamento de Obras",
              desc: "Composição de orçamentos com levantamento de quantitativos, preços unitários e estimativa de custos para o empreendimento.",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="card-hover stat-card group cursor-pointer rounded-xl overflow-hidden"
              style={{ border: "1px solid rgba(200,164,110,.15)" }}
            >
              <div className="p-5 md:p-8 text-center">
                <div className="mb-4 md:mb-6 flex justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-400/10 rounded-lg flex items-center justify-center group-hover:bg-amber-400/20 transition-all duration-300">
                    <Icon name={icon} size={26} className="text-amber-400" />
                  </div>
                </div>
                <h3 className="font-serif text-lg md:text-xl font-semibold mb-2 md:mb-3 text-[#e4e4e7]">{title}</h3>
                <p className="text-[#8b8d97] text-sm leading-relaxed">{desc}</p>
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-[#24262d]/50">
                  <span className="text-amber-400 text-xs uppercase tracking-wider font-medium">Capacidade Técnica</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── Contact Section ──────────────────────────────────────────────────────────
const Contact = () => (
  <section id="contato" className="py-16 md:py-32 px-4 md:px-6 border-t border-[#24262d]/30">
    <div className="max-w-2xl mx-auto text-center">
      <FadeIn>
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="w-10 h-px bg-amber-400/50" />
          <span className="text-amber-400 text-xs uppercase tracking-[3px] font-medium">Contato</span>
          <span className="w-10 h-px bg-amber-400/50" />
        </div>
        <h2 className="font-serif text-2xl md:text-4xl font-semibold mb-6 text-[#e4e4e7]">
          Vamos conversar?
        </h2>
        <p className="text-[#8b8d97] text-sm md:text-base mb-8 md:mb-12">
          Entre em contato para colaborações, dúvidas ou oportunidades profissionais.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="mailto:victorguilherme.p@hotmail.com"
            className="flex items-center gap-3 rounded-lg px-5 py-4 contact-link transition-colors card-hover max-w-full"
          >
            <Icon name="mail" size={18} className="text-amber-400 shrink-0" />
            <span className="text-xs md:text-sm text-[#e4e4e7] break-all">victorguilherme.p@hotmail.com</span>
          </a>
          <a
            href="tel:+5511955562491"
            className="flex items-center gap-3 rounded-lg px-6 py-4 contact-link transition-colors card-hover"
          >
            <Icon name="phone" size={20} className="text-amber-400" />
            <span className="text-sm text-[#e4e4e7]">(11) 9555-62491</span>
          </a>
        </div>
      </FadeIn>
    </div>
  </section>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handler = () => {
      const sections = ["inicio", "sobre", "projetos", "arquitetura", "estrutural", "documentacao", "contato"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "#inicio", label: "Início", id: "inicio" },
    { href: "#sobre", label: "Sobre", id: "sobre" },
    { href: "#projetos", label: "Projetos", id: "projetos" },
    { href: "#contato", label: "Contato", id: "contato" },
  ];

  const allLinks = [
    ...links,
    { href: "#documentacao", label: "Documentação", id: "documentacao" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50"
      style={{
        background: "rgba(14,15,17,.8)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(36,38,45,.5)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#inicio" className="font-serif text-lg font-semibold text-amber-400 tracking-wide">
          VGP<span className="text-[#8b8d97] font-sans text-sm ml-1">portfólio</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#8b8d97]">
          {links.map(({ href, label, id }) => (
            <a
              key={id}
              href={href}
              className={`nav-link hover:text-[#e4e4e7] transition-colors ${activeSection === id ? "active text-[#e4e4e7]" : ""}`}
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-[#8b8d97] hover:text-[#e4e4e7] transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Icon name="menu" size={22} />
        </button>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden border-t border-[#24262d]/50"
          style={{ background: "rgba(14,15,17,.95)", backdropFilter: "blur(20px)" }}
        >
          <div className="flex flex-col px-6 py-4 gap-4 text-sm text-[#8b8d97]">
            {allLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="hover:text-[#e4e4e7] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="border-t border-[#24262d]/30 py-10 px-6 text-center">
    <p className="text-xs text-[#8b8d97]/50">© 2025 — Portfólio de Engenharia Civil</p>
  </footer>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <div
      className="w-full min-h-screen blueprint-grid"
      style={{ background: "#0e0f11", color: "#e4e4e7", fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Floating accents */}
      <div className="floating-accent floating-accent-1" />
      <div className="floating-accent floating-accent-2" />
      <div className="floating-accent floating-accent-3" />

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Documentation />
      <Contact />
      <Footer />
    </div>
  );
}
