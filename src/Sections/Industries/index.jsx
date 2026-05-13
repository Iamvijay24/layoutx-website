import { Building2, Car, CheckCircle, ChevronRight, FlaskConical, Leaf, Warehouse } from "lucide-react";
import FadeUp from "../../components/FadeUp";
import { useState } from "react";

function Industries() {
  const [active, setActive] = useState(0);
  const industries = [
    {
      icon: <Building2 size={20} />, label: "Food Plants",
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
      icon: <Warehouse size={20} />, label: "Warehousing",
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
      icon: <FlaskConical size={20} />, label: "Pharma",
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
      icon: <Car size={20} />, label: "Automotive",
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
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 16 }}>
              One Framework.<br />
              <span style={{ color: "var(--amber)" }}>Every Vertical.</span>
            </h2>
          </div>
        </FadeUp>

        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 2, background: "var(--steel-border)" }}>
          {/* Tab list */}
          <div style={{ background: "var(--steel-card)", display: "flex", flexDirection: "column" }}>
            {industries.map((ind, i) => (
              <button key={ind.label} onClick={() => setActive(i)} style={{
                display: "flex", alignItems: "center", gap: 14, padding: "22px 24px",
                background: active === i ? "rgba(232,160,32,0.06)" : "transparent",
                border: "none", borderLeft: active === i ? `2px solid ${industries[i].color}` : "2px solid transparent",
                cursor: "pointer", textAlign: "left", transition: "all 0.2s",
                borderBottom: i < industries.length - 1 ? "1px solid var(--steel-border)" : "none",
              }}>
                <span style={{ color: active === i ? industries[i].color : "var(--text-muted)", transition: "color 0.2s" }}>{ind.icon}</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 14, fontWeight: active === i ? 700 : 500, color: active === i ? "var(--text-primary)" : "var(--text-secondary)", letterSpacing: "0.02em", transition: "all 0.2s" }}>{ind.label}</span>
                {active === i && <ChevronRight size={14} style={{ marginLeft: "auto", color: "var(--text-muted)" }} />}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ background: "var(--steel-card)", padding: "40px 48px" }}>
            <div style={{ color: ind.color, marginBottom: 16 }}>
              {ind.icon}
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 28 }}>
              {ind.headline}
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {ind.bullets.map((b, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 16, height: 16, background: `${ind.color}22`, border: `1px solid ${ind.color}55`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <CheckCircle size={9} color={ind.color} />
                  </div>
                  <span style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, fontWeight: 300 }}>{b}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 36, paddingTop: 28, borderTop: "1px solid var(--steel-border)", display: "flex", alignItems: "center", gap: 12 }}>
              <Leaf size={14} color={ind.color} />
              <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-display)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Industry Profile JSON auto-configures all {ind.label} parameters</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Industries;
