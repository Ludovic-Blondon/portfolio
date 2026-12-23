import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Ludovic Blondon, développeur fullstack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Reprise des jetons de `globals.css` : `ImageResponse` ne lit pas les variables CSS. */
const colors = {
  background: "#0b0d0c",
  foreground: "#eaf3ec",
  primary: "#7cf29b",
  mutedForeground: "#9db0a4",
  borderStrong: "#2a3a2f",
};

const [pressStart2P, ibmPlexMono] = await Promise.all(
  ["PressStart2P-Regular.ttf", "IBMPlexMono-Regular.ttf"].map((file) =>
    readFile(join(process.cwd(), "assets/fonts", file)),
  ),
);

/** Image affichée par LinkedIn, les messageries, etc. quand on partage une page du site. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 40,
        background: colors.background,
        color: colors.foreground,
        fontFamily: "IBM Plex Mono",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
          padding: "52px 60px",
          border: `2px solid ${colors.borderStrong}`,
        }}
      >
        <div
          style={{
            color: colors.primary,
            fontSize: 30,
            letterSpacing: "0.2em",
          }}
        >
          DÉVELOPPEUR FULLSTACK
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 36,
            fontFamily: "Press Start 2P",
            fontSize: 92,
          }}
        >
          <div>Ludovic</div>
          <div style={{ display: "flex" }}>
            Blondon<span style={{ color: colors.primary }}>_</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: colors.mutedForeground,
            fontSize: 28,
          }}
        >
          <div>ludovicblondon.fr</div>
          <div>React · Next · TypeScript · Node</div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Press Start 2P", data: pressStart2P, weight: 400 },
        { name: "IBM Plex Mono", data: ibmPlexMono, weight: 400 },
      ],
    },
  );
}
