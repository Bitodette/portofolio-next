import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { beak, goggles, lens, mascotViewBox, shards } from "./data/mascot";

export const ogSize = { width: 1200, height: 630 };

const ink = "#0e1424";
const root = process.cwd();

function Mascot({ height }: { height: number }) {
  return (
    <svg viewBox={mascotViewBox} height={height} width={(height * 742) / 840}>
      <polygon points={lens.map((p) => p.join(" ")).join(" ")} fill="#ffb21c" />
      {shards.map((s) => (
        <polygon key={s.points} points={s.points} fill={s.tone === "ink" ? ink : "#cfe5ff"} />
      ))}
      {goggles.map((p) => <polygon key={p} points={p} fill={ink} />)}
      {beak.map((p) => <polygon key={p} points={p} fill="#ff6a2b" />)}
    </svg>
  );
}

// Link preview: the mascot on sky for the site, name plus cover on amber for a project.
export async function ogImage(project?: { name: string; role: string; cover: string }) {
  const font = await readFile(join(root, "assets/Anybody-ExtraBoldWide.ttf"));
  // The renderer can't read WebP, so the cover is converted on the way in.
  const cover =
    project &&
    `data:image/jpeg;base64,${(
      await sharp(join(root, "public", project.cover))
        .resize(760, 475, { fit: "cover", position: "top" })
        .flatten({ background: "#ffffff" })
        .jpeg({ quality: 88 })
        .toBuffer()
    ).toString("base64")}`;

  return new ImageResponse(
    project ? (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffb21c", color: ink, fontFamily: "Anybody" }}>
        <div style={{ width: 560, padding: "56px 0 56px 60px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <Mascot height={150} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 66, lineHeight: 1.05, letterSpacing: -2 }}>{project.name}</div>
            <div style={{ fontSize: 25, lineHeight: 1.35, marginTop: 22 }}>{project.role}</div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" width={760} height={475} style={{ position: "absolute", left: 610, top: 78 }} />
      </div>
    ) : (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 70px", background: "#2a88e8", color: "#f4f9ff", fontFamily: "Anybody" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, letterSpacing: -5, lineHeight: 1 }}>Faried</div>
          <div style={{ fontSize: 33, lineHeight: 1.3, marginTop: 26, width: 560, color: ink }}>I just like building stuff, I guess.</div>
        </div>
        <Mascot height={500} />
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Anybody", data: font, weight: 800, style: "normal" }] }
  );
}
