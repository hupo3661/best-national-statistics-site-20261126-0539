// America by the Numbers — charts drawn by hand as SVG.
//
// No chart library and no network: each chart is built from the figures
// as plain SVG, so the page works offline and stays small. Every builder
// hands back an SVG string with a <title> for screen readers, and the
// page puts a data table next to it, so the numbers can be read with or
// without the picture.

const INK_BLUE = "#14304d";
const BRASS = "#b7791f";
const PINE = "#1f7a6b";
const RUST = "#b3402e";
const STEEL = "#2f6da3";
const GRID_LINE = "#e7e1d3";
const AXIS_LINE = "#b9b09a";
const SOFT = "#5b6a77";
const DARK = "#1d2b39";

function html(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function pickTicks(low, high, wanted) {
  const span = high - low || 1;
  const raw = span / wanted;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const first = Math.ceil(low / step) * step;
  const out = [];
  for (let v = first; v <= high + step * 0.001; v += step) {
    out.push(Math.round(v * 100) / 100);
  }
  return out;
}

function openSvg(w, h, heading) {
  return (
    `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${html(heading)}" ` +
    `xmlns="http://www.w3.org/2000/svg"><title>${html(heading)}</title>`
  );
}

function gridRows(s, ticks, y, padL, padR, w, label) {
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" class="grid-line"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" class="axis-value">${html(label(t))}</text>`;
  }
  return s;
}

// A line chart with labelled axes, gridlines and a dot on every point.
// xs: number[], ys: number[], label: value -> text.
export function drawLine({ xs, ys, heading, label, hue = INK_BLUE, tall = 300, axis = "" }) {
  const w = 760;
  const h = tall;
  const padL = 64;
  const padR = 18;
  const padT = axis ? 30 : 14;
  const padB = 38;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  let low = Math.min(...ys);
  let high = Math.max(...ys);
  const pad = (high - low || 1) * 0.12;
  low -= pad;
  high += pad;
  const xAt = (i) => padL + (i / (xs.length - 1)) * iw;
  const yAt = (v) => padT + ih - ((v - low) / (high - low)) * ih;
  const ticks = pickTicks(low, high, 4);
  let s = openSvg(w, h, heading);
  if (axis) {
    s += `<text x="${padL}" y="18" class="chart-title">${html(axis)}</text>`;
  }
  s = gridRows(s, ticks, yAt, padL, padR, w, label);
  s += `<line x1="${padL}" y1="${padT + ih}" x2="${w - padR}" y2="${padT + ih}" class="axis-line"/>`;
  const pts = ys.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${hue}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  ys.forEach((v, i) => {
    s += `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="3.5" fill="#fff" stroke="${hue}" stroke-width="2"/>`;
    if (i === 0) {
      s += `<text x="${xAt(i) + 8}" y="${yAt(v) - 10}" text-anchor="start" class="axis-value" font-weight="700">${html(label(v))}</text>`;
    } else if (i === ys.length - 1) {
      s += `<text x="${xAt(i) - 8}" y="${yAt(v) - 10}" text-anchor="end" class="axis-value" font-weight="700">${html(label(v))}</text>`;
    }
  });
  xs.forEach((yr, i) => {
    if (i % 2 === 0 || i === xs.length - 1) {
      s += `<text x="${xAt(i)}" y="${h - 12}" text-anchor="middle" class="axis-label">${yr}</text>`;
    }
  });
  s += "</svg>";
  return s;
}

// A vertical bar chart, for yearly changes that can go negative.
export function drawBars({ xs, ys, heading, label, hue = PINE, tall = 300, axis = "" }) {
  const w = 760;
  const h = tall;
  const padL = 64;
  const padR = 18;
  const padT = axis ? 30 : 14;
  const padB = 38;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  let low = Math.min(0, ...ys);
  let high = Math.max(0, ...ys);
  const pad = (high - low || 1) * 0.1;
  low -= pad;
  high += pad;
  const yAt = (v) => padT + ih - ((v - low) / (high - low)) * ih;
  const slot = iw / xs.length;
  const bw = Math.min(46, slot * 0.62);
  const ticks = pickTicks(low, high, 4);
  let s = openSvg(w, h, heading);
  if (axis) {
    s += `<text x="${padL}" y="18" class="chart-title">${html(axis)}</text>`;
  }
  s = gridRows(s, ticks, yAt, padL, padR, w, label);
  s += `<line x1="${padL}" y1="${yAt(0)}" x2="${w - padR}" y2="${yAt(0)}" class="axis-line"/>`;
  ys.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = Math.min(yAt(0), yAt(v));
    const bh = Math.abs(yAt(v) - yAt(0));
    const fill = v < 0 ? RUST : hue;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1.5).toFixed(1)}" rx="2" fill="${fill}"/>`;
    s += `<text x="${cx}" y="${(v < 0 ? yAt(v) + 16 : top - 6).toFixed(1)}" text-anchor="middle" class="axis-value" font-weight="700">${html(label(v))}</text>`;
    s += `<text x="${cx}" y="${h - 12}" text-anchor="middle" class="axis-label">${xs[i]}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal bars for ranked categories (states, partners, sectors).
export function drawRows({ rows, heading, label, hue = INK_BLUE, tall = null }) {
  const rowH = 30;
  const h = tall || rows.length * rowH + 46;
  const w = 760;
  const padL = 170;
  const padR = 70;
  const padT = 12;
  const padB = 16;
  const iw = w - padL - padR;
  const peak = Math.max(...rows.map((r) => Math.abs(r.amount)));
  const y0 = padT;
  let s = openSvg(w, h, heading);
  rows.forEach((r, i) => {
    const y = y0 + i * rowH;
    const bw = (Math.abs(r.amount) / peak) * iw;
    const fill = r.amount < 0 ? RUST : r.hue || hue;
    s += `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" class="axis-value">${html(r.name)}</text>`;
    s += `<rect x="${padL}" y="${y + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="3" fill="${fill}"/>`;
    s += `<text x="${padL + bw + 8}" y="${y + 18}" class="axis-value" font-weight="700">${html(label(r.amount))}</text>`;
  });
  s += `<line x1="${padL}" y1="${y0 - 4}" x2="${padL}" y2="${h - padB}" class="axis-line"/>`;
  s += "</svg>";
  return s;
}

// A donut chart for shares that add to about 100.
export function drawDonut({ parts, heading, size = 300 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const shades = [INK_BLUE, PINE, BRASS, STEEL, "#7a9a5b", "#8a6d9b"];
  const total = parts.reduce((a, p) => a + Math.max(0, p.pct), 0) || 1;
  let s = openSvg(size, size, heading);
  let angle = -Math.PI / 2;
  parts.forEach((p, i) => {
    const frac = Math.max(0, p.pct) / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const xi1 = cx + inner * Math.cos(a2);
    const yi1 = cy + inner * Math.sin(a2);
    const xi2 = cx + inner * Math.cos(angle);
    const yi2 = cy + inner * Math.sin(angle);
    s += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi2.toFixed(1)} ${yi2.toFixed(1)} Z" fill="${shades[i % shades.length]}"/>`;
    angle = a2;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="axis-value" font-size="15" font-weight="700">${html(parts[0].middle || "")}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="axis-label">${html(parts[0].middleSub || "")}</text>`;
  s += "</svg>";
  // Legend, as HTML next to the chart.
  let legend = '<ul class="points" style="list-style:none;padding-left:0">';
  parts.forEach((p, i) => {
    legend += `<li><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${shades[i % shades.length]};margin-right:8px"></span><strong>${html(p.name)}</strong> — ${html(p.pctText || String(p.pct))}<br><span style="color:var(--soft)">${html(p.detail || "")}</span></li>`;
  });
  legend += "</ul>";
  return { svg: s, legend };
}
