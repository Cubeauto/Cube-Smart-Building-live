import { jsPDF } from "jspdf";
import { CONTACT } from "./content";

const INK = [43, 38, 32], MUTED = [92, 85, 76], TIMBER = [176, 96, 42];
const FILL = { living: [244, 230, 214], bed: [255, 255, 255], wet: [231, 227, 220], service: [241, 235, 225] };

export const unitArea = (home) => {
  const [gw, gh] = home.grid;
  return parseFloat(home.area) / (gw * gh * home.levels.length);
};

export const roomSize = (home, w, h) => Math.round(w * h * unitArea(home));

const toDataUrl = async (src) => {
  const blob = await (await fetch(src, { mode: "cors" })).blob();
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
};

const drawPlan = (doc, home, level, x, y, maxW, maxH) => {
  const [gw, gh] = home.grid;
  const u = Math.min(maxW / gw, maxH / gh);
  doc.setFontSize(9).setTextColor(...INK).setFont("helvetica", "bold").text(level.name.toUpperCase(), x, y - 2);
  level.rooms.forEach(([name, rx, ry, w, h, type]) => {
    doc.setFillColor(...FILL[type]).setDrawColor(...INK).setLineWidth(0.3).rect(x + rx * u, y + ry * u, w * u, h * u, "FD");
    doc.setFont("helvetica", "normal").setFontSize(w * u < 14 ? 5 : 6.5).setTextColor(...INK);
    const cx = x + (rx + w / 2) * u, cy = y + (ry + h / 2) * u;
    doc.text(doc.splitTextToSize(name, w * u - 2), cx, cy - 1, { align: "center" });
    if (name !== "Stairs") doc.setTextColor(...MUTED).text(`~${roomSize(home, w, h)} m²`, cx, cy + 3.5, { align: "center" });
  });
  doc.setLineWidth(1).rect(x, y, gw * u, gh * u);
  return gh * u;
};

export async function downloadBrochure(home) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 14;
  doc.setFillColor(250, 247, 242).rect(0, 0, W, 297, "F");
  try { doc.addImage(await toDataUrl(`${process.env.PUBLIC_URL || ""}/cube-logo.png`), "PNG", M, 10, 32, 12); } catch { doc.setFontSize(16).setTextColor(...TIMBER).text("CUBE", M, 18); }
  doc.setFontSize(8).setTextColor(...MUTED).text(`${CONTACT.phone}  ·  ${CONTACT.email}`, W - M, 17, { align: "right" });
  doc.setDrawColor(...TIMBER).setLineWidth(0.8).line(M, 26, W - M, 26);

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
  doc.setFont("helvetica", "normal").setFontSize(7).setTextColor(...MUTED).text("Indicative layout and approximate room sizes. Final plans are drawn for your site and needs.", M, y);

  y += 11;
  doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...INK).text("Smart systems for this home", M, y);
  y += 7;
  home.smart.forEach(([, title, text], i) => {
    const cx = M + (i % 2) * 93, cy = y + Math.floor(i / 2) * 15;
    doc.setFillColor(...TIMBER).circle(cx + 1.2, cy - 1.2, 1.1, "F");
    doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(...INK).text(title, cx + 4, cy);
    doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(...MUTED).text(doc.splitTextToSize(text, 86), cx + 4, cy + 4.5);
  });

  doc.setFillColor(241, 235, 225).rect(0, 279, W, 18, "F");
  doc.setFontSize(8).setTextColor(...INK).text(`${CONTACT.company}  ·  ${CONTACT.phone} (${CONTACT.phoneNote})  ·  ${CONTACT.email}  ·  ${CONTACT.coverage}`, W / 2, 289, { align: "center" });
  doc.save(`Cube-${home.id}-brochure.pdf`);
}
