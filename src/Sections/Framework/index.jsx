import { ArrowRight, BarChart2, Cpu, FileText, Shield, Users } from "lucide-react";
import FadeUp from "../../components/FadeUp";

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

export default Framework;
