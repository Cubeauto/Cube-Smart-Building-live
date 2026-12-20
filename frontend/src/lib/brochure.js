import { jsPDF } from "jspdf";
import { CONTACT } from "./content";

const INK = [17, 17, 17], MUTED = [95, 99, 104], TIMBER = [17, 17, 17], LIME = [242, 106, 27];
const FILL = { living: [253, 230, 212], bed: [255, 255, 255], wet: [237, 237, 237], service: [245, 245, 242] };

export const unitArea = (home) => {
  const [gw, gh] = home.grid;
  return parseFloat(home.area) / (gw * gh * home.levels.length);
};

// Grid cells are treated as squares; the side is rounded to 50 mm so room sizes add up to the overall size.
export const cellMm = (home) => Math.round((Math.sqrt(unitArea(home)) * 100) / 5) * 50;
export const toMm = (cells, cell) => cells * cell;
export const roomDims = (home, w, h) => `${toMm(w, cellMm(home))} × ${toMm(h, cellMm(home))} mm`;

const toDataUrl = async (src) => {
  const blob = await (await fetch(src, { mode: "cors" })).blob();
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
};

const drawPlan = (doc, home, level, x, y, maxW, maxH) => {
  const [gw, gh] = home.grid;
  const u = Math.min(maxW / gw, maxH / gh);
  doc.setFontSize(9).setTextColor(...INK).setFont("helvetica", "bold").text(`${level.name.toUpperCase()}  ·  ${roomDims(home, gw, gh)} OVERALL`, x, y - 2);
  level.rooms.forEach(([name, rx, ry, w, h, type]) => {
    doc.setFillColor(...FILL[type]).setDrawColor(...INK).setLineWidth(0.3).rect(x + rx * u, y + ry * u, w * u, h * u, "FD");
    doc.setFont("helvetica", "normal").setFontSize(w * u < 14 ? 5 : 6.5).setTextColor(...INK);
    const cx = x + (rx + w / 2) * u, cy = y + (ry + h / 2) * u;
    doc.text(doc.splitTextToSize(name, w * u - 2), cx, cy - 1, { align: "center" });
    if (name !== "Stairs") doc.setTextColor(...MUTED).setFontSize(w * u < 22 ? 4.5 : 6).text(roomDims(home, w, h), cx, cy + 3.5, { align: "center" });
  });
  doc.setLineWidth(1).rect(x, y, gw * u, gh * u);
  return gh * u;
};

export async function downloadBrochure(home) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 14;
  doc.setFillColor(255, 255, 255).rect(0, 0, W, 297, "F");
  doc.setFillColor(26, 26, 26).rect(0, 0, W, 27, "F");
  try { doc.addImage(await toDataUrl(`${process.env.PUBLIC_URL || ""}/cube-logo.png`), "PNG", M, 10, 32, 12); } catch { doc.setFontSize(16).setTextColor(...TIMBER).text("CUBE", M, 18); }
  doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(255, 255, 255).text("Engineered to think.", 50, 17);
  doc.setTextColor(...LIME).text("Built to last.", 50 + doc.getTextWidth("Engineered to think. "), 17);
  doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(255, 255, 255).text(`${CONTACT.phone}  ·  ${CONTACT.email}`, W - M, 17, { align: "right" });
  doc.setDrawColor(...LIME).setLineWidth(1.2).line(0, 27, W, 27);

  doc.setFontSize(8).setTextColor(...TIMBER).text(`${home.series.toUpperCase()} SERIES  ·  ${home.storeys === "single" ? "SINGLE" : "DOUBLE"} STOREY`, M, 36);
  doc.setFont("helvetica", "bold").setFontSize(26).setTextColor(...INK).text(home.name, M, 47);
  doc.setFont("helvetica", "normal").setFontSize(9.5).setTextColor(...MUTED).text(doc.splitTextToSize(home.summary, 88), M, 55);
  const specs = [["Area", home.area], ["Bedrooms", home.beds], ["Bathrooms", home.baths], ["Modules", home.modules]];
  specs.forEach(([l, v], i) => {
    const sx = M + i * 22;
    doc.setFont("helvetica", "bold").setFontSize(13).setTextColor(...INK).text(String(v), sx, 84);
    doc.setFont("helvetica", "normal").setFontSize(7).setTextColor(...MUTED).text(l.toUpperCase(), sx, 89);
  });
  try { doc.addImage(await toDataUrl(home.image), "JPEG", 108, 32, 88, 60); } catch { doc.setFillColor(230, 223, 211).rect(108, 32, 88, 60, "F"); }

  let y = 106;
  doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...INK).text("Floor plan", M, y);
  y += 9;
  const n = home.levels.length, gap = 8, pw = (W - 2 * M - gap * (n - 1)) / n;
  const hs = home.levels.map((l, i) => drawPlan(doc, home, l, M + i * (pw + gap), y, pw, 78));
  y += Math.max(...hs) + 6;
  doc.setFont("helvetica", "normal").setFontSize(7).setTextColor(...MUTED).text("Indicative layout. Sizes are approximate, length × breadth in mm. Final plans are drawn for your site and needs.", M, y);

  y += 11;
  doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...INK).text("Smart systems for this home", M, y);
  y += 7;
  home.smart.forEach(([, title, text], i) => {
    const cx = M + (i % 2) * 93, cy = y + Math.floor(i / 2) * 15;
    doc.setFillColor(...LIME).setDrawColor(...INK).setLineWidth(0.2).rect(cx, cy - 2.4, 2.4, 2.4, "FD");
    doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(...INK).text(title, cx + 4, cy);
    doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(...MUTED).text(doc.splitTextToSize(text, 86), cx + 4, cy + 4.5);
  });

  doc.setFillColor(26, 26, 26).rect(0, 279, W, 18, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8).text(`${CONTACT.company}  ·  ${CONTACT.phone} (${CONTACT.phoneNote})  ·  ${CONTACT.email}  ·  ${CONTACT.coverage}`, W / 2, 289, { align: "center" });
  doc.save(`Cube-${home.id}-brochure.pdf`);
}
