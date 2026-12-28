import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Prashant Bhattarai — Mechanical Engineering & Autonomous Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #101311 0%, #172018 55%, #101311 100%)",
          color: "#eeeae1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #2b3828",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: 3,
            color: "#9db08c",
          }}
        >
          <span>PRASHANT BHATTARAI</span>
          <span style={{ color: "#d9ff6a" }}>MISSISSIPPI STATE UNIVERSITY · 4.00 GPA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 72, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
            <span>Designing autonomous</span>
            <span style={{ color: "#d9ff6a", fontStyle: "italic" }}>systems.</span>
          </div>
          <div style={{ fontSize: 26, color: "#b6c0ae", lineHeight: 1.45, maxWidth: 960 }}>
            Mechanical Engineering · EcoCAR Vehicle Hardware Integration · CAVS Autonomy Research · Robotics Perception &amp; Controls
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #ffffff22",
            paddingTop: 24,
            fontSize: 20,
            color: "#99a78e",
          }}
        >
          <span>Siemens NX · SolidWorks (CSWP) · ROS2 · C++ · Isaac Sim · Six Sigma Green Belt</span>
          <span style={{ color: "#d9ff6a" }}>prashant-bhattarai.com.np</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
