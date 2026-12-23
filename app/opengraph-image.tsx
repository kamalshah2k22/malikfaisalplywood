import { ImageResponse } from "next/og";

export const alt = "Malik Faisal Plywood and Hardware Store, Islamabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plies = ["#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#241810" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px" }}>
          <svg width="150" height="146" viewBox="3 3 42 41" fill="none" strokeWidth="3.6" style={{ marginBottom: 40 }}>
            <path d="M5 43V8L24 25 43 8V43" stroke="#e0b36c" />
            <path d="M11 43V21L24 32.8 37 21V43" stroke="#a8743f" />
            <path d="M17 43V34L24 40.4 31 34V43" stroke="#e6d3b3" />
          </svg>
          <div style={{ display: "flex", fontSize: 30, color: "#e0b36c" }}>
            Plywood and hardware store, Islamabad
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 92, color: "#fbf8f2", fontFamily: "serif", lineHeight: 1.05 }}>
            Malik Faisal Plywood
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", height: 90 }}>
          {plies.map((c, i) => (
            <div key={i} style={{ flex: 1, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
