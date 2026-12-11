import * as THREE from "three";
import { buildBedroom } from "./geometry";
import { projects } from "../data";
import {
  surface,
  skillRack,
  drawMonitor,
  drawLaptop,
  drawPaper,
} from "./surfaces";
import { dressHall } from "./hall";

function doorSign() {
  const s = surface(480, 224),
    c = s.ctx;
  c.fillStyle = "#263832";
  c.fillRect(0, 0, 480, 224);
  c.strokeStyle = "#deb676";
  c.lineWidth = 8;
  c.strokeRect(12, 12, 456, 200);
  c.textAlign = "center";
  c.fillStyle = "#ffe3a4";
  c.font = "bold 66px monospace";
  c.fillText("ANSH’S", 240, 104);
  c.fillText("ROOM", 240, 176);
  return s.texture;
}

// One scroll unit per chapter. Extra entry poses keep the lens outside the moving door.
const poses = [
  [0, [3.74, 1.23, 1.5], [1.78, 1.19, 1.02]],
  [0.32, [3.74, 1.23, 1.5], [1.78, 1.19, 1.02]],
  [0.66, [2.15, 1.44, 1.08], [0.45, 1.2, 0.94]],
  [1, [1.43, 1.65, 1.12], [-0.44, 1.04, -0.64]],
  [1.35, [1.17, 1.6, 0.76], [-0.4, 1.02, -0.44]],
  [2, [-0.07, 1.15, -0.38], [-0.07, 1.15, 1.6]],
  [2.45, [-0.07, 1.15, -0.38], [-0.07, 1.15, 1.6]],
  [3, [0.1, 1.03, -1.06], [0.1, 1.02, -1.65]],
  [3.5, [0.1, 1.03, -1.06], [0.1, 1.02, -1.65]],
  [4, [1.23, 1.27, -0.31], [1.23, 1.27, -1.05]],
  [4.45, [1.23, 1.27, -0.31], [1.23, 1.27, -1.05]],
  [5, [0.51, 1.02, -1.09], [0.62, 0.9, -1.54]],
];
const ease = (value, start, end) =>
  THREE.MathUtils.smoothstep(value, start, end);
export function createRoom(host, navigate, failed) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#b1a497");
  const camera = new THREE.PerspectiveCamera(60, 1, 0.035, 35);
  const desktop = surface(1280, 720),
    notebook = surface(1000, 620),
    sheet = surface(780, 1000);
  const monitor = desktop.texture;
  const room = buildBedroom(scene, monitor, notebook.texture);
  dressHall(scene);
  drawLaptop(notebook, "");
  drawPaper(sheet, 0);
  const rack = skillRack();
  scene.add(rack);
  const imageCache = new Map();
  let verticalDisplay = false;
  let displayed = "",
    disposed = false;
  const board = new THREE.Group();
  board.position.set(1.23, 1.24, -1.73);
  board.scale.setScalar(1.34);
  board.rotation.z = -0.025;
  scene.add(board);
  function box(w, h, d, color, x, y, z) {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color }),
    );
    m.position.set(x, y, z);
    board.add(m);
    m.userData.interactType = "clipboard";
  }
  box(0.36, 0.49, 0.025, 0x825939, 0, 0, 0);
  box(0.105, 0.035, 0.02, 0x999da4, 0, 0.22, 0.022);
  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.405),
    new THREE.MeshBasicMaterial({
      map: sheet.texture,
      toneMapped: false,
    }),
  );
  paper.position.z = 0.014;
  paper.userData.interactType = "clipboard";
  board.add(paper);
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.28, 0.15),
    new THREE.MeshStandardMaterial({ map: doorSign() }),
  );
  badge.rotation.y = Math.PI / 2;
  badge.position.set(0.031, 1.62, -0.41);
  room.doorPivot.add(badge);
  const target = new THREE.Vector3(),
    end = new THREE.Vector3();
  let position = 0,
    frame = 0;
  function render() {
    frame = 0;
    if (document.hidden) return;
    const p = position;
    const i = poses.findIndex((pose) => pose[0] >= p);
    const b = poses[Math.max(0, i)],
      a = poses[Math.max(0, i - 1)];
    const t = a === b ? 0 : ease(p, a[0], b[0]);
    camera.position.fromArray(a[1]).lerp(end.fromArray(b[1]), t);
    target.fromArray(a[2]).lerp(end.fromArray(b[2]), t);
    // Pull back on narrow screens so the object and its controls stay in frame.
    if (camera.aspect < 0.85 && p >= 1.6)
      camera.position.lerp(target, -(0.85 - camera.aspect) * 1.65);
    // Frame the display itself, reserving space beneath it for the project caption.
    const atMonitor = ease(p, 2.55, 3) * (1 - ease(p, 3.5, 3.95));
    room.chair.position.x = -0.04 + 0.76 * atMonitor;
    if (atMonitor > 0) {
      const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const width = verticalDisplay ? 0.308 : 0.556,
        height = verticalDisplay ? 0.556 : 0.308;
      const distance = Math.max(
        height / (2 * tangent * 0.61),
        width / (2 * tangent * camera.aspect * 0.94),
      );
      const centerY =
        1.01 + (verticalDisplay ? 0.124 : 0) - distance * tangent * 0.18;
      camera.position.lerp(end.set(0.1, centerY, -1.648 + distance), atMonitor);
      target.lerp(end.set(0.1, centerY, -1.648), atMonitor);
    }
    camera.lookAt(target);
    room.doorPivot.rotation.y = ease(p, 0.14, 0.53) * 1.54;
    room.leverIn.rotation.x = room.leverOut.rotation.x =
      0.5 * (ease(p, 0.025, 0.13) - ease(p, 0.31, 0.51));
    board.position.z = -1.73 + 0.68 * (ease(p, 3.55, 4) - ease(p, 4.45, 4.85));
    const swing = ease(p, 1.65, 1.99);
    room.verticalBolt.position.y = room.boltBaseY + 0.045 * ease(p, 1.48, 1.65);
    room.closetWestDoorPivot.rotation.y = swing * 1.83;
    room.closetEastDoorPivot.rotation.y = -swing * 1.83;
    room.closetInteriorLight.color.setHex(0x9bd9c1);
    room.closetInteriorLight.intensity = swing * 1.65;
    rack.visible = swing > 0.35;
    rack.scale.y = 0.85 + 0.15 * swing;
    rack.position.y = 1.1 * (1 - rack.scale.y);
    rack.position.z = (1 - swing) * 0.18;
    const power = ease(p, 2.68, 2.98);
    screenMaterial.color.setScalar(0.015 + 0.985 * power);
    room.pcCyanLight.intensity = power;
    room.vivoLidPivot.rotation.x = THREE.MathUtils.lerp(
      Math.PI / 2,
      -0.22,
      ease(p, 4.57, 4.94),
    );
    renderer.render(scene, camera);
  }
  let screenMaterial;
  const displayParts = [];
  room.roomGroup.traverse((mesh) => {
    if (mesh.userData.interactType === "pc-monitor") displayParts.push(mesh);
    if (mesh.material?.map === monitor) {
      screenMaterial = mesh.material;
      screenMaterial.toneMapped = false;
    }
    if (mesh.material?.map === notebook.texture)
      mesh.material.toneMapped = false;
  });
  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.fov = camera.aspect < 0.9 ? 73 : 59;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  });
  resize.observe(host);
  const ray = new THREE.Raycaster();
  const destinations = {
    door: "room",
    closet: "skills",
    "pc-monitor": "projects",
    "pc-tower": "projects",
    clipboard: "experience",
    laptop: "contact",
    "laptop-screen": "contact",
  };
  function click(e) {
    const r = host.getBoundingClientRect();
    ray.setFromCamera(
      new THREE.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      camera,
    );
    const hit = ray.intersectObjects(scene.children, true)[0];
    if (hit?.object.userData.skill !== undefined) {
      navigate("skills/" + hit.object.userData.skill);
      return;
    }
    if (
      position >= 2.95 &&
      position < 3.6 &&
      hit?.object.material === screenMaterial &&
      hit.uv
    ) {
      navigate("expand");
      return;
    }
    if (
      position >= 4.65 &&
      hit?.object.userData.interactType === "laptop-screen"
    ) {
      if (hit.uv.y < 0.34) navigate("copy-email");
      return;
    }
    if (
      position >= 3.8 &&
      position < 4.55 &&
      hit?.object.userData.interactType === "clipboard"
    ) {
      if (hit.object === paper && hit.uv.y < 0.14)
        navigate(hit.uv.x < 0.5 ? "previous-record" : "next-record");
      else navigate("read-record");
      return;
    }
    const id = destinations[hit?.object.userData.interactType];
    if (id) navigate(id);
  }
  host.addEventListener("click", click);
  renderer.domElement.addEventListener("webglcontextlost", failed);
  document.addEventListener("visibilitychange", schedule);
  return {
    showSlide(projectIndex, slideIndex) {
      const project = projects[projectIndex],
        url = project.slides[slideIndex].image;
      displayed = url;
      const paint = (img) => {
        if (!disposed && displayed === url) {
          if (img && img.height > img.width !== verticalDisplay) {
            verticalDisplay = img.height > img.width;
            desktop.canvas.width = verticalDisplay ? 720 : 1280;
            desktop.canvas.height = verticalDisplay ? 1280 : 720;
            for (const part of displayParts) {
              part.scale.set(
                verticalDisplay ? 0.308 / 0.556 : 1,
                verticalDisplay ? 0.556 / 0.308 : 1,
                1,
              );
              part.position.y = verticalDisplay ? 0.374 : 0.25;
            }
            // Changing the canvas dimensions requires a new GPU texture allocation.
            monitor.dispose();
          }
          drawMonitor(desktop, img);
          schedule();
        }
      };
      let image = imageCache.get(url);
      if (!image) {
        image = new Image();
        imageCache.set(url, image);
        image.src = url;
      }
      if (image.complete && image.naturalWidth) paint(image);
      else {
        image.onload = () => paint(image);
      }
    },
    showRole(index) {
      drawPaper(sheet, index);
      schedule();
    },
    showContact(message) {
      drawLaptop(notebook, message);
      schedule();
    },
    update(p) {
      position = Math.min(5, Math.max(0, p));
      schedule();
    },
    dispose() {
      disposed = true;
      imageCache.clear();
      resize.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", schedule);
      renderer.domElement.removeEventListener("webglcontextlost", failed);
      const resources = new Set();
      scene.traverse((o) => {
        if (o.geometry) resources.add(o.geometry);
        for (const m of [].concat(o.material || [])) {
          resources.add(m);
          if (m.map) resources.add(m.map);
        }
      });
      resources.forEach((r) => r.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
