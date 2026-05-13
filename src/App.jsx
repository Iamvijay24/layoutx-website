import { useEffect, useState } from "react";
import Contact from "./Sections/Contact";
import Deliverables from "./Sections/Deliverables";
import Footer from "./Sections/Footer";
import Framework from "./Sections/Framework";
import Hero from "./Sections/Hero";
import Industries from "./Sections/Industries";
import LossAversion from "./Sections/LossAversion";
import Navbar from "./Sections/Navbar";
import Testimonials from "./Sections/Testimonials";
import GlobalStyles from "./styles/GlobalStyles";

export default function App() {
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
        }
        @media (max-width: 768px) {
          #hero > div > div,
          #about > div > div,
          #contact > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
          #industries > div > div:last-child { grid-template-columns: 1fr !important; }
          #industries > div > div:last-child > div:first-child { flex-direction: row; display: flex; overflow-x: auto; }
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
