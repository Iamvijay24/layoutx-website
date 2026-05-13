import { CheckCircle, Clock, X, Zap } from "lucide-react";
import FadeUp from "../../components/FadeUp";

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

export default LossAversion;
