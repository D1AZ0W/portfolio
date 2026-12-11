import * as THREE from "three";
import { surface } from "./surfaces";

// Small hallway details establish the entry before the camera crosses the door.
export function dressHall(scene) {
  const group = new THREE.Group();
  group.position.set(1.86, 0, 0);
  group.rotation.y = Math.PI / 2;
  scene.add(group);
  const wood = new THREE.MeshStandardMaterial({ color: 0x573b31 });
  const gold = new THREE.MeshStandardMaterial({
    color: 0xb28143,
    metalness: 0.35,
    roughness: 0.55,
  });
  function box(x, y, z, w, h, d, mat) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }
  // The hallway coordinate system faces out from the east wall.
  const s = surface(128, 160),
    c = s.ctx;
  c.fillStyle = "#49667a";
  c.fillRect(0, 0, 128, 160);
  c.fillStyle = "#e4af70";
  c.fillRect(77, 20, 20, 20);
  for (let x = 0; x < 128; x += 2) {
    const peak = 92 - Math.abs(Math.sin(x * 0.031 + 0.3)) * 46;
    c.fillStyle = "#a1afb1";
    c.fillRect(x, peak, 2, 160 - peak);
    const near = 122 - Math.abs(Math.sin(x * 0.044 + 0.9)) * 47;
    c.fillStyle = "#405965";
    c.fillRect(x, near, 2, 160 - near);
    const ridge = 140 - Math.abs(Math.cos(x * 0.034)) * 29;
    c.fillStyle = "#294749";
    c.fillRect(x, ridge, 2, 160 - ridge);
  }
  c.fillStyle = "#e0cfa8";
  c.fillRect(0, 144, 128, 16);
  c.fillStyle = "#334549";
  c.font = "bold 9px monospace";
  c.fillText("KATHMANDU", 39, 155);
  s.texture.magFilter = THREE.NearestFilter;
  box(-0.24, 1.47, 0.002, 0.46, 0.56, 0.05, wood);
  box(
    -0.24,
    1.47,
    0.033,
    0.416,
    0.516,
    0.02,
    new THREE.MeshBasicMaterial({ map: s.texture, toneMapped: false }),
  );
  box(-1.72, 1.72, 0.06, 0.13, 0.28, 0.12, gold);
  box(
    -1.72,
    1.73,
    0.135,
    0.104,
    0.17,
    0.07,
    new THREE.MeshBasicMaterial({ color: 0xffdc94 }),
  );
  const glow = new THREE.PointLight(0xffbb67, 1.8, 3);
  glow.position.set(-1.72, 1.73, 0.3);
  group.add(glow);
  for (let i = 0; i < 3; i++)
    box(-1.72, 1.65 + i * 0.082, 0.174, 0.125, 0.009, 0.006, gold);
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.123, 0.28, 9),
    new THREE.MeshStandardMaterial({ color: 0xba7950 }),
  );
  pot.position.set(-1.78, 0.14, 0.29);
  group.add(pot);
  const leaves = [0x445b37, 0x6f834b, 0x394e37];
  for (let i = 0; i < 11; i++) {
    const angle = i * 2.4;
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(1, 4, 3),
      new THREE.MeshStandardMaterial({
        color: leaves[i % 3],
        flatShading: true,
      }),
    );
    leaf.scale.set(0.062, 0.24 + (i % 3) * 0.035, 0.033);
    leaf.rotation.set(Math.cos(angle) * 0.65, angle, Math.sin(angle) * 0.65);
    leaf.position.set(
      -1.78 + Math.sin(angle) * 0.09,
      0.44 + (i % 3) * 0.05,
      0.29 + Math.cos(angle) * 0.08,
    );
    group.add(leaf);
  }
}
