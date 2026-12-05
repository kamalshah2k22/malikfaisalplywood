import { ImageResponse } from "next/og";

export const alt = "Malik Faisal Plywood — Plywood Manufacturer & Supplier";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plies = ["#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4", "#c49863", "#e7cfa4"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#2b2018" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px" }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#d9a15c", textTransform: "uppercase" }}>
            Plywood manufacturer &amp; supplier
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
