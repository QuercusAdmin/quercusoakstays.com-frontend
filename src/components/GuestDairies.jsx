import React, { useState } from "react";

const PRIMARY = "#b0926a";
const GOLD_BG = "#c9a84c"; // the warm gold background in image

// ─── Replace images with your actual Cloudinary URLs ───
const tiles = [
  // ROW 1
  {
    id: 1,
    type: "image-text",
    col: 1,
    row: "1 / 3", // tall — spans 2 rows
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778043267/property/69f9e2593bfd4d8a43567206/w923rjy2cachr64theae.jpg",
    text: "Stay, Explore, Repeat.",
    textPos: "top",
  },
  {
    id: 2,
    type: "image",
    col: 2,
    row: "1",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778041439/property/69f9e2593bfd4d8a43567205/dofs7p6ywxywkirptats.jpg",
    caption: "",
  },
  {
    id: 3,
    type: "image-caption",
    col: 3,
    row: "1",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778066192/property/69f9e2593bfd4d8a43567208/qkpkvvhxl1xqylfvvfyr.jpg",
    caption: "Things to do in Suwakholi, Uttarakhand",
  },
  {
    id: 4,
    type: "award",
    col: 4,
    row: "1",
    icon: "🦉",
    title: "Traveler's best choice for unique stays",
  },

  // ROW 2
  {
    id: 5,
    type: "image-text",
    col: 1, // already spanning from row 1
    skip: true,
  },
  {
    id: 6,
    type: "image-text-overlay",
    col: 2,
    row: "2",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778065081/property/69fb1e6ac05a9703f36c4d3d/dgp4awjtqb96lfhr0ipx.webp",
    text: "Feel the view",
    textPos: "bottom",
  },
  {
    id: 7,
    type: "gold-text",
    col: 3,
    row: "2",
    icon: "🍽️",
    text: "Satisfy your cravings with every delicious bite",
  },
  {
    id: 8,
    type: "image",
    col: 4,
    row: "2",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778042448/property/69fabddbc05a9703f36c4d37/rek1wyv6gc1rgsyz9dqi.jpg",
    caption: "",
  },
];

const CELL_H = 230; // px per row
const GAP = 10;

export default function GuestDiaries() {
  const [hovered, setHovered] = useState(null);

  const renderTile = (tile) => {
    if (tile.skip) return null;

    const baseStyle = {
      gridColumn: tile.col,
      gridRow: tile.row,
      borderRadius: 12,
      overflow: "hidden",
      position: "relative",
      cursor: "pointer",
    };

    /* ── IMAGE + TEXT OVERLAY (tall left card) ── */
    if (tile.type === "image-text") {
      return (
        <div key={tile.id} style={baseStyle}
          onMouseEnter={() => setHovered(tile.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <img src={tile.image} alt="" style={imgFill} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 60%)" }} />
          <div style={{ position: "absolute", top: 18, left: 18, color: "#fff", fontWeight: 700, fontSize: 22, lineHeight: 1.3, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
            {tile.text}
          </div>
          {/* decorative dashes */}
          <div style={{ position: "absolute", bottom: 80, left: 24 }}>
            <span style={{ color: "#fff", fontSize: 22, letterSpacing: 4 }}>╱╱╱</span>
          </div>
        </div>
      );
    }

    /* ── PLAIN IMAGE ── */
    if (tile.type === "image") {
      return (
        <div key={tile.id} style={baseStyle}
          onMouseEnter={() => setHovered(tile.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <img src={tile.image} alt="" style={{ ...imgFill, transform: hovered === tile.id ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
        </div>
      );
    }

    /* ── IMAGE WITH CAPTION BADGE ── */
    if (tile.type === "image-caption") {
      return (
        <div key={tile.id} style={baseStyle}
          onMouseEnter={() => setHovered(tile.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <img src={tile.image} alt="" style={{ ...imgFill, transform: hovered === tile.id ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
          {tile.caption && (
            <div style={{
              position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
              background: "rgba(0,0,0,0.65)", color: "#fff", fontSize: 11, fontWeight: 600,
              padding: "5px 10px", borderRadius: 6, whiteSpace: "nowrap", textAlign: "center",
            }}>
              {tile.caption}
            </div>
          )}
        </div>
      );
    }

    /* ── AWARD TILE (gold bg, tripadvisor style) ── */
    if (tile.type === "award") {
      return (
        <div key={tile.id} style={{ ...baseStyle, background: GOLD_BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 44, marginBottom: 10, filter: "brightness(0) invert(1)" }}>{tile.icon}</div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, lineHeight: 1.4 }}>{tile.title}</div>
        </div>
      );
    }

    /* ── IMAGE WITH BOTTOM TEXT OVERLAY ── */
    if (tile.type === "image-text-overlay") {
      return (
        <div key={tile.id} style={baseStyle}
          onMouseEnter={() => setHovered(tile.id)}
          onMouseLeave={() => setHovered(null)}
        >
          <img src={tile.image} alt="" style={{ ...imgFill, transform: hovered === tile.id ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%)" }} />
          <div style={{ position: "absolute", bottom: 14, left: 14, color: "#fff", fontWeight: 700, fontSize: 16 }}>{tile.text}</div>
          <div style={{ position: "absolute", bottom: 36, left: 18 }}>
            <span style={{ color: "#fff", fontSize: 18, letterSpacing: 3 }}>╱╱╱</span>
          </div>
        </div>
      );
    }

    /* ── GOLD TEXT TILE ── */
    if (tile.type === "gold-text") {
      return (
        <div key={tile.id} style={{ ...baseStyle, background: GOLD_BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", gap: 12 }}>
          <div style={{ fontSize: 36, color: "#fff" }}>🍽</div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 17, lineHeight: 1.5 }}>{tile.text}</div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="container-xxl py-5" id="guest-diaries" style={{ background: "#fff" }}>
      <div className="container">
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h2 style={{ fontWeight: 700, fontSize: 26, margin: 0 }}>
            Guest <span style={{ color: PRIMARY, fontStyle: "italic" }}>Diaries</span>
          </h2>
          <a href="/gallery" style={{ color: "#b0926a", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            View All
          </a>
        </div>

        {/* 4-col grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: `${CELL_H}px ${CELL_H}px`,
            gap: GAP,
          }}
          className="guest-diaries-grid"
        >
          {/* Col 1 — tall image (spans 2 rows) */}
          <div style={{ gridColumn: 1, gridRow: "1 / 3", borderRadius: 12, overflow: "hidden", position: "relative", cursor: "pointer" }}
            onMouseEnter={() => setHovered("tall")}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src="https://res.cloudinary.com/dp3w8apmx/image/upload/v1778043267/property/69f9e2593bfd4d8a43567206/w923rjy2cachr64theae.jpg"
              alt=""
              style={{ ...imgFill, transform: hovered === "tall" ? "scale(1.04)" : "scale(1)", transition: "0.4s" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 50%)" }} />
            <div style={{ position: "absolute", top: 20, left: 18, color: "#fff", fontWeight: 700, fontSize: 22, lineHeight: 1.35, textShadow: "0 2px 6px rgba(0,0,0,0.4)" }}>
              Stay,<br />Explore,<br />Repeat.
            </div>
            <div style={{ position: "absolute", bottom: 70, left: 22, color: "rgba(255,255,255,0.8)", fontSize: 20, letterSpacing: 5 }}>╱╱╱</div>
          </div>

          {/* Col 2 Row 1 — plain image */}
          <div style={{ gridColumn: 2, gridRow: 1, borderRadius: 12, overflow: "hidden", position: "relative" }}
            onMouseEnter={() => setHovered("c2r1")} onMouseLeave={() => setHovered(null)}
          >
            <img src="https://res.cloudinary.com/dp3w8apmx/image/upload/v1778041439/property/69f9e2593bfd4d8a43567205/dofs7p6ywxywkirptats.jpg"
              alt="" style={{ ...imgFill, transform: hovered === "c2r1" ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
          </div>

          {/* Col 3 Row 1 — image with caption badge */}
          <div style={{ gridColumn: 3, gridRow: 1, borderRadius: 12, overflow: "hidden", position: "relative" }}
            onMouseEnter={() => setHovered("c3r1")} onMouseLeave={() => setHovered(null)}
          >
            <img src="https://res.cloudinary.com/dp3w8apmx/image/upload/v1778066192/property/69f9e2593bfd4d8a43567208/qkpkvvhxl1xqylfvvfyr.jpg"
              alt="" style={{ ...imgFill, transform: hovered === "c3r1" ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
            <div style={{
              position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
              background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: 11, fontWeight: 600,
              padding: "5px 12px", borderRadius: 6, whiteSpace: "nowrap",
            }}>
              Things to do in Suwakholi, Uttarakhand
            </div>
          </div>

          {/* Col 4 Row 1 — award gold tile */}
          <div style={{ gridColumn: 4, gridRow: 1, borderRadius: 12, overflow: "hidden", background: GOLD_BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>🦉</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1.4 }}>
              Traveler's best choice for unique stays
            </div>
          </div>

          {/* Col 2 Row 2 — image with text overlay */}
          <div style={{ gridColumn: 2, gridRow: 2, borderRadius: 12, overflow: "hidden", position: "relative" }}
            onMouseEnter={() => setHovered("c2r2")} onMouseLeave={() => setHovered(null)}
          >
            <img src="https://res.cloudinary.com/dp3w8apmx/image/upload/v1778065081/property/69fb1e6ac05a9703f36c4d3d/dgp4awjtqb96lfhr0ipx.webp"
              alt="" style={{ ...imgFill, transform: hovered === "c2r2" ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", bottom: 40, left: 14, color: "rgba(255,255,255,0.8)", fontSize: 16, letterSpacing: 4 }}>╱╱╱</div>
            <div style={{ position: "absolute", bottom: 14, left: 14, color: "#fff", fontWeight: 700, fontSize: 16 }}>Feel the view</div>
          </div>

          {/* Col 3 Row 2 — gold text tile */}
          <div style={{ gridColumn: 3, gridRow: 2, borderRadius: 12, overflow: "hidden", background: GOLD_BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", gap: 10 }}>
            <div style={{ fontSize: 34, color: "#fff" }}>🍽</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, lineHeight: 1.5 }}>
              Satisfy your cravings with every delicious bite
            </div>
          </div>

          {/* Col 4 Row 2 — image */}
          <div style={{ gridColumn: 4, gridRow: 2, borderRadius: 12, overflow: "hidden", position: "relative" }}
            onMouseEnter={() => setHovered("c4r2")} onMouseLeave={() => setHovered(null)}
          >
            <img src="https://res.cloudinary.com/dp3w8apmx/image/upload/v1778042448/property/69fabddbc05a9703f36c4d37/rek1wyv6gc1rgsyz9dqi.jpg"
              alt="" style={{ ...imgFill, transform: hovered === "c4r2" ? "scale(1.05)" : "scale(1)", transition: "0.4s" }} />
          </div>
        </div>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          .guest-diaries-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto !important;
          }
          .guest-diaries-grid > * {
            grid-column: auto !important;
            grid-row: auto !important;
            min-height: 180px;
          }
        }
        @media (max-width: 480px) {
          .guest-diaries-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

const imgFill = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};