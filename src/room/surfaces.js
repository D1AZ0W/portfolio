import * as THREE from "three";
import { profile, roles, skills } from "../data";

export function surface(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, texture };
}
function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function text(c, s, x, y, size, color, bold = true) {
  c.font = (bold ? "bold " : "") + size + "px monospace";
  c.fillStyle = color;
  c.fillText(s, x, y);
}
function wrap(c, s, x, y, width, line) {
  let row = "";
  for (const word of s.split(" ")) {
    if (row && c.measureText(row + " " + word).width > width) {
      c.fillText(row, x, y);
      row = "";
      y += line;
    }
    row += (row ? " " : "") + word;
  }
  c.fillText(row, x, y);
  return y + line;
}
export function drawMonitor(s, img) {
  const { canvas, ctx } = s;
  rect(ctx, 0, 0, canvas.width, canvas.height, "#131715");
  if (img) {
    const scale = Math.min(
      canvas.width / img.width,
      canvas.height / img.height,
    );
    const w = img.width * scale,
      h = img.height * scale;
    ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  }
  s.texture.needsUpdate = true;
}
export function drawLaptop(s, message) {
  const c = s.ctx;
  rect(c, 0, 0, 1000, 620, "#142d2b");
  rect(c, 0, 0, 1000, 72, "#30705b");
  text(c, "MAIL / CONTACT", 40, 50, 32, "#eff5c6");
  text(c, "Ansh Shrestha", 60, 205, 62, "#fff0cc");
  text(c, "Full-stack developer", 64, 270, 38, "#bcd7b2");
  text(c, profile.email, 64, 369, 40, "#fff4d8");
  rect(c, 62, 430, 875, 108, "#edbc67");
  text(c, message || "COPY EMAIL  >", 94, 498, 40, "#252d26");
  s.texture.needsUpdate = true;
}
export function drawPaper(s, index) {
  const c = s.ctx,
    r = roles[index];
  rect(c, 0, 0, 780, 1000, "#f8edce");
  rect(c, 46, 70, 8, 850, "#b38f6a");
  text(c, "WORK HISTORY", 85, 136, 50, "#643a2e");
  rect(c, 85, 165, 610, 5, "#7d634c");
  text(c, r.dates, 85, 238, 34, "#644838");
  text(c, r.company, 85, 326, 56, "#242d25");
  c.font = "bold 34px monospace";
  wrap(c, r.role, 85, 394, 600, 45);
  c.font = "34px sans-serif";
  let y = 525;
  for (const point of r.points) y = wrap(c, point, 85, y, 600, 47) + 32;
  text(
    c,
    "<   " + (index + 1) + " / " + roles.length + "   >",
    222,
    940,
    34,
    "#5c493a",
  );
  s.texture.needsUpdate = true;
}
export function skillRack() {
  const group = new THREE.Group();
  const colors = ["#a6e3bb", "#93c5ed", "#f6c170", "#e2a5d6"];
  skills.forEach(([name, body], i) => {
    const s = surface(900, 320),
      c = s.ctx;
    rect(c, 0, 0, 900, 320, "#192a2c");
    rect(c, 0, 0, 14, 320, colors[i]);
    text(c, name, 36, 74, 47, colors[i]);
    c.font = "32px monospace";
    c.fillStyle = "#fff5dc";
    wrap(c, body.replace(/\.$/, ""), 36, 138, 830, 39);
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.29),
      new THREE.MeshBasicMaterial({ map: s.texture, toneMapped: false }),
    );
    card.rotation.y = Math.PI;
    card.position.set(-0.07, 1.77 - i * 0.392, 1.37);
    card.userData.skill = i;
    group.add(card);
  });
  return group;
}
