import * as THREE from "three";

// Procedural architecture, furniture and textiles from Ansh’s bedroom prototype.
export function buildBedroom(scene, monitorTex, vivoTex) {
  // =========================================================================
  const ROOM = {
    W: 3.5,
    D: 3.8,
    H: 2.75,
    xMin: -1.75,
    xMax: 1.75,
    zMin: -1.9,
    zMax: 1.9,
  };

  function makeWoodTexture(
    baseHex,
    grainHex,
    repeatX = 2,
    repeatY = 2,
    vertical = false,
  ) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = grainHex;
    ctx.globalAlpha = 0.24;
    for (let i = 0; i < 95; i++) {
      ctx.lineWidth = 1 + (i % 3);
      ctx.beginPath();
      const pos = (i / 95) * 512;
      if (vertical) {
        ctx.moveTo(pos, 0);
        ctx.bezierCurveTo(pos + 6, 170, pos - 6, 340, pos, 512);
      } else {
        ctx.moveTo(0, pos);
        ctx.bezierCurveTo(170, pos + 6, 340, pos - 6, 512, pos);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeCurtainTexture(maroonDominant) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = maroonDominant ? "#742534" : "#e6dcc8";
    ctx.fillRect(0, 0, 256, 512);

    // Decorative top border
    ctx.fillStyle = maroonDominant ? "#e6dcc8" : "#742534";
    ctx.fillRect(0, 0, 256, 92);

    // Subtle vertical pleat shading
    for (let x = 0; x < 256; x += 24) {
      const g = ctx.createLinearGradient(x, 0, x + 24, 0);
      g.addColorStop(0, "rgba(0,0,0,0.16)");
      g.addColorStop(0.5, "rgba(255,255,255,0.06)");
      g.addColorStop(1, "rgba(0,0,0,0.16)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 24, 512);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeQuiltTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f5ebe0";
    ctx.fillRect(0, 0, 512, 512);

    const cols = 8;
    const step = 512 / cols;
    for (let r = 0; r < cols; r++) {
      for (let col = 0; col < cols; col++) {
        const idx = (r + col) % 3;
        ctx.fillStyle =
          idx === 0 ? "#c84b5c" : idx === 1 ? "#e28894" : "#f7efe6";
        ctx.fillRect(col * step, r * step, step, step);
        // Floral center motif
        ctx.fillStyle = idx === 2 ? "#c84b5c" : "#fff7ed";
        ctx.beginPath();
        ctx.arc(col * step + step / 2, r * step + step / 2, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makePillowTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#93c5fd";
    for (let y = 16; y < 256; y += 28) {
      ctx.fillRect(0, y, 256, 6);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeRugTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#e7dcc8";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "#6f1d2b";
    ctx.lineWidth = 28;
    ctx.strokeRect(24, 24, 464, 464);
    ctx.fillStyle = "#7c2030";
    ctx.fillRect(58, 58, 396, 396);
    ctx.strokeStyle = "#d4a359";
    ctx.lineWidth = 6;
    ctx.strokeRect(76, 76, 360, 360);
    // Center medallion
    ctx.fillStyle = "#e7dcc8";
    ctx.beginPath();
    ctx.moveTo(256, 150);
    ctx.lineTo(350, 256);
    ctx.lineTo(256, 362);
    ctx.lineTo(162, 256);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(256, 256, 36, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBrushedLidTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#242731";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    for (let y = 0; y < 512; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "700 34px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("ASUS", 256, 266);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeVivoDeckTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 700;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#1d2028";
    ctx.fillRect(0, 0, 1024, 700);

    // Keyboard well
    ctx.fillStyle = "#111319";
    ctx.fillRect(46, 56, 932, 330);

    // Main backlit chiclet keys
    ctx.fillStyle = "#272b36";
    ctx.strokeStyle = "rgba(186,230,253,0.35)";
    ctx.lineWidth = 1.5;
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 14; col++) {
        const kx = 60 + col * 52;
        const ky = 72 + r * 58;
        ctx.fillRect(kx, ky, 44, 48);
        ctx.strokeRect(kx, ky, 44, 48);
      }
    }
    // Dedicated right-side numeric keypad
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 4; col++) {
        const kx = 796 + col * 44;
        const ky = 72 + r * 58;
        ctx.fillRect(kx, ky, 36, 48);
        ctx.strokeRect(kx, ky, 36, 48);
      }
    }

    // Silver-trimmed left-of-center touchpad
    ctx.fillStyle = "#232732";
    ctx.fillRect(300, 424, 290, 200);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3;
    ctx.strokeRect(300, 424, 290, 200);

    // Ryzen & GTX badges on left palm rest
    ctx.fillStyle = "#f97316";
    ctx.fillRect(72, 560, 64, 64);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 13px Inter, sans-serif";
    ctx.fillText("RYZEN", 82, 598);

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(148, 560, 64, 64);
    ctx.fillStyle = "#0f172a";
    ctx.fillText("GTX", 164, 598);

    // White VivoBook spec sticker on right palm rest
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(710, 485, 250, 145);
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 16px Inter, sans-serif";
    ctx.fillText("ASUS VivoBook F580ZD", 724, 516);
    ctx.fillStyle = "#475569";
    ctx.font = "500 13px JetBrains Mono, monospace";
    ctx.fillText("• AMD Ryzen / GTX 1050", 724, 548);
    ctx.fillText('• 15.6" FHD Anti-Glare', 724, 574);
    ctx.fillText("• Backlit Full Numpad", 724, 600);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // =========================================================================
  // 4. LIGHTING
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight(0xf7f2ff, 0x7d5841, 0.94);
  scene.add(hemiLight);

  const northWindowSun = new THREE.DirectionalLight(0xfff7ec, 1.35);
  northWindowSun.position.set(0.4, 2.35, -3.6);
  northWindowSun.target.position.set(0.0, 0.6, 0.3);
  northWindowSun.castShadow = true;
  northWindowSun.shadow.mapSize.set(1024, 1024);
  northWindowSun.shadow.camera.near = 0.4;
  northWindowSun.shadow.camera.far = 9;
  northWindowSun.shadow.camera.left = -2.6;
  northWindowSun.shadow.camera.right = 2.6;
  northWindowSun.shadow.camera.top = 2.6;
  northWindowSun.shadow.camera.bottom = -1.2;
  northWindowSun.shadow.bias = -0.0005;
  scene.add(northWindowSun, northWindowSun.target);

  const westWindowSun = new THREE.DirectionalLight(0xf3f7ff, 0.78);
  westWindowSun.position.set(-3.4, 2.1, -0.8);
  westWindowSun.target.position.set(0.2, 0.7, -0.5);
  scene.add(westWindowSun, westWindowSun.target);

  const ledRoomGlow = new THREE.PointLight(0xfff5e8, 1.15, 8.5, 1.4);
  ledRoomGlow.position.set(0.15, 2.45, -0.25);
  scene.add(ledRoomGlow);

  const hallwayLight = new THREE.PointLight(0xffe9cc, 0.8, 4.5, 1.5);
  hallwayLight.position.set(2.35, 2.35, 1.05);
  scene.add(hallwayLight);

  const closetInteriorLight = new THREE.PointLight(0xffd28a, 0.0, 2.5, 1.5);
  closetInteriorLight.position.set(-0.07, 1.48, 1.55);
  scene.add(closetInteriorLight);

  const pcCyanLight = new THREE.PointLight(0x38bdf8, 0.0, 1.8, 1.7);
  pcCyanLight.position.set(0.86, 1.04, -1.62);
  scene.add(pcCyanLight);

  // =========================================================================
  // 5. SHARED MATERIALS REGISTRY
  // =========================================================================
  const MATS = {
    lavenderWall: new THREE.MeshStandardMaterial({
      color: 0xb7a5c6,
      roughness: 0.88,
      metalness: 0.02,
    }),
    terracottaWall: new THREE.MeshStandardMaterial({
      color: 0xcf6e44,
      roughness: 0.86,
      metalness: 0.02,
    }),
    ceiling: new THREE.MeshStandardMaterial({
      color: 0xf6f4f8,
      roughness: 0.92,
    }),
    whiteTrim: new THREE.MeshStandardMaterial({
      color: 0xf8f7fa,
      roughness: 0.42,
    }),
    hallwayWall: new THREE.MeshStandardMaterial({
      color: 0xd8cfc4,
      roughness: 0.88,
    }),
    floor: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#9e6635", "#5c3413", 4, 4, false),
      roughness: 0.44,
      metalness: 0.04,
    }),
    darkWalnut: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#54301b", "#2b160a", 2, 2, false),
      roughness: 0.42,
    }),
    lightWood: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#c8955c", "#8f5e2e", 1, 1, false),
      roughness: 0.45,
    }),
    teak: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#b97a38", "#6e4016", 2, 3, true),
      roughness: 0.4,
      metalness: 0.05,
    }),
    teakBevel: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#a3662b", "#5a3210", 1, 2, true),
      roughness: 0.44,
    }),
    deskWood: new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#b8783c", "#74461b", 2, 2, false),
      roughness: 0.42,
    }),
    matteBlack: new THREE.MeshStandardMaterial({
      color: 0x15171e,
      roughness: 0.4,
      metalness: 0.25,
    }),
    darkHandle: new THREE.MeshStandardMaterial({
      color: 0x261810,
      roughness: 0.38,
      metalness: 0.35,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.22,
      metalness: 0.88,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xd9b343,
      roughness: 0.26,
      metalness: 0.86,
    }),
  };

  const roomGroup = new THREE.Group();
  scene.add(roomGroup);

  // =========================================================================
  // 6. STRICTLY ENCAPSULATED FURNITURE & ARCHITECTURE BUILDER FUNCTIONS
  // =========================================================================

  function buildRoomShell() {
    const { xMin, xMax, zMin, zMax, W, D, H } = ROOM;

    // Main Hardwood Floor
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), MATS.floor);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    roomGroup.add(floorMesh);

    // Ceiling
    const ceilingMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W, D),
      MATS.ceiling,
    );
    ceilingMesh.rotation.x = Math.PI / 2;
    ceilingMesh.position.y = H;
    roomGroup.add(ceilingMesh);

    // North Wall (-Z = -1.90) — Matte Pastel Lavender
    const northWall = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      MATS.lavenderWall,
    );
    northWall.position.set(0, H / 2, zMin);
    northWall.receiveShadow = true;
    roomGroup.add(northWall);

    // West Wall (-X = -1.75) — Matte Pastel Lavender
    const westWall = new THREE.Mesh(
      new THREE.PlaneGeometry(D, H),
      MATS.lavenderWall,
    );
    westWall.rotation.y = Math.PI / 2;
    westWall.position.set(xMin, H / 2, 0);
    westWall.receiveShadow = true;
    roomGroup.add(westWall);

    // South Wall (+Z = +1.90) — Matte Pastel Lavender
    const southWall = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      MATS.lavenderWall,
    );
    southWall.rotation.y = Math.PI;
    southWall.position.set(0, H / 2, zMax);
    southWall.receiveShadow = true;
    roomGroup.add(southWall);

    // East Wall (+X = +1.75, Terracotta Orange) WITH 3D DOORWAY CUTOUT
    const doorZ0 = 0.62;
    const doorZ1 = 1.5;
    const doorW = doorZ1 - doorZ0;
    const doorH = 2.1;
    const wallT = 0.12;

    const eastSegNorth = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, H, doorZ0 - zMin),
      MATS.terracottaWall,
    );
    eastSegNorth.position.set(xMax + wallT / 2, H / 2, (zMin + doorZ0) / 2);
    eastSegNorth.receiveShadow = true;
    roomGroup.add(eastSegNorth);

    const eastHeader = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, H - doorH, doorW),
      MATS.terracottaWall,
    );
    eastHeader.position.set(
      xMax + wallT / 2,
      doorH + (H - doorH) / 2,
      (doorZ0 + doorZ1) / 2,
    );
    roomGroup.add(eastHeader);

    const eastSegSouth = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, H, zMax - doorZ1),
      MATS.terracottaWall,
    );
    eastSegSouth.position.set(xMax + wallT / 2, H / 2, (doorZ1 + zMax) / 2);
    eastSegSouth.receiveShadow = true;
    roomGroup.add(eastSegSouth);

    // White Wooden Doorframe Trim
    const jambN = new THREE.Mesh(
      new THREE.BoxGeometry(wallT + 0.04, doorH + 0.03, 0.045),
      MATS.whiteTrim,
    );
    jambN.position.set(xMax + wallT / 2, doorH / 2, doorZ0);
    const jambS = new THREE.Mesh(
      new THREE.BoxGeometry(wallT + 0.04, doorH + 0.03, 0.045),
      MATS.whiteTrim,
    );
    jambS.position.set(xMax + wallT / 2, doorH / 2, doorZ1);
    const jambTop = new THREE.Mesh(
      new THREE.BoxGeometry(wallT + 0.04, 0.05, doorW + 0.09),
      MATS.whiteTrim,
    );
    jambTop.position.set(
      xMax + wallT / 2,
      doorH + 0.025,
      (doorZ0 + doorZ1) / 2,
    );
    roomGroup.add(jambN, jambS, jambTop);

    // Exterior Warm-Lit Hallway Landing
    const hallW = 1.2;
    const hallD = 2.2;
    const hallCenterZ = 1.06;
    const hallFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(hallW, hallD),
      MATS.floor,
    );
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.set(xMax + hallW / 2, 0, hallCenterZ);
    hallFloor.receiveShadow = true;
    const hallCeil = new THREE.Mesh(
      new THREE.PlaneGeometry(hallW, hallD),
      MATS.ceiling,
    );
    hallCeil.rotation.x = Math.PI / 2;
    hallCeil.position.set(xMax + hallW / 2, H, hallCenterZ);
    const hallSouth = new THREE.Mesh(
      new THREE.PlaneGeometry(hallW, H),
      MATS.hallwayWall,
    );
    hallSouth.rotation.y = Math.PI;
    hallSouth.position.set(xMax + hallW / 2, H / 2, hallCenterZ + hallD / 2);
    const hallNorth = new THREE.Mesh(
      new THREE.PlaneGeometry(hallW, H),
      MATS.hallwayWall,
    );
    hallNorth.position.set(xMax + hallW / 2, H / 2, hallCenterZ - hallD / 2);
    roomGroup.add(hallFloor, hallCeil, hallSouth, hallNorth);

    // Entrance Door Leaf (Hinged at South Jamb, Swings Outward into Hallway)
    const doorWoodMat = new THREE.MeshStandardMaterial({
      map: makeWoodTexture("#4c2a19", "#29140a", 1, 2, true),
      roughness: 0.44,
    });
    const doorPanelMat = new THREE.MeshStandardMaterial({
      color: 0x381d10,
      roughness: 0.52,
    });

    const doorPivot = new THREE.Group();
    doorPivot.position.set(xMax + wallT, 0, doorZ1 - 0.02);
    roomGroup.add(doorPivot);

    const leafW = doorW - 0.04;
    const doorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.042, doorH - 0.02, leafW),
      doorWoodMat,
    );
    doorLeaf.position.set(0, (doorH - 0.02) / 2, -leafW / 2);
    doorLeaf.castShadow = true;
    doorLeaf.userData = { interactType: "door", label: "Toggle Entrance Door" };
    doorPivot.add(doorLeaf);

    [1.5, 0.6].forEach((py, idx) => {
      const inset = new THREE.Mesh(
        new THREE.BoxGeometry(0.052, idx === 0 ? 0.72 : 0.64, 0.56),
        doorPanelMat,
      );
      inset.position.set(0, py, -leafW / 2);
      inset.userData = { interactType: "door", label: "Toggle Entrance Door" };
      doorPivot.add(inset);
    });

    const handlePlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.16, 0.036),
      MATS.brass,
    );
    handlePlate.position.set(0, 1.0, -leafW + 0.09);
    const leverOut = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.02, 0.1),
      MATS.brass,
    );
    leverOut.position.set(0.04, 1.0, -leafW + 0.13);
    const leverIn = new THREE.Mesh(
      new THREE.BoxGeometry(0.02, 0.02, 0.1),
      MATS.brass,
    );
    leverIn.position.set(-0.04, 1.0, -leafW + 0.13);
    doorPivot.add(handlePlate, leverOut, leverIn);

    // Crown Molding
    const addTrim = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MATS.whiteTrim);
      m.position.set(x, y, z);
      roomGroup.add(m);
    };
    addTrim(W, 0.06, 0.05, 0, H - 0.03, zMin + 0.025);
    addTrim(W, 0.06, 0.05, 0, H - 0.03, zMax - 0.025);
    addTrim(0.05, 0.06, D, xMin + 0.025, H - 0.03, 0);
    addTrim(0.05, 0.06, D, xMax - 0.025, H - 0.03, 0);

    // Glowing Horizontal White LED Tube Light on North Wall
    const tubeGroup = new THREE.Group();
    tubeGroup.position.set(0.42, 2.42, zMin + 0.03);
    const tubeBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.032, 0.038),
      MATS.whiteTrim,
    );
    const tubeGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, 1.06, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    tubeGlow.rotation.z = Math.PI / 2;
    tubeGlow.position.z = 0.022;
    tubeGroup.add(tubeBase, tubeGlow);
    roomGroup.add(tubeGroup);

    // Daylight Windows (#1 North Wall above desk, #2 West Wall above bed)
    const sheerMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const skyGlassMat = new THREE.MeshBasicMaterial({ color: 0xf6faff });

    const buildWindow = (w, h, x, y, z, rotY, maroonDominant) => {
      const wg = new THREE.Group();
      wg.position.set(x, y, z);
      wg.rotation.y = rotY;

      wg.add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), skyGlassMat));

      const ft = 0.045;
      const topF = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.07, ft, 0.05),
        MATS.whiteTrim,
      );
      topF.position.y = h / 2;
      const botF = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.07, ft, 0.065),
        MATS.whiteTrim,
      );
      botF.position.y = -h / 2;
      const leftF = new THREE.Mesh(
        new THREE.BoxGeometry(ft, h, 0.05),
        MATS.whiteTrim,
      );
      leftF.position.x = -w / 2;
      const rightF = new THREE.Mesh(
        new THREE.BoxGeometry(ft, h, 0.05),
        MATS.whiteTrim,
      );
      rightF.position.x = w / 2;
      const midF = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, h, 0.045),
        MATS.whiteTrim,
      );
      wg.add(topF, botF, leftF, rightF, midF);

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.011, w + 0.34, 12),
        MATS.chrome,
      );
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, h / 2 + 0.11, 0.06);
      wg.add(rod);

      const sheer = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 0.08, h + 0.2),
        sheerMat,
      );
      sheer.position.set(0, 0.02, 0.045);
      wg.add(sheer);

      const curtainMat = new THREE.MeshStandardMaterial({
        map: makeCurtainTexture(maroonDominant),
        roughness: 0.88,
        side: THREE.DoubleSide,
      });
      const leftCurtain = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, h + 0.24, 0.028),
        curtainMat,
      );
      leftCurtain.position.set(-w / 2 - 0.02, 0.01, 0.07);
      const rightCurtain = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, h + 0.24, 0.028),
        curtainMat,
      );
      rightCurtain.position.set(w / 2 + 0.02, 0.01, 0.07);
      wg.add(leftCurtain, rightCurtain);

      roomGroup.add(wg);
    };

    buildWindow(1.45, 1.3, 0.42, 1.6, zMin + 0.01, 0, false);
    buildWindow(1.4, 1.2, xMin + 0.01, 1.65, -0.88, Math.PI / 2, true);

    return { doorPivot, leverOut, leverIn };
  }

  function buildWardrobeCloset() {
    const closetGroup = new THREE.Group();
    const wW = 1.12;
    const wH = 2.04;
    const wD = 0.54;
    closetGroup.position.set(-0.07, 0, ROOM.zMax - wD / 2);
    roomGroup.add(closetGroup);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(wW + 0.04, 0.1, wD + 0.03),
      MATS.teak,
    );
    plinth.position.set(0, 0.05, -0.01);
    plinth.castShadow = true;
    closetGroup.add(plinth);

    const wardrobeBackPanel = new THREE.Mesh(
      new THREE.BoxGeometry(wW, wH - 0.1, 0.035),
      MATS.teak,
    );
    wardrobeBackPanel.position.set(0, 0.1 + (wH - 0.1) / 2, wD / 2 - 0.018);
    closetGroup.add(wardrobeBackPanel);

    [-wW / 2 + 0.02, wW / 2 - 0.02].forEach((sx) => {
      const sidePanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, wH - 0.1, wD),
        MATS.teak,
      );
      sidePanel.position.set(sx, 0.1 + (wH - 0.1) / 2, 0);
      sidePanel.castShadow = true;
      closetGroup.add(sidePanel);
    });

    const crownLower = new THREE.Mesh(
      new THREE.BoxGeometry(wW + 0.06, 0.042, wD + 0.05),
      MATS.teak,
    );
    crownLower.position.set(0, wH + 0.01, -0.015);
    const crownUpper = new THREE.Mesh(
      new THREE.BoxGeometry(wW + 0.1, 0.048, wD + 0.08),
      MATS.teak,
    );
    crownUpper.position.set(0, wH + 0.055, -0.025);
    crownUpper.castShadow = true;
    closetGroup.add(crownLower, crownUpper);

    [0.48, 1.62].forEach((sy) => {
      const shelf = new THREE.Mesh(
        new THREE.BoxGeometry(wW - 0.08, 0.026, wD - 0.06),
        MATS.teak,
      );
      shelf.position.set(0, sy, 0.01);
      closetGroup.add(shelf);
    });

    const hangRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, wW - 0.1, 14),
      MATS.chrome,
    );
    hangRod.rotation.z = Math.PI / 2;
    hangRod.position.set(0, 1.52, -0.02);
    closetGroup.add(hangRod);

    [0x1e293b, 0x7c2d36, 0xe2e8f0, 0x334155, 0x92400e, 0x1d4ed8].forEach(
      (col, i) => {
        const garment = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.78, 0.34),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 }),
        );
        garment.position.set(-0.36 + i * 0.145, 1.1, -0.01);
        closetGroup.add(garment);
      },
    );

    [0xf8fafc, 0x64748b, 0xd97706].forEach((col, idx) => {
      const folded = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.055, 0.32),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 }),
      );
      folded.position.set(-0.24, 1.66 + idx * 0.058, 0.02);
      closetGroup.add(folded);
    });

    const storageBin = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.24, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xd6c7b2, roughness: 0.84 }),
    );
    storageBin.position.set(-0.26, 0.22, 0.02);
    closetGroup.add(storageBin);

    [0.14, 0.28].forEach((sx) => {
      const sneaker = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.09, 0.24),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
      );
      sneaker.position.set(sx, 0.145, 0.02);
      closetGroup.add(sneaker);
    });

    const doorHalfW = (wW - 0.08) / 2;
    const doorH = wH - 0.13;

    const buildDoorLeaf = (isWestLeaf) => {
      const pivot = new THREE.Group();
      pivot.position.set(isWestLeaf ? -doorHalfW : doorHalfW, 0.1, -wD / 2);
      closetGroup.add(pivot);

      const lw = doorHalfW - 0.004;
      const xOff = isWestLeaf ? lw / 2 : -lw / 2;

      const leaf = new THREE.Mesh(
        new THREE.BoxGeometry(lw, doorH, 0.034),
        MATS.teak,
      );
      leaf.position.set(xOff, doorH / 2, 0);
      leaf.castShadow = true;
      leaf.userData = {
        interactType: "closet",
        label: "Unlatch & Open Closet",
      };
      pivot.add(leaf);

      [1.32, 0.46].forEach((py, pi) => {
        const bevelPanel = new THREE.Mesh(
          new THREE.BoxGeometry(lw - 0.12, pi === 0 ? 0.84 : 0.58, 0.042),
          MATS.teakBevel,
        );
        bevelPanel.position.set(xOff, py, -0.003);
        bevelPanel.userData = {
          interactType: "closet",
          label: "Unlatch & Open Closet",
        };
        pivot.add(bevelPanel);
      });

      const seamX = isWestLeaf ? lw - 0.055 : -lw + 0.055;
      const handle = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.22, 0.026),
        MATS.darkHandle,
      );
      handle.position.set(seamX, 0.92, -0.024);
      pivot.add(handle);

      const keyholePlate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.006, 12),
        MATS.chrome,
      );
      keyholePlate.rotation.x = Math.PI / 2;
      keyholePlate.position.set(seamX, 0.76, -0.02);
      pivot.add(keyholePlate);

      return pivot;
    };

    const closetWestDoorPivot = buildDoorLeaf(true);
    const closetEastDoorPivot = buildDoorLeaf(false);

    const boltPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.08, 0.014),
      MATS.chrome,
    );
    boltPlate.position.set(0, wH - 0.06, -wD / 2 - 0.02);
    closetGroup.add(boltPlate);

    const boltBaseY = wH - 0.075;
    const verticalBolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 0.085, 10),
      MATS.chrome,
    );
    verticalBolt.position.set(0, boltBaseY, -wD / 2 - 0.028);
    const boltKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.011, 10, 10),
      MATS.chrome,
    );
    boltKnob.position.set(0, -0.025, -0.012);
    verticalBolt.add(boltKnob);
    closetGroup.add(verticalBolt);

    return {
      closetWestDoorPivot,
      closetEastDoorPivot,
      verticalBolt,
      boltBaseY,
    };
  }

  function buildSideTable() {
    const tableGroup = new THREE.Group();
    tableGroup.position.set(-1.24, 0, ROOM.zMax - 0.25);
    roomGroup.add(tableGroup);

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.032, 0.48),
      MATS.lightWood,
    );
    top.position.y = 0.704;
    top.castShadow = true;
    top.receiveShadow = true;
    tableGroup.add(top);

    const drawerBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.14, 0.42),
      MATS.lightWood,
    );
    drawerBox.position.y = 0.61;
    const drawerKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.012, 10, 10),
      MATS.darkHandle,
    );
    drawerKnob.position.set(0, 0.61, -0.22);
    tableGroup.add(drawerBox, drawerKnob);

    const lowerShelf = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.026, 0.4),
      MATS.lightWood,
    );
    lowerShelf.position.y = 0.22;
    tableGroup.add(lowerShelf);

    [
      [-0.38, -0.2],
      [0.38, -0.2],
      [-0.38, 0.2],
      [0.38, 0.2],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.69, 0.04),
        MATS.lightWood,
      );
      leg.position.set(lx, 0.345, lz);
      leg.castShadow = true;
      tableGroup.add(leg);
    });

    const organizerBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.08, 0.14),
      MATS.lightWood,
    );
    organizerBox.position.set(-0.2, 0.76, 0.02);
    organizerBox.castShadow = true;
    tableGroup.add(organizerBox);

    [0, 1].forEach((i) => {
      const nb = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.02, 0.18),
        new THREE.MeshStandardMaterial({
          color: i === 0 ? 0xf8fafc : 0xe2e8f0,
          roughness: 0.6,
        }),
      );
      nb.position.set(0.18, 0.73 + i * 0.022, 0.0);
      tableGroup.add(nb);
    });
  }

  function buildDoubleBed() {
    const bedGroup = new THREE.Group();
    const bedW = 1.44;
    const bedL = 2.08;
    bedGroup.position.set(
      ROOM.xMin + bedW / 2 + 0.02,
      0,
      ROOM.zMin + bedL / 2 + 0.02,
    );
    roomGroup.add(bedGroup);

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(bedW, 0.28, bedL),
      MATS.darkWalnut,
    );
    frame.position.y = 0.18;
    frame.castShadow = true;
    frame.receiveShadow = true;
    bedGroup.add(frame);

    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(bedW + 0.04, 1.06, 0.08),
      MATS.darkWalnut,
    );
    headboard.position.set(0, 0.53, -bedL / 2 + 0.02);
    headboard.castShadow = true;
    bedGroup.add(headboard);

    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(bedW - 0.08, 0.2, bedL - 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.85 }),
    );
    mattress.position.set(0, 0.38, 0.02);
    mattress.castShadow = true;
    mattress.receiveShadow = true;
    bedGroup.add(mattress);

    const quilt = new THREE.Mesh(
      new THREE.BoxGeometry(bedW - 0.03, 0.22, 1.54),
      new THREE.MeshStandardMaterial({
        map: makeQuiltTexture(),
        roughness: 0.82,
      }),
    );
    quilt.position.set(0, 0.39, 0.26);
    quilt.castShadow = true;
    quilt.receiveShadow = true;
    bedGroup.add(quilt);

    const sheetFold = new THREE.Mesh(
      new THREE.BoxGeometry(bedW - 0.04, 0.04, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 }),
    );
    sheetFold.position.set(0, 0.495, -0.46);
    bedGroup.add(sheetFold);

    const pillowMat = new THREE.MeshStandardMaterial({
      map: makePillowTexture(),
      roughness: 0.78,
    });
    [-0.34, 0.34].forEach((px) => {
      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.12, 0.34),
        pillowMat,
      );
      pillow.position.set(px, 0.53, -0.76);
      pillow.rotation.x = 0.2;
      pillow.castShadow = true;
      bedGroup.add(pillow);
    });
  }

  function buildDeskAndPC() {
    const deskGroup = new THREE.Group();
    const dW = 1.42;
    const dH = 0.76;
    const dD = 0.62;
    deskGroup.position.set(0.47, 0, ROOM.zMin + dD / 2);
    roomGroup.add(deskGroup);

    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(dW, 0.032, dD),
      MATS.deskWood,
    );
    deskTop.position.y = dH - 0.016;
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    const leftLeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.036, dH - 0.032, dD - 0.04),
      MATS.deskWood,
    );
    leftLeg.position.set(-dW / 2 + 0.024, (dH - 0.032) / 2, 0);
    leftLeg.castShadow = true;
    deskGroup.add(leftLeg);

    const pedW = 0.4;
    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(pedW, dH - 0.032, dD - 0.04),
      MATS.deskWood,
    );
    pedestal.position.set(dW / 2 - pedW / 2 - 0.015, (dH - 0.032) / 2, 0);
    pedestal.castShadow = true;
    deskGroup.add(pedestal);

    for (let i = 0; i < 3; i++) {
      const dy = 0.14 + i * 0.21;
      const face = new THREE.Mesh(
        new THREE.BoxGeometry(pedW - 0.03, 0.18, 0.018),
        MATS.deskWood,
      );
      face.position.set(dW / 2 - pedW / 2 - 0.015, dy, dD / 2 - 0.016);
      const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 10, 10),
        MATS.darkHandle,
      );
      knob.position.set(dW / 2 - pedW / 2 - 0.015, dy, dD / 2 + 0.002);
      deskGroup.add(face, knob);
    }

    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.034, 0.23, 16),
      MATS.matteBlack,
    );
    bottle.position.set(-0.675, dH + 0.115, -0.2);
    bottle.castShadow = true;
    deskGroup.add(bottle);

    // Black Widescreen Desktop Monitor (Left-Center)
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-0.37, dH, -0.07);
    deskGroup.add(monitorGroup);

    const mBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.012, 0.16),
      MATS.matteBlack,
    );
    const mNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.16, 0.028),
      MATS.matteBlack,
    );
    mNeck.position.set(0, 0.08, -0.035);
    const mBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.33, 0.022),
      MATS.matteBlack,
    );
    mBezel.position.set(0, 0.25, 0);
    mBezel.castShadow = true;
    mBezel.userData = {
      interactType: "pc-monitor",
      label: "PC Monitor — Click to Zoom",
    };
    const mScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.556, 0.308),
      new THREE.MeshBasicMaterial({ map: monitorTex }),
    );
    mScreen.position.set(0, 0.25, 0.012);
    mScreen.userData = {
      interactType: "pc-monitor",
      label: "PC Monitor — Click to Zoom",
    };
    monitorGroup.add(mBase, mNeck, mBezel, mScreen);

    // Compact White Mechanical Keyboard
    const kbGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x000000,
      emissiveIntensity: 0,
      roughness: 0.38,
    });
    const mechKb = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.016, 0.105),
      kbGlowMat,
    );
    mechKb.position.set(-0.37, dH + 0.008, 0.16);
    mechKb.castShadow = true;
    deskGroup.add(mechKb);

    // Large Black Mousepad & Wireless Mouse
    const mousepad = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.003, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x181a21, roughness: 0.88 }),
    );
    mousepad.position.set(0.22, dH + 0.002, 0.12);
    deskGroup.add(mousepad);

    const mouse = new THREE.Mesh(
      new THREE.BoxGeometry(0.058, 0.024, 0.098),
      MATS.matteBlack,
    );
    mouse.position.set(0.42, dH + 0.014, 0.16);
    deskGroup.add(mouse);

    // Black Mid-Tower PC Case (Back-Right)
    const pcGroup = new THREE.Group();
    pcGroup.position.set(0.49, dH, -0.09);
    deskGroup.add(pcGroup);

    const pcCase = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.42, 0.38),
      MATS.matteBlack,
    );
    pcCase.position.y = 0.21;
    pcCase.castShadow = true;
    pcCase.userData = {
      interactType: "pc-tower",
      label: "PC Tower — Toggle Power",
    };
    pcGroup.add(pcCase);

    const webcam = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.028, 0.032),
      MATS.matteBlack,
    );
    webcam.position.set(0, 0.435, 0.14);
    pcGroup.add(webcam);

    const powerRingMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
    const powerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.01, 0.0025, 8, 18),
      powerRingMat,
    );
    powerRing.position.set(-0.05, 0.39, 0.192);
    pcGroup.add(powerRing);

    const pcFans = [];
    const fanMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    [0.3, 0.15].forEach((fy) => {
      const fan = new THREE.Mesh(
        new THREE.TorusGeometry(0.048, 0.008, 10, 22),
        fanMat,
      );
      fan.rotation.y = Math.PI / 2;
      fan.position.set(-0.102, fy, 0.06);
      pcGroup.add(fan);
      pcFans.push(fan);
    });

    return { pcFans, powerRingMat, kbGlowMat, fanMat };
  }

  function buildVivoBookF580ZD() {
    const vivoGroup = new THREE.Group();
    vivoGroup.position.set(0.62, 0.765, -1.43);
    vivoGroup.rotation.y = -0.21;
    roomGroup.add(vivoGroup);

    const vW = 0.36;
    const vD = 0.246;
    const vH = 0.012;
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x1a1c24,
      roughness: 0.34,
      metalness: 0.65,
    });
    const goldChamferMat = new THREE.MeshStandardMaterial({
      color: 0xd6b87c,
      roughness: 0.24,
      metalness: 0.88,
    });
    const brushedLidMat = new THREE.MeshStandardMaterial({
      map: makeBrushedLidTexture(),
      roughness: 0.32,
      metalness: 0.72,
    });

    const vivoBase = new THREE.Mesh(
      new THREE.BoxGeometry(vW, vH, vD),
      gunmetalMat,
    );
    vivoBase.position.y = vH / 2;
    vivoBase.castShadow = true;
    vivoBase.userData = {
      interactType: "laptop",
      label: "ASUS VivoBook — Click to Zoom",
    };
    vivoGroup.add(vivoBase);

    const chamfer = new THREE.Mesh(
      new THREE.BoxGeometry(vW + 0.003, 0.0025, vD + 0.003),
      goldChamferMat,
    );
    chamfer.position.y = vH - 0.0012;
    vivoGroup.add(chamfer);

    const vivoDeck = new THREE.Mesh(
      new THREE.PlaneGeometry(vW - 0.008, vD - 0.008),
      new THREE.MeshStandardMaterial({
        map: makeVivoDeckTexture(),
        roughness: 0.42,
        metalness: 0.35,
      }),
    );
    vivoDeck.rotation.x = -Math.PI / 2;
    vivoDeck.position.y = vH + 0.0005;
    vivoDeck.userData = {
      interactType: "laptop",
      label: "ASUS VivoBook — Click to Zoom",
    };
    vivoGroup.add(vivoDeck);

    const vivoLidPivot = new THREE.Group();
    vivoLidPivot.position.set(0, vH, -vD / 2);
    vivoLidPivot.rotation.x = Math.PI / 2;
    vivoGroup.add(vivoLidPivot);

    const lidShell = new THREE.Mesh(
      new THREE.BoxGeometry(vW, vD, 0.006),
      brushedLidMat,
    );
    lidShell.position.set(0, vD / 2, 0);
    lidShell.castShadow = true;
    vivoLidPivot.add(lidShell);

    const vivoScreenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(vW - 0.022, vD - 0.03),
      new THREE.MeshBasicMaterial({ map: vivoTex }),
    );
    vivoScreenMesh.position.set(0, vD / 2 + 0.004, 0.004);
    vivoScreenMesh.userData = {
      interactType: "laptop-screen",
      label: "ASUS VivoBook — Click to Zoom / Switch Tabs",
    };
    vivoLidPivot.add(vivoScreenMesh);

    return { vivoLidPivot };
  }

  function buildDeskChair() {
    const chairGroup = new THREE.Group();
    chairGroup.position.set(-0.04, 0, -0.88);
    chairGroup.rotation.y = 0.45;
    roomGroup.add(chairGroup);

    const maroonChairMat = new THREE.MeshStandardMaterial({
      color: 0x6e1f2d,
      roughness: 0.85,
    });

    const chairBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.045, 5),
      MATS.matteBlack,
    );
    chairBase.position.y = 0.045;
    const chairStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.36, 12),
      MATS.matteBlack,
    );
    chairStem.position.y = 0.23;
    const chairSeat = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.065, 0.42),
      maroonChairMat,
    );
    chairSeat.position.y = 0.43;
    chairSeat.castShadow = true;
    const chairSeatTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.446, 0.012, 0.426),
      MATS.whiteTrim,
    );
    chairSeatTrim.position.y = 0.46;
    const chairBackrest = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.46, 0.042),
      MATS.matteBlack,
    );
    chairBackrest.position.set(0, 0.7, -0.19);
    chairBackrest.rotation.x = -0.1;
    chairBackrest.castShadow = true;

    [-0.22, 0.22].forEach((ax) => {
      const armPost = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.16, 0.03),
        MATS.matteBlack,
      );
      armPost.position.set(ax, 0.52, -0.02);
      const armPad = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.024, 0.24),
        MATS.matteBlack,
      );
      armPad.position.set(ax, 0.6, -0.02);
      chairGroup.add(armPost, armPad);
    });

    chairGroup.add(
      chairBase,
      chairStem,
      chairSeat,
      chairSeatTrim,
      chairBackrest,
    );
    return chairGroup;
  }

  function buildSofaBench() {
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(1.41, 0, -0.22);
    roomGroup.add(sofaGroup);

    const slateBlueMat = new THREE.MeshStandardMaterial({
      color: 0x5c738a,
      roughness: 0.85,
    });
    const bolsterMat = new THREE.MeshStandardMaterial({
      color: 0xf6f3ed,
      roughness: 0.82,
    });

    const sofaBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.3, 1.54),
      slateBlueMat,
    );
    sofaBody.position.y = 0.27;
    sofaBody.castShadow = true;
    sofaBody.receiveShadow = true;
    sofaGroup.add(sofaBody);

    [
      [-0.26, -0.68],
      [0.26, -0.68],
      [-0.26, 0.68],
      [0.26, 0.68],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.018, 0.12, 10),
        MATS.darkWalnut,
      );
      leg.position.set(lx, 0.06, lz);
      sofaGroup.add(leg);
    });

    const bolster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 1.38, 20),
      bolsterMat,
    );
    bolster.rotation.x = Math.PI / 2;
    bolster.position.set(0.2, 0.53, 0);
    bolster.castShadow = true;
    sofaGroup.add(bolster);
  }

  function buildBookshelfRack() {
    const rackGroup = new THREE.Group();
    rackGroup.position.set(1.54, 0, -1.46);
    roomGroup.add(rackGroup);

    const rW = 0.42;
    const rD = 0.78;
    const rH = 1.98;

    const rackBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, rH, rD),
      MATS.darkWalnut,
    );
    rackBack.position.set(rW / 2 - 0.012, rH / 2, 0);
    rackGroup.add(rackBack);

    [-rD / 2 + 0.018, rD / 2 - 0.018].forEach((sz) => {
      const side = new THREE.Mesh(
        new THREE.BoxGeometry(rW, rH, 0.032),
        MATS.darkWalnut,
      );
      side.position.set(0, rH / 2, sz);
      side.castShadow = true;
      rackGroup.add(side);
    });

    [0.08, 0.54, 1.02, 1.5, 1.96].forEach((sy) => {
      const shelf = new THREE.Mesh(
        new THREE.BoxGeometry(rW, 0.028, rD),
        MATS.darkWalnut,
      );
      shelf.position.set(0, sy, 0);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      rackGroup.add(shelf);
    });

    for (let n = 0; n < 4; n++) {
      const nb = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.024, 0.22),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
      );
      nb.position.set(-0.02, 1.53 + n * 0.026, -0.18);
      rackGroup.add(nb);
    }

    [0x1e3a5f, 0x7c2d36, 0x334155, 0x92400e, 0x475569].forEach((col, i) => {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.24, 0.036),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 }),
      );
      book.position.set(0.0, 1.15, -0.26 + i * 0.042);
      rackGroup.add(book);
    });

    [-0.18, 0.18].forEach((bz, bi) => {
      const bin = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.24, 0.3),
        new THREE.MeshStandardMaterial({
          color: bi === 0 ? 0xd6c7b2 : 0x94a3b8,
          roughness: 0.85,
        }),
      );
      bin.position.set(-0.02, 0.21, bz);
      rackGroup.add(bin);
    });
  }

  function buildRugAndDetails() {
    const rugMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.01, 1.82),
      new THREE.MeshStandardMaterial({
        map: makeRugTexture(),
        roughness: 0.88,
      }),
    );
    rugMesh.position.set(0.12, 0.005, 0.08);
    rugMesh.receiveShadow = true;
    roomGroup.add(rugMesh);
  }

  // Assemble Complete Room Scene
  const { doorPivot, leverOut, leverIn } = buildRoomShell();
  const { closetWestDoorPivot, closetEastDoorPivot, verticalBolt, boltBaseY } =
    buildWardrobeCloset();
  buildSideTable();
  buildDoubleBed();
  const { pcFans, powerRingMat, kbGlowMat, fanMat } = buildDeskAndPC();
  const { vivoLidPivot } = buildVivoBookF580ZD();
  const chair = buildDeskChair();
  buildSofaBench();
  buildBookshelfRack();
  buildRugAndDetails();

  return {
    doorPivot,
    leverOut,
    leverIn,
    closetWestDoorPivot,
    closetEastDoorPivot,
    verticalBolt,
    boltBaseY,
    closetInteriorLight,
    vivoLidPivot,
    pcCyanLight,
    powerRingMat,
    fanMat,
    kbGlowMat,
    roomGroup,
    chair,
  };
}
