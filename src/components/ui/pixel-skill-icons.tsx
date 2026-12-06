"use client";

import type { SVGProps } from "react";

type Palette = Record<string, string>;

const DEFAULT_PALETTE: Palette = {
  X: "#1f1b16", // ink
  W: "#faf6ee", // paper highlight
  O: "#e07a3d", // warm orange (HTML, Git, Postman, Firebase)
  Y: "#ffae21", // amber/gold (JS, Vite, Firebase, Spark)
  B: "#4f7cac", // slate blue (CSS, TS, Docker, VSCode, Postgres)
  C: "#589aa8", // teal-cyan (React, Tailwind)
  G: "#5a9a4e", // botanical green (Node, GSAP, Supabase, Web3)
  R: "#cf5f4c", // terracotta (Figma, Express, Remix)
  P: "#8b6fa8", // muted plum (Solidity, Antigravity)
  M: "#6f7d86", // cool slate (GitHub, Vercel, Cursor, ETH, shadcn)
};

type PixelSprite = {
  rows: string[];
  palette?: Palette;
};

const SPRITES: Record<string, PixelSprite> = {
  HTML5: {
    rows: [
      ".XXXXXXXXXX.",
      ".XOOOOOOOOX.",
      ".XOWWWWWWOX.",
      ".XOWOOOOOOX.",
      ".XOWWWWWWOX.",
      ".XOOOOOOWOX.",
      ".XOOOOOOWOX.",
      ".XOWWWWWWOX.",
      "..XOOOOOOX..",
      "...XOOOOX...",
      "....XXXX....",
      "............",
    ],
  },
  CSS3: {
    rows: [
      ".XXXXXXXXXX.",
      ".XBBBBBBBBX.",
      ".XBWWWWWWBX.",
      ".XBBBBBBWBX.",
      ".XBWWWWWWBX.",
      ".XBBBBBBWBX.",
      ".XBBBBBBWBX.",
      ".XBWWWWWWBX.",
      "..XBBBBBBX..",
      "...XBBBBX...",
      "....XXXX....",
      "............",
    ],
  },
  JavaScript: {
    rows: [
      ".XXXXXXXXXX.",
      ".XYYYYYYYYX.",
      ".XYYYYYYYYX.",
      ".XYYYYYYYYX.",
      ".XYYYX.XXX.",
      ".XYYYX.XYYX.",
      ".XYYYX.XXYX.",
      ".X.XYX.YYXX.",
      ".X.XXY.XXYX.",
      ".XYYYYYYYYX.",
      ".XXXXXXXXXX.",
      "............",
    ],
  },
  TypeScript: {
    rows: [
      ".XXXXXXXXXX.",
      ".XBBBBBBBBX.",
      ".XBBBBBBBBX.",
      ".XBBBBBBBBX.",
      ".XBXXXBXXX.",
      ".XBBXBBXBBX.",
      ".XBBXBBXXBX.",
      ".XBBXBBBBXX.",
      ".XBBXBXXXBX.",
      ".XBBBBBBBBX.",
      ".XXXXXXXXXX.",
      "............",
    ],
  },
  "React.js": {
    rows: [
      "....XXXX....",
      "..XXCCCCXX..",
      ".XC..XX..CX.",
      "XC.XXCCXX.CX",
      "X.XCCCCCCX.X",
      "X.XCCWWCCX.X",
      "X.XCCCCCCX.X",
      "XC.XXCCXX.CX",
      ".XC..XX..CX.",
      "..XXCCCCXX..",
      "....XXXX....",
      "............",
    ],
  },
  Vite: {
    rows: [
      ".XX......XX.",
      "XBBXX..XXBBX",
      "XBBBBXXBBBBX",
      ".XBBYYYYBBX.",
      ".XBBYYYBBX..",
      "..XBBYYBBX..",
      "..XBYYYYBX..",
      "...XYYYBX...",
      "...XYYBX....",
      "....XYX.....",
      ".....X......",
      "............",
    ],
  },
  "Tailwind CSS": {
    rows: [
      "............",
      "...XXXXXX...",
      "..XCCCCCCX..",
      ".XCCXXXXCCX.",
      ".XC......CX.",
      "....XXXXXX..",
      "...XCCCCCCX.",
      "..XCCXXXXCCX",
      "..XC......CX",
      "............",
      "............",
      "............",
    ],
  },
  "Framer Motion": {
    rows: [
      "..XXXXXXXX..",
      "..XPPPPPPX..",
      "..XPPPPPX...",
      "..XPPPPX....",
      "..XPPPPPPX..",
      "..XPPXXPPX..",
      "..XPX..XPX..",
      "..XXX...XX..",
      "....XPPX....",
      ".....XX.....",
      "............",
      "............",
    ],
  },
  GSAP: {
    rows: [
      "...XXXXXX...",
      "..XGGGGGGX..",
      ".XGGGWWGGGX.",
      "XGGXX..XXGGX",
      "XGGX........",
      "XGGX..XXXX..",
      "XGGX..XGGX..",
      ".XGGGXXGGX..",
      "..XGGGGGGX..",
      "...XXXXXX...",
      "............",
      "............",
    ],
  },
  "shadcn/ui": {
    rows: [
      ".XXXXXXXXXX.",
      ".XWWWWWWWWX.",
      ".XWWWWWXXWX.",
      ".XWWWWXXWWX.",
      ".XWWWXXWWXX.",
      ".XWWXXWWXXW.",
      ".XWXXWWXXWW.",
      ".XWWXXWWWWW.",
      ".XWWWWWWWWX.",
      ".XXXXXXXXXX.",
      "............",
      "............",
    ],
  },
  "Node.js": {
    rows: [
      ".....XX.....",
      "...XXGGXX...",
      ".XXGGGGGGXX.",
      "XGGGGWWGGGGX",
      "XGGGWXXWGGGX",
      "XGGGWXXWGGGX",
      "XGGGWXXWGGGX",
      "XGGGGWWGGGGX",
      ".XXGGGGGGXX.",
      "...XXGGXX...",
      ".....XX.....",
      "............",
    ],
  },
  "Express.js": {
    rows: [
      "............",
      ".XXXXX......",
      ".XRRRRX.....",
      ".XRRXX......",
      ".XRRRRX.X.X.",
      ".XRRXX...X..",
      ".XRRRRX.X.X.",
      ".XXXXX.X...X",
      "............",
      ".XXXXXXXXXX.",
      "............",
      "............",
    ],
  },
  "Firebase Authentication": {
    rows: [
      "....XXXX....",
      "...XOOOOX...",
      "..XOOYYOOX..",
      "..XOOOOOOX..",
      "..XXXXXXXX..",
      ".XYYYYYYYYX.",
      ".XYYYXXYYYX.",
      ".XYYYXXYYYX.",
      ".XYYYYYYYYX.",
      ".XXXXXXXXXX.",
      "............",
      "............",
    ],
  },
  Firestore: {
    rows: [
      "..XXXXXXXX..",
      ".XYYYYYYYYX.",
      "..XXXXXXXX..",
      ".XOOOOOOOOX.",
      ".XOXXXXXXOX.",
      ".XOOOOOOOOX.",
      ".XOXXXXXXOX.",
      ".XYYYYYYYYX.",
      "..XXXXXXXX..",
      "............",
      "............",
      "............",
    ],
  },
  Supabase: {
    rows: [
      "......XXXX..",
      ".....XGGGX..",
      "....XGGGGX..",
      "...XGGGGX...",
      "..XGGGGGGGX.",
      ".XGGGGGGGGX.",
      "..XXXXGGGX..",
      ".....XGGX...",
      "....XGGX....",
      "....XXX.....",
      "............",
      "............",
    ],
  },
  "REST APIs": {
    rows: [
      "..XX....XX..",
      ".XBX....XBX.",
      ".XBX.XX.XBX.",
      "XBBX.XX.XBBX",
      ".XBX....XBX.",
      ".XBX.XX.XBX.",
      "XBBX.XX.XBBX",
      ".XBX....XBX.",
      "..XX....XX..",
      "............",
      "............",
      "............",
    ],
  },
  PostgreSQL: {
    rows: [
      "..XXXXXXXX..",
      ".XBBBBBBBBX.",
      "XBBWWBBWWBBX",
      "XBBBBBBBBBBX",
      "XBBBBXXBBBBX",
      ".XBBBXXBBBX.",
      "..XBBXXBBX..",
      "...XBXXBX...",
      "....XXXX....",
      "....XBBX....",
      ".....XX.....",
      "............",
    ],
  },
  Firebase: {
    rows: [
      ".....XX.....",
      "....XYYX....",
      "...XYYYYX...",
      "..XYYOOYYX..",
      "..XYYOOYYX..",
      ".XYYOOOOYYX.",
      ".XYYOOOOYYX.",
      ".XOOOOOOOOX.",
      "..XOOOOOOX..",
      "...XXXXXX...",
      "............",
      "............",
    ],
  },
  Vercel: {
    rows: [
      "............",
      ".....XX.....",
      "....XXXX....",
      "...XXXXXX...",
      "..XXXXXXXX..",
      ".XXXXXXXXXX.",
      "XXXXXXXXXXXX",
      "XXXXXXXXXXXX",
      "............",
      "............",
      "............",
      "............",
    ],
  },
  "Google Cloud Platform": {
    rows: [
      "....XXXX....",
      "..XXRRRRXX..",
      ".XRRWWWWYYX.",
      "XBBWWWWWWYYX",
      "XBBWWWWWWGGX",
      "XBBBBGGGGGGX",
      ".XXXXXXXXXX.",
      "............",
      "............",
      "............",
      "............",
      "............",
    ],
  },
  "GitHub Pages": {
    rows: [
      ".XXXXXXXXX..",
      ".XWWWWWWWXX.",
      ".XWMMMMMMWX.",
      ".XWWWWWWWWX.",
      ".XWMMMMMMWX.",
      ".XWWWWWWWWX.",
      ".XWMMMMMMWX.",
      ".XWWWWWWWWX.",
      ".XWWWWWWWWX.",
      ".XXXXXXXXXX.",
      "............",
      "............",
    ],
  },
  Git: {
    rows: [
      ".....XX.....",
      "....XOOX....",
      "...XOOOOX...",
      "..XOOXXOOX..",
      ".XOOXWWXOOX.",
      "XOOOWXXWOOOX",
      ".XOOXWWXOOX.",
      "..XOOXXOOX..",
      "...XOOOOX...",
      "....XOOX....",
      ".....XX.....",
      "............",
    ],
  },
  GitHub: {
    rows: [
      "..XX....XX..",
      ".XMMX..XMMX.",
      ".XMMMMMMMMX.",
      "XMMMMMMMMMMX",
      "XMMWWMMWWMMX",
      "XMMMMMMMMMMX",
      ".XMMMMMMMMX.",
      "..XXMMMMXX..",
      ".XMMMMMMMMX.",
      "..XX....XX..",
      "............",
      "............",
    ],
  },
  Figma: {
    rows: [
      "..XXXXXXXX..",
      ".XRRRXOOOOX.",
      ".XRRRXOOOOX.",
      "..XXXXXXXX..",
      ".XPPPXCCCCX.",
      ".XPPPXCCCCX.",
      "..XXXXXXXX..",
      ".XGGGX......",
      ".XGGGX......",
      "..XXX.......",
      "............",
      "............",
    ],
  },
  "VS Code": {
    rows: [
      "........XXX.",
      ".......XBBBX",
      ".XX...XBBBBX",
      "XBBX.XBBXBBX",
      ".XBBXBBXXBBX",
      "..XBBBX.XBBX",
      ".XBBXBBXXBBX",
      "XBBX.XBBXBBX",
      ".XX...XBBBBX",
      ".......XBBBX",
      "........XXX.",
      "............",
    ],
  },
  Postman: {
    rows: [
      "...XXXXXX...",
      "..XOOOOOOX..",
      ".XOOWWWWOOX.",
      "XOOOWXXWOOOX",
      "XOOOWWWWOOOX",
      "XOOOOXXOOOOX",
      "XOOOWWWWOOOX",
      ".XOOOOOOOOX.",
      "..XOOOOOOX..",
      "...XXXXXX...",
      "............",
      "............",
    ],
  },
  Docker: {
    rows: [
      "....XXXX....",
      "...XBBBBX...",
      ".XXXXXXXXXX.",
      ".XBBXBBXBBX.",
      "XXXXXXXXXXXX",
      "XBBBBBBBBBBX",
      "XBBWWBBBBBBX",
      "XBBBBBBBBBBX",
      ".XBBBBBBBBX.",
      "..XXXXXXXX..",
      "............",
      "............",
    ],
  },
  "Google Antigravity": {
    rows: [
      ".....XX.....",
      "....XPPX....",
      "...XPPPPX...",
      "..XPPWWPPX..",
      "..XPPWWPPX..",
      ".XPPPPPPPPX.",
      ".XPPXXXXPPX.",
      "XPPX....XPPX",
      "XXX......XXX",
      "..XYYYYYYX..",
      "............",
      "............",
    ],
  },
  Cursor: {
    rows: [
      ".XX.........",
      ".XMX........",
      ".XMMX.......",
      ".XMMMX......",
      ".XMMMMX.....",
      ".XMMMMMX....",
      ".XMMMMMMX...",
      ".XMMMMXXXX..",
      ".XMMXMMX....",
      ".XMX.XMMX...",
      ".XX...XX....",
      "............",
    ],
  },
  "Remix IDE": {
    rows: [
      "...XXXXXX...",
      "..XRRRRRRX..",
      ".XRRXXXXRRX.",
      ".XRX....XRX.",
      "..XRRRRRRX..",
      ".XRRRRRRX...",
      ".XRRX.......",
      "..XRRRRRRX..",
      "...XXXXXX...",
      "............",
      "............",
      "............",
    ],
  },
  Solidity: {
    rows: [
      ".....XX.....",
      "....XPPX....",
      "...XPPPPX...",
      "..XPPPPPPX..",
      "...XPPPPX...",
      "....XPPX....",
      ".....XX.....",
      "....XPPX....",
      "...XPPPPX...",
      "....XPPX....",
      ".....XX.....",
      "............",
    ],
  },
  Ethereum: {
    rows: [
      ".....XX.....",
      "....XMMX....",
      "...XMMMMX...",
      "..XMMWWMMX..",
      ".XMMMMMMMMX.",
      "..XMMMMMMX..",
      "...XMMMMX...",
      "..XMMMMMMX..",
      "...XMMMMX...",
      "....XMMX....",
      ".....XX.....",
      "............",
    ],
  },
  "Smart Contracts": {
    rows: [
      "..XXXXXXXX..",
      ".XWWWWWWWWX.",
      ".XWXXXXXXWX.",
      ".XWWWWWWWWX.",
      ".XWXXXXXXWX.",
      ".XWWWWWWWWX.",
      ".XWXXXXWWGX.",
      ".XWWWWWWGGX.",
      ".XWWWWWWWWX.",
      "..XXXXXXXX..",
      "............",
      "............",
    ],
  },
  SpacetimeDB: {
    rows: [
      "........XXX.",
      "....XXXXCCX.",
      "..XXCCCCX...",
      ".XCCXXXXCCX.",
      "XCCXCCCCXCCX",
      "XCCXCCCCXCCX",
      ".XCCXXXXCCX.",
      "...XCCCCXX..",
      ".XCCXXXX....",
      ".XXX........",
      "............",
      "............",
    ],
  },
  "Web3.js": {
    rows: [
      "..XX....XX..",
      ".XGGX..XGGX.",
      "..XX.XX.XX..",
      "....XGGX....",
      "..XX.XX.XX..",
      ".XGGX..XGGX.",
      "..XX.XX.XX..",
      "....XGGX....",
      ".....XX.....",
      "............",
      "............",
      "............",
    ],
  },
};

export function PixelTechIcon({
  name,
  className = "h-7 w-7",
  ...props
}: { name: string } & SVGProps<SVGSVGElement>) {
  const sprite = SPRITES[name] ?? SPRITES["REST APIs"];
  const palette = sprite.palette ?? DEFAULT_PALETTE;
  const height = sprite.rows.length;
  const width = sprite.rows[0]?.length ?? 12;

  const groups: Record<string, string[]> = {};
  sprite.rows.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === ".") return;
      const color = palette[cell];
      if (!color) return;
      if (!groups[color]) groups[color] = [];
      groups[color].push(`M${x} ${y}h1v1h-1z`);
    });
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden
      className={className}
      {...props}
    >
      {Object.entries(groups).map(([fill, paths]) => (
        <path key={fill} d={paths.join("")} fill={fill} />
      ))}
    </svg>
  );
}
