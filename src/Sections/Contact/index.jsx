import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import FadeUp from "../../components/FadeUp";
import { useState } from "react";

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

export default Contact;
