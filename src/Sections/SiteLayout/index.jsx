function SiteLayoutMockup() {
  return (
    <div style={{ width: "100%", maxWidth: 520, position: "relative" }}>
      <div
        style={{
          background: "var(--steel-card)",
          border: "1px solid var(--steel-border)",
          padding: 1,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            background: "#0A0C10",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid var(--steel-border)",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
              <div
                key={c}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: c,
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 11,
              color: "var(--text-muted)",
              fontWeight: 300,
            }}
          >
            site_layout_v3.dwg — LayoutX Agent Swarm
          </span>
          <div style={{ width: 16 }} />
        </div>

        {/* Site plan SVG */}
        <svg
          viewBox="0 0 480 320"
          style={{ width: "100%", display: "block", background: "#08090D" }}
        >
          {/* Grid */}
          {[...Array(9)].map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={i * 40}
              x2="480"
              y2={i * 40}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}
          {[...Array(13)].map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 40}
              y1="0"
              x2={i * 40}
              y2="320"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          ))}

          {/* Site boundary */}
          <rect
            x="20"
            y="20"
            width="440"
            height="280"
            fill="none"
            stroke="#E8A020"
            strokeWidth="1.5"
            strokeDasharray="8,4"
          />

          {/* Main building */}
          <rect
            x="80"
            y="60"
            width="200"
            height="140"
            fill="rgba(232,160,32,0.08)"
            stroke="#E8A020"
            strokeWidth="1.2"
          />
          <text
            x="180"
            y="135"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="10"
            fontFamily="monospace"
            opacity="0.9"
          >
            MAIN FACILITY
          </text>
          <text
            x="180"
            y="148"
            textAnchor="middle"
            fill="#8A8F9E"
            fontSize="8"
            fontFamily="monospace"
          >
            28,000 sq.m
          </text>

          {/* Dock area */}
          <rect
            x="80"
            y="210"
            width="200"
            height="50"
            fill="rgba(30,100,200,0.1)"
            stroke="rgba(80,140,255,0.4)"
            strokeWidth="1"
          />
          <text
            x="180"
            y="240"
            textAnchor="middle"
            fill="rgba(130,170,255,0.8)"
            fontSize="8"
            fontFamily="monospace"
          >
            LOADING DOCKS × 8
          </text>

          {/* ETP */}
          <rect
            x="340"
            y="60"
            width="80"
            height="60"
            fill="rgba(20,180,100,0.08)"
            stroke="rgba(40,200,120,0.4)"
            strokeWidth="1"
          />
          <text
            x="380"
            y="94"
            textAnchor="middle"
            fill="rgba(40,200,120,0.8)"
            fontSize="8"
            fontFamily="monospace"
          >
            ETP ZONE
          </text>

          {/* Parking */}
          <rect
            x="340"
            y="140"
            width="100"
            height="80"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          <text
            x="390"
            y="185"
            textAnchor="middle"
            fill="rgba(255,255,255,0.3)"
            fontSize="8"
            fontFamily="monospace"
          >
            PARKING
          </text>
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={348 + i * 24}
              y1="142"
              x2={348 + i * 24}
              y2="218"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          ))}

          {/* Greenery setback */}
          <rect
            x="20"
            y="260"
            width="440"
            height="36"
            fill="rgba(20,160,80,0.06)"
            stroke="rgba(40,200,80,0.2)"
            strokeWidth="0.5"
          />
          <text
            x="240"
            y="282"
            textAnchor="middle"
            fill="rgba(40,200,80,0.5)"
            fontSize="8"
            fontFamily="monospace"
          >
            GREENERY SETBACK — 15m
          </text>

          {/* Dimension lines */}
          <line
            x1="80"
            y1="30"
            x2="280"
            y2="30"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="80"
            y1="27"
            x2="80"
            y2="33"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <line
            x1="280"
            y1="27"
            x2="280"
            y2="33"
            stroke="#E8A020"
            strokeWidth="0.5"
            opacity="0.4"
          />
          <text
            x="180"
            y="26"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="7"
            fontFamily="monospace"
            opacity="0.6"
          >
            200m
          </text>

          {/* Compliance badge */}
          <rect
            x="350"
            y="240"
            width="110"
            height="32"
            fill="rgba(232,160,32,0.12)"
            stroke="rgba(232,160,32,0.4)"
            strokeWidth="0.5"
            rx="2"
          />
          <text
            x="405"
            y="252"
            textAnchor="middle"
            fill="#E8A020"
            fontSize="8"
            fontFamily="monospace"
          >
            ✓ FLD VALIDATED
          </text>
          <text
            x="405"
            y="264"
            textAnchor="middle"
            fill="#8A8F9E"
            fontSize="7"
            fontFamily="monospace"
          >
            All setbacks confirmed
          </text>

          {/* Animated scan line */}
          <rect
            x="20"
            y="20"
            width="440"
            height="2"
            fill="url(#scanGrad)"
            opacity="0.3"
          >
            <animate
              attributeName="y"
              from="20"
              to="300"
              dur="3s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.4;0.1;0.4"
              dur="3s"
              repeatCount="indefinite"
            />
          </rect>
          <defs>
            <linearGradient id="scanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#E8A020" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>

        {/* Status bar */}
        <div
          style={{
            background: "#0A0C10",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid var(--steel-border)",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Cut Vol.", value: "12,480 m³" },
            { label: "Fill Vol.", value: "11,920 m³" },
            { label: "Compliance", value: "100%" },
          ].map((s) => (
            <div
              key={s.label}
              style={{ display: "flex", gap: 8, alignItems: "center" }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: "var(--text-muted)",
                  fontFamily: "monospace",
                }}
              >
                {s.label}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--amber)",
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                {s.value}
              </span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#28C840",
                animation: "pulse-ring 2s infinite",
              }}
            />
            <span
              style={{
                fontSize: 10,
                color: "#28C840",
                fontFamily: "monospace",
              }}
            >
              Agent Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SiteLayoutMockup;
