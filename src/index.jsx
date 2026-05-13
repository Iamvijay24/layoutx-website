import {
  ArrowRight,
  BarChart2,
  Box,
  Building2,
  Car,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  FileText,
  Film,
  FlaskConical,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Shield,
  Star,
  Users,
  Warehouse,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Utility: useInView hook for scroll animations ───────────────────────────
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

// ─── CSS injected into <head> for fonts & global vars ────────────────────────
const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

      :root {
        --amber: #E8A020;
        --amber-dark: #C07010;
        --amber-glow: rgba(232,160,32,0.15);
        --steel: #0D0F14;
        --steel-mid: #141820;
        --steel-card: #1A1E2A;
        --steel-border: rgba(255,255,255,0.07);
        --steel-border-hover: rgba(232,160,32,0.3);
        --text-primary: #F0EDE8;
        --text-secondary: #8A8F9E;
        --text-muted: #555A6A;
        --font-display: 'Syne', sans-serif;
        --font-body: 'DM Sans', sans-serif;
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      html { scroll-behavior: smooth; }

      body {
        background: var(--steel);
        color: var(--text-primary);
        font-family: var(--font-body);
        font-size: 16px;
        line-height: 1.6;
        overflow-x: hidden;
      }

      ::selection { background: var(--amber); color: #000; }

      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: var(--steel); }
      ::-webkit-scrollbar-thumb { background: var(--amber-dark); border-radius: 4px; }

      .fade-up {
        opacity: 0;
        transform: translateY(32px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .fade-up.visible {
        opacity: 1;
        transform: translateY(0);
      }
      .fade-up.delay-1 { transition-delay: 0.1s; }
      .fade-up.delay-2 { transition-delay: 0.2s; }
      .fade-up.delay-3 { transition-delay: 0.3s; }
      .fade-up.delay-4 { transition-delay: 0.4s; }
      .fade-up.delay-5 { transition-delay: 0.5s; }
      .fade-up.delay-6 { transition-delay: 0.6s; }

      .grid-bg {
        background-image:
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
        background-size: 60px 60px;
      }

      .amber-line {
        position: relative;
      }
      .amber-line::after {
        content: '';
        position: absolute;
        bottom: -6px;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, var(--amber), transparent);
      }

      .btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: var(--amber);
        color: #000;
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 14px;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        padding: 14px 28px;
        border: none;
        cursor: pointer;
        transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
        clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        text-decoration: none;
      }
      .btn-primary:hover {
        background: #F0B030;
        transform: translateY(-2px);
        box-shadow: 0 12px 40px rgba(232,160,32,0.3);
      }

      .btn-ghost {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: transparent;
        color: var(--text-primary);
        font-family: var(--font-display);
        font-weight: 600;
        font-size: 14px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        padding: 13px 28px;
        border: 1px solid var(--steel-border);
        cursor: pointer;
        transition: border-color 0.2s, color 0.2s, transform 0.15s;
        text-decoration: none;
      }
      .btn-ghost:hover {
        border-color: var(--amber);
        color: var(--amber);
        transform: translateY(-2px);
      }

      .card {
        background: var(--steel-card);
        border: 1px solid var(--steel-border);
        transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
      }
      .card:hover {
        border-color: var(--steel-border-hover);
        transform: translateY(-4px);
        box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(232,160,32,0.1);
      }

      .tag {
        display: inline-block;
        font-family: var(--font-display);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--amber);
        border: 1px solid rgba(232,160,32,0.3);
        padding: 4px 12px;
        margin-bottom: 16px;
      }

      @keyframes pulse-ring {
        0% { box-shadow: 0 0 0 0 rgba(232,160,32,0.4); }
        70% { box-shadow: 0 0 0 16px rgba(232,160,32,0); }
        100% { box-shadow: 0 0 0 0 rgba(232,160,32,0); }
      }

      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }

      @keyframes scan-line {
        0% { top: 0; opacity: 0.6; }
        100% { top: 100%; opacity: 0; }
      }

      .hero-orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
};

// ─── FadeUp wrapper component ─────────────────────────────────────────────────
function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`fade-up${inView ? " visible" : ""}${delay ? ` delay-${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = [
        "hero",
        "about",
        "services",
        "features",
        "testimonials",
        "contact",
      ];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Framework", href: "#services" },
    { label: "Deliverables", href: "#features" },
    { label: "Industries", href: "#industries" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(13,15,20,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--steel-border)" : "none",
        transition: "all 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: "var(--amber)",
              clipPath:
                "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: 14,
                color: "#000",
              }}
            >
              LX
            </span>
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 18,
              color: "var(--text-primary)",
              letterSpacing: "0.02em",
            }}
          >
            Layout<span style={{ color: "var(--amber)" }}>X</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div
          style={{ display: "flex", gap: 4, alignItems: "center" }}
          className="desktop-nav"
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color:
                  active === l.href.slice(1)
                    ? "var(--amber)"
                    : "var(--text-secondary)",
                textDecoration: "none",
                padding: "8px 14px",
                transition: "color 0.2s",
                borderBottom:
                  active === l.href.slice(1)
                    ? "1px solid var(--amber)"
                    : "1px solid transparent",
              }}
              onMouseEnter={(e) =>
                (e.target.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.target.style.color =
                  active === l.href.slice(1)
                    ? "var(--amber)"
                    : "var(--text-secondary)")
              }
            >
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a
            href="#contact"
            className="btn-primary nav-cta"
            style={{ fontSize: 12, padding: "10px 20px" }}
          >
            Start Sprint <ArrowRight size={14} />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="hidden max-lg:block"
            style={{
              background: "none",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
              padding: 4,
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          style={{
            background: "var(--steel-card)",
            borderTop: "1px solid var(--steel-border)",
            padding: "16px 24px 24px",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "14px 0",
                fontFamily: "var(--font-display)",
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--text-primary)",
                textDecoration: "none",
                borderBottom: "1px solid var(--steel-border)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary"
            style={{ marginTop: 20, width: "100%", justifyContent: "center" }}
          >
            Start Sprint <ArrowRight size={14} />
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      {/* Ambient orbs */}
      <div
        className="hero-orb"
        style={{
          width: 600,
          height: 600,
          background: "rgba(232,160,32,0.08)",
          top: "10%",
          right: "-10%",
        }}
      />
      <div
        className="hero-orb"
        style={{
          width: 400,
          height: 400,
          background: "rgba(30,100,200,0.06)",
          bottom: "20%",
          left: "-5%",
        }}
      />

      {/* Decorative corner marks */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 24,
          width: 40,
          height: 40,
          borderTop: "1px solid var(--amber)",
          borderLeft: "1px solid var(--amber)",
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 24,
          width: 40,
          height: 40,
          borderTop: "1px solid var(--amber)",
          borderRight: "1px solid var(--amber)",
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 24,
          width: 40,
          height: 40,
          borderBottom: "1px solid var(--amber)",
          borderLeft: "1px solid var(--amber)",
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 24,
          width: 40,
          height: 40,
          borderBottom: "1px solid var(--amber)",
          borderRight: "1px solid var(--amber)",
          opacity: 0.4,
        }}
      />

      <div
        className="hero-grid"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "80px 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}
      >
        {/* Left */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--amber)",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ width: 24, height: 1, background: "var(--amber)" }} />
            Expert-in-the-Loop AI Engineering
            <div style={{ width: 24, height: 1, background: "var(--amber)" }} />
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: 24,
              letterSpacing: "-0.02em",
            }}
          >
            20 Years of Civil{" "}
            <span style={{ color: "var(--amber)", position: "relative" }}>
              Engineering{" "}
            </span>
            Wisdom.{" "}
            <span
              style={{
                color: "var(--text-secondary)",
                fontWeight: 300,
                fontStyle: "italic",
                fontFamily: "var(--font-body)",
              }}
            >
              Accelerated by
            </span>{" "}
            Agentic AI.
          </h1>

          <p
            style={{
              fontSize: 17,
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginBottom: 36,
              maxWidth: 500,
              fontWeight: 300,
            }}
          >
            Construction-ready, compliance-validated industrial site layouts in{" "}
            <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
              days, not weeks.
            </strong>{" "}
            Our proprietary Expert-in-the-Loop AI swarm eliminates earthwork
            errors and regulatory delays.
          </p>

          <div
            className="hero-btns"
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              marginBottom: 52,
            }}
          >
            <a href="#contact" className="btn-primary">
              Secure a Feasibility Audit <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn-ghost">
              How It Works <ChevronDown size={16} />
            </a>
          </div>

          {/* Proof bar */}
          <div
            className="hero-proof"
            style={{ display: "flex", gap: 20, flexWrap: "wrap" }}
          >
            {["Warehouse", "Food Processing", "Pharma", "Automotive"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  <CheckCircle size={12} color="var(--amber)" />
                  {tag}
                </div>
              ),
            )}
          </div>
        </div>

        {/* Right — engineering mockup */}
        <div
          className="hero-mockup"
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <SiteLayoutMockup />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            fontFamily: "var(--font-display)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, var(--amber), transparent)",
          }}
        />
      </div>
    </section>
  );
}

function SiteLayoutMockup() {
  return (
    <div style={{ width: "100%", maxWidth: 520, position: "relative" }}>
      <div
        style={{
          background: "var(--steel-card)",
          border: "1px solid var(--steel-border)",
          padding: 1,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            background: "#0A0C10",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid var(--steel-border)",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
              <div
                key={c}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: c,
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 11,
              color: "var(--text-muted)",
              fontWeight: 300,
            }}
          >
            site_layout_v3.dwg — LayoutX Agent Swarm
          </span>
          <div style={{ width: 16 }} />
        </div>

        {/* Site plan SVG */}
        <svg
          viewBox="0 0 480 320"
          style={{ width: "100%", display: "block", background: "#08090D" }}
        >
          {/* Grid */}
          {[...Array(9)].map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={i * 40}
              x2="480"
              y2={i * 40}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}
          {[...Array(13)].map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 40}
              y1="0"
              x2={i * 40}
              y2="320"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}

          {/* Site boundary */}
          <rect
            x="20"
            y="20"
            width="440"
            height="280"
            fill="none"
            stroke="#E8A020"
            strokeWidth="1.5"
            strokeDasharray="8,4"
          />

          {/* Main building */}
          <rect
            x="80"
            y="60"
            width="200"
            height="140"
            fill="rgba(232,160,32,0.08)"
            stroke="#E8A020"
            strokeWidth="1.2"
          />
          <text
            x="180"
            y="135"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="10"
            fontFamily="monospace"
            opacity="0.9"
          >
            MAIN FACILITY
          </text>
          <text
            x="180"
            y="148"
            textAnchor="middle"
            fill="#8A8F9E"
            fontSize="8"
            fontFamily="monospace"
          >
            28,000 sq.m
          </text>

          {/* Dock area */}
          <rect
            x="80"
            y="210"
            width="200"
            height="50"
            fill="rgba(30,100,200,0.1)"
            stroke="rgba(80,140,255,0.4)"
            strokeWidth="1"
          />
          <text
            x="180"
            y="240"
            textAnchor="middle"
            fill="rgba(130,170,255,0.8)"
            fontSize="8"
            fontFamily="monospace"
          >
            LOADING DOCKS × 8
          </text>

          {/* ETP */}
          <rect
            x="340"
            y="60"
            width="80"
            height="60"
            fill="rgba(20,180,100,0.08)"
            stroke="rgba(40,200,120,0.4)"
            strokeWidth="1"
          />
          <text
            x="380"
            y="94"
            textAnchor="middle"
            fill="rgba(40,200,120,0.8)"
            fontSize="8"
            fontFamily="monospace"
          >
            ETP ZONE
          </text>

          {/* Parking */}
          <rect
            x="340"
            y="140"
            width="100"
            height="80"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          <text
            x="390"
            y="185"
            textAnchor="middle"
            fill="rgba(255,255,255,0.3)"
            fontSize="8"
            fontFamily="monospace"
          >
            PARKING
          </text>
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={348 + i * 24}
              y1="142"
              x2={348 + i * 24}
              y2="218"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* Greenery setback */}
          <rect
            x="20"
            y="260"
            width="440"
            height="36"
            fill="rgba(20,160,80,0.06)"
            stroke="rgba(40,200,80,0.2)"
            strokeWidth="0.5"
          />
          <text
            x="240"
            y="282"
            textAnchor="middle"
            fill="rgba(40,200,80,0.5)"
            fontSize="8"
            fontFamily="monospace"
          >
            GREENERY SETBACK — 15m
          </text>

          {/* Dimension lines */}
          <line
            x1="80"
            y1="30"
            x2="280"
            y2="30"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="80"
            y1="27"
            x2="80"
            y2="33"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="280"
            y1="27"
            x2="280"
            y2="33"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <text
            x="180"
            y="26"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="7"
            fontFamily="monospace"
            opacity="0.6"
          >
            200m
          </text>

          {/* Compliance badge */}
          <rect
            x="350"
            y="240"
            width="110"
            height="32"
            fill="rgba(232,160,32,0.12)"
            stroke="rgba(232,160,32,0.4)"
            strokeWidth="0.5"
            rx="2"
          />
          <text
            x="405"
            y="252"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="8"
            fontFamily="monospace"
          >
            ✓ FLD VALIDATED
          </text>
          <text
            x="405"
            y="264"
            textAnchor="middle"
            fill="#8A8F9E"
            fontSize="7"
            fontFamily="monospace"
          >
            All setbacks confirmed
          </text>

          {/* Animated scan line */}
          <rect
            x="20"
            y="20"
            width="440"
            height="2"
            fill="url(#scanGrad)"
            opacity="0.3"
          >
            <animate
              attributeName="y"
              from="20"
              to="300"
              dur="3s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;0.1;0.4"
              dur="3s"
              repeatCount="indefinite"
            />
          </rect>
          <defs>
            <linearGradient id="scanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#E8A020" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>

        {/* Status bar */}
        <div
          style={{
            background: "#0A0C10",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid var(--steel-border)",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Cut Vol.", value: "12,480 m³" },
            { label: "Fill Vol.", value: "11,920 m³" },
            { label: "Compliance", value: "100%" },
          ].map((s) => (
            <div
              key={s.label}
              style={{ display: "flex", gap: 8, alignItems: "center" }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: "var(--text-muted)",
                  fontFamily: "monospace",
                }}
              >
                {s.label}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--amber)",
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                {s.value}
              </span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#28C840",
                animation: "pulse-ring 2s infinite",
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: "#28C840",
                fontFamily: "monospace",
              }}
            >
              Agent Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LOSS AVERSION SECTION ────────────────────────────────────────────────────
function LossAversion() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, var(--steel) 0%, #0F1118 50%, var(--steel) 100%)",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <div
          className="loss-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          {/* Left — Big number */}
          <FadeUp>
            <div style={{ position: "relative" }}>
              <div
                className="loss-ghost"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(80px, 12vw, 160px)",
                  fontWeight: 800,
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(232,160,32,0.15)",
                  letterSpacing: "-0.04em",
                  lineHeight: 0.9,
                  userSelect: "none",
                  marginBottom: -20,
                }}
              >
                $200K
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 4vw, 48px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                The Cost of a<br />
                <span style={{ color: "var(--amber)" }}>Single Mistake.</span>
              </div>
            </div>
          </FadeUp>

          {/* Right — Content */}
          <FadeUp delay={2}>
            <div className="tag">The Stakes</div>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: "var(--text-secondary)",
                marginBottom: 24,
                fontWeight: 300,
              }}
            >
              A single error in your{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                Formation Level Datum (FLD)
              </strong>{" "}
              or a missed local setback doesn't just delay your project—it costs
              a fortune in rework and idle land.
            </p>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.8,
                color: "var(--text-secondary)",
                marginBottom: 40,
                fontWeight: 300,
              }}
            >
              Most consultants take weeks to "get it right." We use{" "}
              <strong style={{ color: "var(--amber)", fontWeight: 500 }}>
                Deterministic AI
              </strong>{" "}
              to get it right the first time—ensuring your land is utilized to
              its maximum legal and physical potential.
            </p>

            <div
              className="stat-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
                background: "var(--steel-border)",
              }}
            >
              {[
                {
                  icon: <Clock size={18} />,
                  label: "Typical Delivery",
                  value: "4–8 Weeks",
                },
                {
                  icon: <Zap size={18} color="var(--amber)" />,
                  label: "LayoutX Sprint",
                  value: "48 Hours",
                },
                { icon: <X size={18} />, label: "Error Rate", value: "~12%" },
                {
                  icon: <CheckCircle size={18} color="#28C840" />,
                  label: "Validated Output",
                  value: "100%",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--steel-card)",
                    padding: "20px 24px",
                  }}
                >
                  <div
                    style={{
                      color:
                        i === 1
                          ? "var(--amber)"
                          : i === 3
                            ? "#28C840"
                            : "var(--text-muted)",
                      marginBottom: 8,
                    }}
                  >
                    {s.icon}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-display)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 22,
                      fontWeight: 700,
                      color: i === 1 ? "var(--amber)" : "var(--text-primary)",
                    }}
                  >
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── FRAMEWORK SECTION ────────────────────────────────────────────────────────
function Framework() {
  const steps = [
    {
      num: "01",
      icon: <Cpu size={24} />,
      title: "Agent Swarm Intake",
      desc: "Your land polygon and process requirements are parsed by our multi-agent system, informed by 20+ years of domain heuristics.",
    },
    {
      num: "02",
      icon: <BarChart2 size={24} />,
      title: "Deterministic Math Engine",
      desc: "Python-based spatial engines (Shapely/NumPy) enforce precision. The AI reasons the layout, but math validates every coordinate.",
    },
    {
      num: "03",
      icon: <FileText size={24} />,
      title: "Regulatory RAG Audit",
      desc: "Our RAG pipeline cross-references local building codes, greenery norms, and setback regulations—traceable and cited.",
    },
    {
      num: "04",
      icon: <Users size={24} />,
      title: "Human Validation",
      desc: "Every deliverable is reviewed by our Lead FLD Specialist before it reaches your inbox. Zero hallucinations pass through.",
    },
  ];

  return (
    <section id="services" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="tag">The Expert-in-the-Loop Framework</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 16,
              }}
            >
              We Don't Just Generate.
              <br />
              <span style={{ color: "var(--amber)" }}>We Engineer.</span>
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: 17,
                maxWidth: 540,
                margin: "0 auto",
                fontWeight: 300,
                lineHeight: 1.7,
              }}
            >
              While generic AI hallucinates geometry, LayoutX operates on a
              Fixed-Logic Framework with deterministic precision at every step.
            </p>
          </div>
        </FadeUp>

        {/* Process steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 1,
            background: "var(--steel-border)",
            marginBottom: 60,
          }}
        >
          {steps.map((s, i) => (
            <FadeUp key={s.num} delay={i + 1}>
              <div
                className="card"
                style={{
                  padding: "36px 28px",
                  height: "100%",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      color: "var(--amber)",
                      padding: 10,
                      background: "rgba(232,160,32,0.08)",
                      border: "1px solid rgba(232,160,32,0.15)",
                    }}
                  >
                    {s.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 48,
                      fontWeight: 800,
                      color: "rgba(255,255,255,0.04)",
                      lineHeight: 1,
                    }}
                  >
                    {s.num}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 17,
                    fontWeight: 700,
                    marginBottom: 12,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Decoupled pattern callout */}
        <FadeUp>
          <div
            className="callout-box"
            style={{
              background:
                "linear-gradient(135deg, rgba(232,160,32,0.06) 0%, transparent 60%)",
              border: "1px solid rgba(232,160,32,0.2)",
              padding: "40px 48px",
              display: "flex",
              alignItems: "center",
              gap: 32,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "0 0 auto" }}>
              <Shield size={40} color="var(--amber)" />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 11,
                  color: "var(--amber)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                The Decoupled Agentic Pattern
              </div>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  fontWeight: 300,
                  maxWidth: 600,
                }}
              >
                Our architecture separates the{" "}
                <strong
                  style={{ color: "var(--text-primary)", fontWeight: 500 }}
                >
                  AI reasoning layer
                </strong>{" "}
                from the{" "}
                <strong
                  style={{ color: "var(--text-primary)", fontWeight: 500 }}
                >
                  deterministic math engine
                </strong>
                . This ensures the creative intelligence of our agent swarm
                never compromises the engineering precision your project
                demands.
              </p>
            </div>
            <a
              href="#contact"
              className="btn-primary"
              style={{ flex: "0 0 auto", whiteSpace: "nowrap" }}
            >
              Learn More <ArrowRight size={14} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// ─── DELIVERABLES ─────────────────────────────────────────────────────────────
function Deliverables() {
  const items = [
    {
      icon: <FileText size={20} />,
      title: "Engineering-Grade DWG",
      desc: "Layered 2D CAD files ready for your local architect, with precise coordinates and compliance layers.",
      badge: "AutoCAD Ready",
    },
    {
      icon: <Box size={20} />,
      title: "BIM-Ready Revit (RVT)",
      desc: "High-fidelity 3D models for immediate structural integration and clash detection.",
      badge: "BIM Level 2",
    },
    {
      icon: <BarChart2 size={20} />,
      title: "Optimized Earthwork Report",
      desc: "Precise Cut & Fill volumes calculated to slash site-preparation costs.",
      badge: "Cost Saver",
    },
    {
      icon: <Shield size={20} />,
      title: "Regulatory RAG Audit",
      desc: "A traceable report citing local building codes, greenery norms, and setback requirements.",
      badge: "Compliance",
    },
    {
      icon: <Film size={20} />,
      title: "1:15 Cinematic Walkthrough",
      desc: "A digital twin video walkthrough to secure stakeholder and board approval on the first presentation.",
      badge: "Board-Ready",
    },
    {
      icon: <Layers size={20} />,
      title: "Industry Profile JSON",
      desc: "A portable configuration file encoding all site parameters for future iterations and modifications.",
      badge: "Modular",
    },
  ];

  return (
    <section
      id="features"
      className="grid-bg"
      style={{ padding: "100px 24px", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(232,160,32,0.04) 0%, transparent 60%)",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="tag">Deliverables</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 16,
              }}
            >
              The <span style={{ color: "var(--amber)" }}>Board-Ready</span>{" "}
              Suite
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: 17,
                maxWidth: 480,
                margin: "0 auto",
                fontWeight: 300,
              }}
            >
              Every format your engineering team, legal reviewers, and board
              members actually need.
            </p>
          </div>
        </FadeUp>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {items.map((item, i) => (
            <FadeUp key={item.title} delay={(i % 3) + 1}>
              <div
                className="card"
                style={{ padding: "28px 28px", cursor: "default" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      color: "var(--amber)",
                      padding: 10,
                      background: "rgba(232,160,32,0.08)",
                      border: "1px solid rgba(232,160,32,0.15)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      background: "rgba(232,160,32,0.1)",
                      color: "var(--amber)",
                      border: "1px solid rgba(232,160,32,0.2)",
                      padding: "3px 10px",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 16,
                    fontWeight: 700,
                    marginBottom: 10,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── INDUSTRIES ───────────────────────────────────────────────────────────────
function Industries() {
  const [active, setActive] = useState(0);
  const industries = [
    {
      icon: <Building2 size={20} />,
      label: "Food Plants",
      headline: "Hygiene-First Layout Engineering",
      bullets: [
        "Hygiene zone segregation and contamination flow prevention",
        "Cold storage adjacency and thermal envelope optimization",
        "ETP placement and wastewater pathway validation",
        "FSSAI and local food safety compliance audit",
      ],
      color: "#28C840",
    },
    {
      icon: <Warehouse size={20} />,
      label: "Warehousing",
      headline: "Maximum Storage Density & Flow",
      bullets: [
        "Dock leveling and truck apron turning radii calculation",
        "Racking clearance and sprinkler height validation",
        "Mezzanine feasibility and loading bay optimization",
        "Fire exit and emergency access compliance",
      ],
      color: "var(--amber)",
    },
    {
      icon: <FlaskConical size={20} />,
      label: "Pharma",
      headline: "GMP-Grade Precision Planning",
      bullets: [
        "Cleanroom adjacency mapping and cross-contamination barriers",
        "HVAC atmospheric setback and pressure zone logic",
        "CGMP and WHO-TRS compliance layer generation",
        "Utilities routing (purified water, clean steam, nitrogen)",
      ],
      color: "#4A90D9",
    },
    {
      icon: <Car size={20} />,
      label: "Automotive",
      headline: "Heavy-Load Site Engineering",
      bullets: [
        "Press shop and paint booth spatial segregation",
        "Overhead crane clearance and column grid optimization",
        "Heavy vehicle logistics and component flow routing",
        "EHS and fire safety compliance for flammable zones",
      ],
      color: "#C060F0",
    },
  ];

  const ind = industries[active];

  return (
    <section id="industries" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="tag">Industry Agnostic</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 16,
              }}
            >
              One Framework.
              <br />
              <span style={{ color: "var(--amber)" }}>Every Vertical.</span>
            </h2>
          </div>
        </FadeUp>

        <div
          className="industries-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "300px 1fr",
            gap: 2,
            background: "var(--steel-border)",
          }}
        >
          {/* Tab list */}
          <div
            className="industries-tabs"
            style={{
              background: "var(--steel-card)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {industries.map((ind, i) => (
              <button
                key={ind.label}
                onClick={() => setActive(i)}
                className={`industry-tab${active === i ? " tab-active" : ""}`}
                style={{
                  "--tab-color": industries[i].color,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "22px 24px",
                  background:
                    active === i ? "rgba(232,160,32,0.06)" : "transparent",
                  border: "none",
                  borderLeft:
                    active === i
                      ? `2px solid ${industries[i].color}`
                      : "2px solid transparent",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                  borderBottom:
                    i < industries.length - 1
                      ? "1px solid var(--steel-border)"
                      : "none",
                }}
              >
                <span
                  style={{
                    color:
                      active === i ? industries[i].color : "var(--text-muted)",
                    transition: "color 0.2s",
                  }}
                >
                  {ind.icon}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    fontWeight: active === i ? 700 : 500,
                    color:
                      active === i
                        ? "var(--text-primary)"
                        : "var(--text-secondary)",
                    letterSpacing: "0.02em",
                    transition: "all 0.2s",
                  }}
                >
                  {ind.label}
                </span>
                {active === i && (
                  <ChevronRight
                    size={14}
                    style={{ marginLeft: "auto", color: "var(--text-muted)" }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div
            style={{ background: "var(--steel-card)", padding: "40px 48px" }}
          >
            <div style={{ color: ind.color, marginBottom: 16 }}>{ind.icon}</div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 28,
              }}
            >
              {ind.headline}
            </h3>
            <div
              className="industry-bullets"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {ind.bullets.map((b, i) => (
                <div
                  key={i}
                  style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      background: `${ind.color}22`,
                      border: `1px solid ${ind.color}55`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <CheckCircle size={9} color={ind.color} />
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      fontWeight: 300,
                    }}
                  >
                    {b}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 36,
                paddingTop: 28,
                borderTop: "1px solid var(--steel-border)",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Leaf size={14} color={ind.color} />
              <span
                style={{
                  fontSize: 12,
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Industry Profile JSON auto-configures all {ind.label} parameters
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      quote:
        "LayoutX delivered a fully validated, construction-ready site plan for our 35,000 sq.m cold storage facility in under 48 hours. Our in-house team would have taken four weeks minimum.",
      name: "Vikram Nair",
      title: "VP Infrastructure",
      company: "FreshChain Logistics",
      initials: "VN",
    },
    {
      quote:
        "The earthwork optimization alone saved us ₹2.8 crore in site prep. The Cut & Fill analysis was more precise than anything our previous consultants produced.",
      name: "Anita Sharma",
      title: "Project Director",
      company: "Meridian Pharma Parks",
      initials: "AS",
    },
    {
      quote:
        "The board walkthrough video closed the approval in one meeting. We've never had a site plan presentation land like that. The 1:15 cinematic render was exceptional.",
      name: "James Thornton",
      title: "COO",
      company: "Atlas Industrial REIT",
      initials: "JT",
    },
  ];

  return (
    <section style={{ padding: "100px 24px", background: "#0A0C10" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <FadeUp>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="tag">Founder Guarantee</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 16,
              }}
            >
              Built by Engineers,{" "}
              <span style={{ color: "var(--amber)" }}>for Engineers.</span>
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: 16,
                maxWidth: 580,
                margin: "0 auto",
                fontWeight: 300,
                lineHeight: 1.7,
              }}
            >
              "We saw the friction in industrial planning — the weeks of
              back-and-forth and the 'manual' compliance checks. We built
              LayoutX to bridge the gap between world-class engineering
              expertise and the speed of Agentic AI."
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginTop: 20,
              }}
            >
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    size={14}
                    color="var(--amber)"
                    fill="var(--amber)"
                  />
                ))}
              </div>
              <span
                style={{
                  fontSize: 13,
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "0.08em",
                }}
              >
                20+ Years Domain Expertise
              </span>
            </div>
          </div>
        </FadeUp>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {testimonials.map((t, i) => (
            <FadeUp key={t.name} delay={i + 1}>
              <div
                className="card"
                style={{ padding: "32px", cursor: "default" }}
              >
                <Quote
                  size={28}
                  color="rgba(232,160,32,0.2)"
                  style={{ marginBottom: 20 }}
                />
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.75,
                    color: "var(--text-secondary)",
                    marginBottom: 28,
                    fontWeight: 300,
                    fontStyle: "italic",
                  }}
                >
                  "{t.quote}"
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    paddingTop: 20,
                    borderTop: "1px solid var(--steel-border)",
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      background: "rgba(232,160,32,0.1)",
                      border: "1px solid rgba(232,160,32,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 13,
                      color: "var(--amber)",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      {t.name}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {t.title} · {t.company}
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT / CTA ────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    industry: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "100px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 60% at 50% 100%, rgba(232,160,32,0.06) 0%, transparent 60%)",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          {/* Left */}
          <FadeUp>
            <div className="tag">Risk-Free First Step</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: 24,
                lineHeight: 1.05,
              }}
            >
              Start With a<br />
              <span style={{ color: "var(--amber)" }}>Feasibility Sprint.</span>
            </h2>
            <p
              style={{
                fontSize: 17,
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                marginBottom: 40,
                fontWeight: 300,
              }}
            >
              Don't commit to a full design yet. Let us run your land polygon
              and process requirements through our swarm. We'll deliver a
              validated site plan and earthwork estimate in{" "}
              <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                48 hours.
              </strong>
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                marginBottom: 48,
              }}
            >
              {[
                "Validated site plan PDF",
                "Preliminary earthwork estimate",
                "Regulatory red-flag report",
                "FLD datum analysis",
              ].map((item) => (
                <div
                  key={item}
                  style={{ display: "flex", gap: 12, alignItems: "center" }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      background: "rgba(232,160,32,0.1)",
                      border: "1px solid rgba(232,160,32,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle size={11} color="var(--amber)" />
                  </div>
                  <span
                    style={{
                      fontSize: 15,
                      color: "var(--text-secondary)",
                      fontWeight: 300,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: <Mail size={14} />, text: "sprint@layoutx.ai" },
                { icon: <Phone size={14} />, text: "+91 98765 43210" },
                {
                  icon: <MapPin size={14} />,
                  text: "Bangalore · Mumbai · Pune",
                },
              ].map((c) => (
                <div
                  key={c.text}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    color: "var(--text-muted)",
                    fontSize: 14,
                  }}
                >
                  <span style={{ color: "var(--amber)" }}>{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Right — Form */}
          <FadeUp delay={2}>
            <div
              className="contact-form"
              style={{
                background: "var(--steel-card)",
                border: "1px solid var(--steel-border)",
                padding: "40px",
              }}
            >
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      background: "rgba(40,200,64,0.1)",
                      border: "1px solid rgba(40,200,64,0.3)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 24px",
                    }}
                  >
                    <CheckCircle size={28} color="#28C840" />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 22,
                      fontWeight: 800,
                      marginBottom: 12,
                    }}
                  >
                    Sprint Initiated
                  </h3>
                  <p
                    style={{ color: "var(--text-secondary)", fontWeight: 300 }}
                  >
                    We'll have your feasibility report ready within 48 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 20,
                      fontWeight: 800,
                      marginBottom: 28,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Request Your 48-Hour Sprint
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {[
                      {
                        key: "name",
                        label: "Full Name",
                        placeholder: "Rajesh Kumar",
                      },
                      {
                        key: "company",
                        label: "Company",
                        placeholder: "Meridian Industries Pvt Ltd",
                      },
                      {
                        key: "email",
                        label: "Work Email",
                        placeholder: "rajesh@meridian.co",
                      },
                    ].map((f) => (
                      <div key={f.key}>
                        <label
                          style={{
                            display: "block",
                            fontSize: 11,
                            fontFamily: "var(--font-display)",
                            fontWeight: 600,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "var(--text-muted)",
                            marginBottom: 8,
                          }}
                        >
                          {f.label}
                        </label>
                        <input
                          type="text"
                          placeholder={f.placeholder}
                          value={form[f.key]}
                          onChange={(e) =>
                            setForm({ ...form, [f.key]: e.target.value })
                          }
                          style={{
                            width: "100%",
                            padding: "12px 14px",
                            background: "#0D0F14",
                            border: "1px solid var(--steel-border)",
                            color: "var(--text-primary)",
                            fontSize: 14,
                            fontFamily: "var(--font-body)",
                            outline: "none",
                            transition: "border-color 0.2s",
                          }}
                          onFocus={(e) =>
                            (e.target.style.borderColor =
                              "rgba(232,160,32,0.5)")
                          }
                          onBlur={(e) =>
                            (e.target.style.borderColor = "var(--steel-border)")
                          }
                        />
                      </div>
                    ))}

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: 11,
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--text-muted)",
                          marginBottom: 8,
                        }}
                      >
                        Industry
                      </label>
                      <select
                        value={form.industry}
                        onChange={(e) =>
                          setForm({ ...form, industry: e.target.value })
                        }
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          background: "#0D0F14",
                          border: "1px solid var(--steel-border)",
                          color: form.industry
                            ? "var(--text-primary)"
                            : "var(--text-muted)",
                          fontSize: 14,
                          fontFamily: "var(--font-body)",
                          outline: "none",
                          appearance: "none",
                          cursor: "pointer",
                        }}
                      >
                        <option value="">Select your vertical</option>
                        <option>Food Processing</option>
                        <option>Warehousing & Logistics</option>
                        <option>Pharma & Life Sciences</option>
                        <option>Automotive & EV</option>
                        <option>Other Industrial</option>
                      </select>
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: 11,
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--text-muted)",
                          marginBottom: 8,
                        }}
                      >
                        Site Brief
                      </label>
                      <textarea
                        placeholder="Describe your site area, process requirements, and any regulatory constraints..."
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        rows={3}
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          background: "#0D0F14",
                          border: "1px solid var(--steel-border)",
                          color: "var(--text-primary)",
                          fontSize: 14,
                          fontFamily: "var(--font-body)",
                          resize: "vertical",
                          outline: "none",
                          transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                          (e.target.style.borderColor = "rgba(232,160,32,0.5)")
                        }
                        onBlur={(e) =>
                          (e.target.style.borderColor = "var(--steel-border)")
                        }
                      />
                    </div>

                    <button
                      className="btn-primary"
                      onClick={handleSubmit}
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        marginTop: 8,
                        fontSize: 14,
                      }}
                    >
                      Start Your Sprint <ArrowRight size={16} />
                    </button>

                    <p
                      style={{
                        fontSize: 11,
                        color: "var(--text-muted)",
                        textAlign: "center",
                      }}
                    >
                      48-hour delivery guaranteed. No commitment required.
                    </p>
                  </div>
                </>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--steel-border)",
        padding: "60px 24px 40px",
        background: "#0A0C10",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 60,
            marginBottom: 60,
          }}
        >
          {/* Brand */}
          <div className="footer-brand">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: "var(--amber)",
                  clipPath:
                    "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: 12,
                    color: "#000",
                  }}
                >
                  LX
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "var(--text-primary)",
                }}
              >
                Layout<span style={{ color: "var(--amber)" }}>X</span>
              </span>
            </div>
            <p
              style={{
                fontSize: 14,
                color: "var(--text-muted)",
                lineHeight: 1.7,
                maxWidth: 280,
                fontWeight: 300,
              }}
            >
              Construction-ready, compliance-validated industrial site layouts.
              Powered by a proprietary Expert-in-the-Loop AI swarm.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {["LI", "TW", "GH"].map((s) => (
                <div
                  key={s}
                  style={{
                    width: 34,
                    height: 34,
                    border: "1px solid var(--steel-border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: 11,
                    fontFamily: "var(--font-display)",
                    color: "var(--text-muted)",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--amber)";
                    e.currentTarget.style.color = "var(--amber)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--steel-border)";
                    e.currentTarget.style.color = "var(--text-muted)";
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              heading: "Services",
              links: [
                "Feasibility Sprint",
                "Full Site Design",
                "Earthwork Analysis",
                "BIM Modeling",
              ],
            },
            {
              heading: "Industries",
              links: ["Food Processing", "Warehousing", "Pharma", "Automotive"],
            },
            {
              heading: "Company",
              links: ["About Us", "Case Studies", "Blog", "Contact"],
            },
          ].map((col) => (
            <div key={col.heading}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: 20,
                }}
              >
                {col.heading}
              </div>
              {col.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    display: "block",
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    marginBottom: 10,
                    transition: "color 0.2s",
                    fontWeight: 300,
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--amber)")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "var(--text-secondary)")
                  }
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="footer-bottom"
          style={{
            paddingTop: 28,
            borderTop: "1px solid var(--steel-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            © 2026 LayoutX. All rights reserved. | Built by Engineers, for
            Engineers.
          </span>
          <div className="footer-legal" style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "var(--amber)")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "var(--text-muted)")
                  }
                >
                  {l}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function Index() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <GlobalStyles />

      {/* Loading screen */}
      {loading && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--steel)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            transition: "opacity 0.4s",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 56,
                height: 56,
                background: "var(--amber)",
                clipPath:
                  "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                animation: "pulse-ring 1.2s infinite",
              }}
            >
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#000",
                }}
              >
                LX
              </span>
            </div>
            <div
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: 11,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.2)",
              }}
            >
              Initializing Agent Swarm
            </div>
          </div>
        </div>
      )}

      {/* Responsive overrides */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .nav-cta { display: none !important; }
        }
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-mockup { display: none !important; }
          .loss-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .loss-ghost { font-size: clamp(60px, 18vw, 100px) !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
          .footer-brand { grid-column: 1 / -1; }
          .industries-grid { grid-template-columns: 1fr !important; }
          .industries-tabs { flex-direction: row !important; overflow-x: auto !important; border-right: none !important; }
          .industry-tab { border-left: none !important; border-bottom: 2px solid transparent !important; white-space: nowrap; }
          .industry-tab.tab-active { border-bottom-color: var(--tab-color, var(--amber)) !important; border-left: none !important; }
          .industry-bullets { grid-template-columns: 1fr !important; }
          .callout-box { flex-direction: column !important; gap: 20px !important; padding: 28px 24px !important; }
          .callout-box .btn-primary { width: 100%; justify-content: center; }
          .hero-proof { gap: 12px !important; }
          .hero-btns { flex-direction: column !important; }
          .hero-btns .btn-primary,
          .hero-btns .btn-ghost { width: 100%; justify-content: center; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .stat-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-bottom { flex-direction: column !important; align-items: flex-start !important; }
          .footer-legal { flex-wrap: wrap !important; gap: 10px !important; }
          .contact-form { padding: 24px !important; }
        }
      `}</style>

      <Navbar />
      <main>
        <Hero />
        <LossAversion />
        <Framework />
        <Deliverables />
        <Industries />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
