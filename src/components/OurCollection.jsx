import React, { useState, useRef, useEffect } from "react";

const PRIMARY = "#b0926a";

// Replace these with your actual badge-category images and labels
const collections = [
  {
    label: "Newly Launched",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778041439/property/69f9e2593bfd4d8a43567205/dofs7p6ywxywkirptats.jpg",
    link: "/properties?badge=Newly+Launched",
  },
  {
    label: "Budget Friendly Homes",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778065081/property/69fb1e6ac05a9703f36c4d3d/dgp4awjtqb96lfhr0ipx.webp",
    link: "/properties?badge=Budget+Friendly",
  },
  {
    label: "Our Premium properties",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778008688/property/69f9e2593bfd4d8a43567207/stgkq36lbwlxezy1eg9y.jpg",
    link: "/properties?badge=Luxury+Collection",
  },
  {
    label: "Estates",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778043267/property/69f9e2593bfd4d8a43567206/w923rjy2cachr64theae.jpg",
    link: "/properties?badge=Heritage+Properties",
  },
  {
    label: "Nature Retreats",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778066192/property/69f9e2593bfd4d8a43567208/qkpkvvhxl1xqylfvvfyr.jpg",
    link: "/properties?badge=Nature+Retreat",
  },
  {
    label: "Romantic Hideaways",
    image: "https://res.cloudinary.com/dp3w8apmx/image/upload/v1778042448/property/69fabddbc05a9703f36c4d37/rek1wyv6gc1rgsyz9dqi.jpg",
    link: "/properties?badge=Romantic+Hideaways",
  },
];

const CARD_WIDTH = 260; // px per card
const GAP = 16;
const VISIBLE_CARDS = 4;

export default function OurCollection() {
  const [offset, setOffset] = useState(0);
  const maxOffset = collections.length - VISIBLE_CARDS;
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goLeft = () => setOffset((p) => Math.max(0, p - 1));
  const goRight = () => setOffset((p) => Math.min(maxOffset, p + 1));

  const visibleCount = isMobile ? 1 : VISIBLE_CARDS;

  return (
    <div className="container-xxl py-5" id="our-collection" style={{ background: "#fff" }}>
      <div className="container">
        {/* Header */}
        <h2 style={{ fontWeight: 700, fontSize: 26, marginBottom: 24 }}>
          Our <span style={{ color: PRIMARY, fontStyle: "italic" }}>Collection</span>
        </h2>

        {/* Slider wrapper */}
        <div style={{ position: "relative" }}>
          {/* Left Arrow */}
          {offset > 0 && (
            <button onClick={goLeft} style={{ ...circleArrow, left: -16 }}>
              ‹
            </button>
          )}

          {/* Overflow container */}
          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                gap: GAP,
                transform: `translateX(-${offset * (CARD_WIDTH + GAP)}px)`,
                transition: "transform 0.4s ease",
              }}
            >
              {collections.map((col, i) => (
                <a
                  key={i}
                  href={col.link}
                  style={{
                    minWidth: isMobile ? "90vw" : CARD_WIDTH,
                    maxWidth: isMobile ? "90vw" : CARD_WIDTH,
                    height: 360,
                    borderRadius: 14,
                    overflow: "hidden",
                    position: "relative",
                    display: "block",
                    flexShrink: 0,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={col.image}
                    alt={col.label}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.4s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />

                  {/* Dark gradient bottom */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)",
                    }}
                  />

                  {/* Label */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 18,
                      left: 16,
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: 16,
                      lineHeight: 1.3,
                      maxWidth: "80%",
                    }}
                  >
                    {col.label}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          {offset < maxOffset && (
            <button onClick={goRight} style={{ ...circleArrow, right: -16 }}>
              ›
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const circleArrow = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  width: 40,
  height: 40,
  borderRadius: "50%",
  border: "none",
  background: "#b0926a",
  color: "#fff",
  fontSize: 22,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
  padding: 0,
  lineHeight: 1,
};
