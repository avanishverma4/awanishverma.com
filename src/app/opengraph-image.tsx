import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, projects, ui } from "@/content/site";

// Share image, generated at build time from the content file so the facts stay in sync. It matches the
// site: Mona Sans (ImageResponse reads .woff, not .woff2; Monaspace Neon's contextual alternates are a
// font table ImageResponse cannot parse, so the labels use tracked Mona Sans), the dark theme's colours
// and indigo accent (literal values: ImageResponse cannot read CSS variables), and the DOCTO cover as
// the featured work, bleeding off the right edge like the hero demo.
export const alt = ui.meta.imageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));
const featured = projects[0];

export default async function OpengraphImage() {
  const [monaRegular, monaSemiBold, cover] = await Promise.all([
    font("mona-sans", "mona-sans-latin-400-normal.woff"),
    font("mona-sans", "mona-sans-latin-600-normal.woff"),
    readFile(join(process.cwd(), "public", featured.cover.src), "base64"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#141414", color: "#e6e6e6", fontFamily: "Mona Sans" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 640, padding: "0 0 0 72px" }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, color: "#9fa8da", textTransform: "uppercase" }}>{ui.hero.role}</div>
          <div style={{ marginTop: 20, fontSize: 72, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "#a3a3a3" }}>{ui.hero.summary}</div>
          <div style={{ marginTop: 48, display: "flex", gap: 48 }}>
            {ui.hero.facts.map((fact) => (
              <div key={fact.label} style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #303030", paddingTop: 14 }}>
                <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: -1 }}>{fact.value}</div>
                <div style={{ marginTop: 4, fontSize: 20, color: "#a3a3a3" }}>{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", left: 700, top: 72, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 18, letterSpacing: 2, color: "#9fa8da", textTransform: "uppercase" }}>
            {`Featured · ${featured.title.split(" — ")[0]}`}
          </div>
          <img
            src={`data:image/jpeg;base64,${cover}`}
            width={760}
            height={Math.round((760 * featured.cover.height) / featured.cover.width)}
            alt=""
            style={{ marginTop: 18, borderRadius: 16, border: "1px solid #303030", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mona Sans", data: monaRegular, weight: 400, style: "normal" },
        { name: "Mona Sans", data: monaSemiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
