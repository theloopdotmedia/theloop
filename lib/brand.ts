/**
 * Loop brand geometry — the single source for every logo rendering.
 *
 * The wordmark is outlined from Geist Medium (1000 units per em), so the
 * ring of the mark IS the first "o" of "loop": same height, weight and
 * baseline as the letters beside it. Coordinates are font units with the
 * baseline at y = 0 (negative y is up).
 */

/** Wordmark viewBox: ascender (710) to descender (150), first ink to last. */
export const WORDMARK_VIEWBOX = "75 -710 1955 860";
export const WORDMARK_ASPECT = 1955 / 860;

/** Individual letter outlines, in order, positioned with Geist kerning. */
export const GLYPHS = [
  {
    char: "l",
    d: "M192 0Q137 0 106-28Q75-56 75-113L75-113L76-710L182-710L182-123Q182-87 218-87L218-87L261-87L261 0L192 0Z",
  },
  {
    char: "o",
    d: "M587 12Q511 12 454-22Q397-56 365.5-119Q334-182 334-266L334-266Q334-350 365.5-413Q397-476 454-510Q511-544 587-544L587-544Q662-544 719.5-509.5Q777-475 808-412.5Q839-350 839-266L839-266Q839-182 808-119.5Q777-57 719.5-22.5Q662 12 587 12L587 12ZM587-80Q654-80 691.5-129Q729-178 729-266L729-266Q729-354 691.5-403Q654-452 587-452L587-452Q520-452 482-403Q444-354 444-266L444-266Q444-178 482-129Q520-80 587-80L587-80Z",
  },
  {
    char: "o",
    d: "M1174 12Q1098 12 1041-22Q984-56 952.5-119Q921-182 921-266L921-266Q921-350 952.5-413Q984-476 1041-510Q1098-544 1174-544L1174-544Q1249-544 1306.5-509.5Q1364-475 1395-412.5Q1426-350 1426-266L1426-266Q1426-182 1395-119.5Q1364-57 1306.5-22.5Q1249 12 1174 12L1174 12ZM1174-80Q1241-80 1278.5-129Q1316-178 1316-266L1316-266Q1316-354 1278.5-403Q1241-452 1174-452L1174-452Q1107-452 1069-403Q1031-354 1031-266L1031-266Q1031-178 1069-129Q1107-80 1174-80L1174-80Z",
  },
  {
    char: "p",
    d: "M1539 150L1539-532L1639-532L1641-451Q1664-496 1706-520Q1748-544 1802-544L1802-544Q1877-544 1928.5-507Q1980-470 2005-407Q2030-344 2030-266L2030-266Q2030-189 2004.5-126Q1979-63 1928-25.5Q1877 12 1802 12L1802 12Q1750 12 1708-10.5Q1666-33 1645-72L1645-72L1645 150L1539 150ZM1783-80Q1847-80 1883.5-129.5Q1920-179 1920-266L1920-266Q1920-353 1883.5-402.5Q1847-452 1783-452L1783-452Q1718-452 1681.5-404.5Q1645-357 1645-266L1645-266Q1645-175 1681.5-127.5Q1718-80 1783-80L1783-80Z",
  },
] as const;

/** Horizontal offset of the first "o" (the one carrying the dot). */
export const RING_OFFSET_X = 290;

/** The "o" on its own at x = 0 — the standalone mark. */
export const MARK_PATH =
  "M297 12Q221 12 164-22Q107-56 75.5-119Q44-182 44-266L44-266Q44-350 75.5-413Q107-476 164-510Q221-544 297-544L297-544Q372-544 429.5-509.5Q487-475 518-412.5Q549-350 549-266L549-266Q549-182 518-119.5Q487-57 429.5-22.5Q372 12 297 12L297 12ZM297-80Q364-80 401.5-129Q439-178 439-266L439-266Q439-354 401.5-403Q364-452 297-452L297-452Q230-452 192-403Q154-354 154-266L154-266Q154-178 192-129Q230-80 297-80L297-80Z";
export const MARK_VIEWBOX = "-41.5 -604 676 676";

/**
 * The dot rides the centre line of the "o". Geist's o is a superellipse,
 * so the dot's track uses the same shape (exponent 2.4) to stay centred on
 * the stroke all the way round.
 */
export const RING = {
  cx: 296.5,
  cy: -266,
  rx: 197.5,
  ry: 232,
  exponent: 2.4,
  stroke: 101,
} as const;

export const DOT = {
  /** Resting angle in degrees (45° = top-right of the o). */
  restAngle: 45,
  r: 62.6,
  /** Knockout radius: the gap cut around the dot in the background color. */
  knockout: 92.9,
} as const;

/** Point on the o's centre line at `angleDeg` (0° = right, 90° = top). */
export function dotPosition(angleDeg: number, offsetX = 0) {
  const t = (angleDeg * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  const p = 2 / RING.exponent;
  return {
    x: offsetX + RING.cx + RING.rx * Math.sign(c) * Math.abs(c) ** p,
    y: RING.cy - RING.ry * Math.sign(s) * Math.abs(s) ** p,
  };
}

/** SVG path tracing the o's centre line — used for the "draw" animation. */
export function ringCenterlinePath(offsetX = 0, steps = 72) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const { x, y } = dotPosition(DOT.restAngle - (i * 360) / steps, offsetX);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}
