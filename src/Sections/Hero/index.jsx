import { ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import SiteLayoutMockup from "../SiteLayout";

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

export default Hero;
