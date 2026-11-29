// America by the Numbers — charts as hand-built SVG, v4.
//
// No library and no network: each builder takes numbers and hands
// back an SVG string with a title for screen readers, and the page
// always sets a data table beside it so the figures can be read
// either way.

const INK_NAVY = "#14304d";
const INK_GOLD = "#b7791f";
const INK_GREEN = "#1f7a6b";
const INK_RED = "#b3402e";
const INK_BLUE = "#2f6da3";
const SHADE_GRID = "#e7e1d3";
const SHADE_AXIS = "#b9b09a";
const SHADE_MUTED = "#5b6a77";
const SHADE_TEXT = "#1d2b39";

function escapeXml(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Round-number steps for an axis: 1, 2, 5 or 10 times a power of ten.
function stepTicks(low, high, wanted) {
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

function openSvg(width, height, title) {
  return (
    `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title)}" ` +
    `xmlns="http://www.w3.org/2000/svg"><title>${escapeXml(title)}</title>`
  );
}

function paintGrid(ticks, yFor, padLeft, padRight, width, label) {
  let out = "";
  for (const t of ticks) {
    out += `<line x1="${padLeft}" y1="${yFor(t)}" x2="${width - padRight}" y2="${yFor(t)}" class="grid-line"/>`;
    out += `<text x="${padLeft - 8}" y="${yFor(t) + 4}" text-anchor="end" class="axis-num">${escapeXml(label(t))}</text>`;
  }
  return out;
}

function frame({ width, height, axisLabel, padLeft, padRight, padTop, padBottom }) {
  // One place for the plot area: every chart below reads the same
  // inner width and height from here instead of recomputing them.
  return {
    width,
    height,
    padLeft,
    padRight,
    padTop,
    padBottom,
    innerWidth: width - padLeft - padRight,
    innerHeight: height - padTop - padBottom,
  };
}

// A line chart with labelled axes, gridlines and a dot on every point.
// xValues: number[], yValues: number[], label: value -> text.
export function lineChart({ xValues, yValues, title, label, color = INK_NAVY, chartHeight = 300, axisLabel = "" }) {
  const width = 760;
  const height = chartHeight;
  const f = frame({ width, height, axisLabel, padLeft: 64, padRight: 18, padTop: axisLabel ? 30 : 14, padBottom: 38 });
  let floor = Math.min(...yValues);
  let ceiling = Math.max(...yValues);
  const margin = (ceiling - floor || 1) * 0.12;
  floor -= margin;
  ceiling += margin;
  const xFor = (i) => f.padLeft + (i / (xValues.length - 1)) * f.innerWidth;
  const yFor = (v) => f.padTop + f.innerHeight - ((v - floor) / (ceiling - floor)) * f.innerHeight;
  const ticks = stepTicks(floor, ceiling, 4);
  let markup = openSvg(width, height, title);
  if (axisLabel) {
    markup += `<text x="${f.padLeft}" y="18" class="axis-title">${escapeXml(axisLabel)}</text>`;
  }
  markup += paintGrid(ticks, yFor, f.padLeft, f.padRight, width, label);
  markup += `<line x1="${f.padLeft}" y1="${f.padTop + f.innerHeight}" x2="${width - f.padRight}" y2="${f.padTop + f.innerHeight}" class="axis-line"/>`;
  const points = yValues.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(" ");
  markup += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  yValues.forEach((v, i) => {
    markup += `<circle cx="${xFor(i)}" cy="${yFor(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    if (i === 0) {
      markup += `<text x="${xFor(i) + 8}" y="${yFor(v) - 10}" text-anchor="start" class="axis-num" font-weight="700">${escapeXml(label(v))}</text>`;
    } else if (i === yValues.length - 1) {
      markup += `<text x="${xFor(i) - 8}" y="${yFor(v) - 10}" text-anchor="end" class="axis-num" font-weight="700">${escapeXml(label(v))}</text>`;
    }
  });
  xValues.forEach((yr, i) => {
    if (i % 2 === 0 || i === xValues.length - 1) {
      markup += `<text x="${xFor(i)}" y="${height - 12}" text-anchor="middle" class="axis-year">${yr}</text>`;
    }
  });
  markup += "</svg>";
  return markup;
}

// A vertical bar chart, for yearly changes that can go negative.
export function barChart({ xValues, yValues, title, label, color = INK_GREEN, chartHeight = 300, axisLabel = "" }) {
  const width = 760;
  const height = chartHeight;
  const f = frame({ width, height, axisLabel, padLeft: 64, padRight: 18, padTop: axisLabel ? 30 : 14, padBottom: 38 });
  let floor = Math.min(0, ...yValues);
  let ceiling = Math.max(0, ...yValues);
  const margin = (ceiling - floor || 1) * 0.1;
  floor -= margin;
  ceiling += margin;
  const yFor = (v) => f.padTop + f.innerHeight - ((v - floor) / (ceiling - floor)) * f.innerHeight;
  const slotWidth = f.innerWidth / xValues.length;
  const barWidth = Math.min(46, slotWidth * 0.62);
  const ticks = stepTicks(floor, ceiling, 4);
  let markup = openSvg(width, height, title);
  if (axisLabel) {
    markup += `<text x="${f.padLeft}" y="18" class="axis-title">${escapeXml(axisLabel)}</text>`;
  }
  markup += paintGrid(ticks, yFor, f.padLeft, f.padRight, width, label);
  markup += `<line x1="${f.padLeft}" y1="${yFor(0)}" x2="${width - f.padRight}" y2="${yFor(0)}" class="axis-line"/>`;
  yValues.forEach((v, i) => {
    const centerX = f.padLeft + slotWidth * i + slotWidth / 2;
    const topY = Math.min(yFor(0), yFor(v));
    const barHeight = Math.abs(yFor(v) - yFor(0));
    const fill = v < 0 ? INK_RED : color;
    markup += `<rect x="${(centerX - barWidth / 2).toFixed(1)}" y="${topY.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(barHeight, 1.5).toFixed(1)}" rx="2" fill="${fill}"/>`;
    markup += `<text x="${centerX}" y="${(v < 0 ? yFor(v) + 16 : topY - 6).toFixed(1)}" text-anchor="middle" class="axis-num" font-weight="700">${escapeXml(label(v))}</text>`;
    markup += `<text x="${centerX}" y="${height - 12}" text-anchor="middle" class="axis-year">${xValues[i]}</text>`;
  });
  markup += "</svg>";
  return markup;
}

// Horizontal bars for ranked categories (states, partners, sectors).
export function rowChart({ entries, title, label, color = INK_NAVY, chartHeight = null }) {
  const rowHeight = 30;
  const height = chartHeight || entries.length * rowHeight + 46;
  const width = 760;
  const padLeft = 170;
  const padRight = 70;
  const padTop = 12;
  const padBottom = 16;
  const innerWidth = width - padLeft - padRight;
  const maxAbs = Math.max(...entries.map((entry) => Math.abs(entry.value)));
  const startY = padTop;
  let markup = openSvg(width, height, title);
  entries.forEach((entry, i) => {
    const y = startY + i * rowHeight;
    const barWidth = (Math.abs(entry.value) / maxAbs) * innerWidth;
    const fill = entry.value < 0 ? INK_RED : entry.color || color;
    markup += `<text x="${padLeft - 10}" y="${y + 17}" text-anchor="end" class="axis-num">${escapeXml(entry.label)}</text>`;
    markup += `<rect x="${padLeft}" y="${y + 4}" width="${Math.max(barWidth, 2).toFixed(1)}" height="18" rx="3" fill="${fill}"/>`;
    markup += `<text x="${padLeft + barWidth + 8}" y="${y + 18}" class="axis-num" font-weight="700">${escapeXml(label(entry.value))}</text>`;
  });
  markup += `<line x1="${padLeft}" y1="${startY - 4}" x2="${padLeft}" y2="${height - padBottom}" class="axis-line"/>`;
  markup += "</svg>";
  return markup;
}

// A donut chart for shares that add to about 100.
export function donutChart({ slices, title, edge = 300 }) {
  const centerX = edge / 2;
  const centerY = edge / 2;
  const outer = edge / 2 - 14;
  const innerR = outer * 0.62;
  const palette = [INK_NAVY, INK_GREEN, INK_GOLD, INK_BLUE, "#7a9a5b", "#8a6d9b"];
  const sum = slices.reduce((a, p) => a + Math.max(0, p.share), 0) || 1;
  let markup = openSvg(edge, edge, title);
  let start = -Math.PI / 2;
  slices.forEach((p, i) => {
    const share = Math.max(0, p.share) / sum;
    const end = start + share * Math.PI * 2;
    const bigArc = share > 0.5 ? 1 : 0;
    const x1 = centerX + outer * Math.cos(start);
    const y1 = centerY + outer * Math.sin(start);
    const x2 = centerX + outer * Math.cos(end);
    const y2 = centerY + outer * Math.sin(end);
    const xi1 = centerX + innerR * Math.cos(end);
    const yi1 = centerY + innerR * Math.sin(end);
    const xi2 = centerX + innerR * Math.cos(start);
    const yi2 = centerY + innerR * Math.sin(start);
    markup += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${outer} ${outer} 0 ${bigArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${innerR} ${innerR} 0 ${bigArc} 0 ${xi2.toFixed(1)} ${yi2.toFixed(1)} Z" fill="${palette[i % palette.length]}"/>`;
    start = end;
  });
  markup += `<text x="${centerX}" y="${centerY - 4}" text-anchor="middle" class="axis-num" font-size="15" font-weight="700">${escapeXml(slices[0].center || "")}</text>`;
  markup += `<text x="${centerX}" y="${centerY + 16}" text-anchor="middle" class="axis-year">${escapeXml(slices[0].centerSub || "")}</text>`;
  markup += "</svg>";
  // Legend, as HTML next to the chart.
  let legend = '<ul class="dot-list" style="list-style:none;padding-left:0">';
  slices.forEach((p, i) => {
    legend += `<li><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${palette[i % palette.length]};margin-right:8px"></span><strong>${escapeXml(p.label)}</strong> — ${escapeXml(p.shareText || String(p.share))}<br><span style="color:var(--muted)">${escapeXml(p.note || "")}</span></li>`;
  });
  legend += "</ul>";
  return { svg: markup, legend };
}
