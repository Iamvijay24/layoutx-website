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
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 60,
            marginBottom: 60,
          }}
        >
          {/* Brand */}
          <div>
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
          <div style={{ display: "flex", gap: 20 }}>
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

export default Footer;
