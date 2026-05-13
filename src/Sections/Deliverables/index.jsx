import { BarChart2, Box, FileText, Film, Layers, Shield } from "lucide-react";
import FadeUp from "../../components/FadeUp";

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

export default Deliverables;
