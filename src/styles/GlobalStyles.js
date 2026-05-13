import { useEffect } from "react";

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

export default GlobalStyles;
