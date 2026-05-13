import { Quote, Star } from "lucide-react";
import FadeUp from "../../components/FadeUp";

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

export default Testimonials;
