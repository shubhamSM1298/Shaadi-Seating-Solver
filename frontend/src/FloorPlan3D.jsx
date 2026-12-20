import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { warmthColor, textOn } from "./color.js";
import {
  tableNum,
  getConcertTableTiers,
  CONCERT_TIER_STYLE,
  getOfficePrestigeMap,
  officePrestigeColor,
  officePrestigeText,
} from "./derive.js";
import { useTheme } from "./themes.jsx";

// Build a crisp canvas texture for each round tabletop showing the table number
function makeTableTopTexture(num, bgHex, fgHex) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle decorative inner ring
  ctx.strokeStyle = fgHex === "#2A1F16" ? "rgba(42,31,22,0.18)" : "rgba(255,255,255,0.28)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
  ctx.stroke();

  // Table number
  ctx.fillStyle = fgHex;
  ctx.font = "700 84px 'DM Sans', 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(num), size / 2, size / 2 + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Compute chair positions oriented along the mandap-facing crescent (matches 2D FloorPlan)
function buildSeatSlots3D(units, capacity, table, mandap) {
  const slots = [];
  for (const u of units) {
    for (const m of u.members) {
      slots.push({
        kind: "guest",
        side: u.side,
        elderly: m.elderly,
        wheelchair: m.wheelchair,
      });
      if (m.wheelchair) {
        slots.push({ kind: "clear" }, { kind: "clear" });
      }
    }
  }
  while (slots.length < capacity) slots.push({ kind: "empty" });
  const capped = slots.slice(0, capacity);

  const ringR = 1.24;
  if (!mandap) {
    return capped.map((s, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / capacity;
      return { ...s, angle: a, x: table.x + ringR * Math.cos(a), z: table.y + ringR * Math.sin(a) };
    });
  }

  const angleToMandap = Math.atan2(mandap.cy - table.y, mandap.cx - table.x);
  const openGap = capacity <= 6 ? 1.85 : capacity <= 8 ? 1.55 : 1.26;
  const span = Math.PI * 2 - openGap;
  const start = angleToMandap + openGap / 2;
  return capped.map((s, i) => {
    const t = capacity === 1 ? 0.5 : i / (capacity - 1);
    const a = start + t * span;
    return { ...s, angle: a, x: table.x + ringR * Math.cos(a), z: table.y + ringR * Math.sin(a) };
  });
}

function getCameraPreset(preset, W, H) {
  const cx = W / 2;
  const cz = H / 2;
  const span = Math.max(W, H);
  if (preset === "front") {
    return { pos: [cx, 7.2, H + span * 0.22], target: [cx, 1.8, 3.0] };
  }
  if (preset === "top") {
    return { pos: [cx, span * 1.05, cz + 0.01], target: [cx, 0, cz] };
  }
  if (preset === "side") {
    return { pos: [-span * 0.28, span * 0.28, cz + 2], target: [cx, 1.2, cz - 1] };
  }
  // Default: warm 3/4 architectural overview showing ALL 4 corners comfortably
  return { pos: [cx + W * 0.24, span * 0.72, H + span * 0.6], target: [cx, 0.2, cz] };
}

export default function FloorPlan3D({ wedding, tableUnits, selected, onSelect }) {
  const { theme } = useTheme();
  const pal = theme.palette3d;
  const mountRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const selRingRef = useRef(null);
  const weddingTablesRef = useRef(wedding.tables);
  weddingTablesRef.current = wedding.tables;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const [preset, setPreset] = useState("overview");
  const [webglError, setWebglError] = useState(false);

  const W = wedding.hall.width;
  const H = wedding.hall.height;

  // Apply smooth camera preset change
  const jumpCamera = (name) => {
    setPreset(name);
    if (!cameraRef.current || !controlsRef.current) return;
    const p = getCameraPreset(name, W, H);
    cameraRef.current.position.set(...p.pos);
    controlsRef.current.target.set(...p.target);
    controlsRef.current.update();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(pal.bg);
    scene.fog = new THREE.Fog(pal.bg, Math.max(W, H) * 1.45, Math.max(W, H) * 3.1);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 400);
    const startCam = getCameraPreset("overview", W, H);
    camera.position.set(...startCam.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minDistance = 8;
    controls.maxDistance = Math.max(W, H) * 2.2;
    controls.target.set(...startCam.target);
    controls.update();
    controlsRef.current = controls;

    // Track disposable textures/geometries/materials
    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    // ---- Warm Daylight & Festive Lighting ----
    scene.add(new THREE.AmbientLight("#fff6e8", 0.62));
    scene.add(new THREE.HemisphereLight("#fffaf0", "#d8c4a6", 0.68));

    const sun = new THREE.DirectionalLight("#fff1d6", 1.15);
    sun.position.set(W * 0.85, Math.max(W, H) * 0.9, H * 0.55);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = Math.max(W, H) * 0.72;
    sun.shadow.camera.left = -sc;
    sun.shadow.camera.right = sc;
    sun.shadow.camera.top = sc;
    sun.shadow.camera.bottom = -sc;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = Math.max(W, H) * 2.8;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    // ---- Floor Slab & Sandstone Base ----
    const outerFloor = new THREE.Mesh(
      track(new THREE.PlaneGeometry(W + 60, H + 60)),
      track(new THREE.MeshStandardMaterial({ color: pal.outerFloor, roughness: 0.95 }))
    );
    outerFloor.rotation.x = -Math.PI / 2;
    outerFloor.position.set(W / 2, -0.06, H / 2);
    outerFloor.receiveShadow = true;
    scene.add(outerFloor);

    const hallFloor = new THREE.Mesh(
      track(new THREE.BoxGeometry(W, 0.16, H)),
      track(new THREE.MeshStandardMaterial({ color: pal.hallFloor, roughness: 0.72, metalness: 0.02 }))
    );
    hallFloor.position.set(W / 2, -0.08, H / 2);
    hallFloor.receiveShadow = true;
    scene.add(hallFloor);

    // ---- Low Dollhouse Perimeter Walls ----
    const wallMat = track(new THREE.MeshStandardMaterial({ color: pal.wall, roughness: 0.85 }));
    const wallH = 1.65;
    const wallT = 0.28;
    const addWall = (x, z, w, d) => {
      const m = new THREE.Mesh(track(new THREE.BoxGeometry(w, wallH, d)), wallMat);
      m.position.set(x, wallH / 2, z);
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
    };
    addWall(W / 2, -wallT / 2, W + wallT * 2, wallT); // front wall
    addWall(-wallT / 2, H / 2, wallT, H); // left wall
    addWall(W + wallT / 2, H / 2, wallT, H); // right wall
    // Split back wall around main entrance
    const ent = wedding.main_entrance;
    if (ent) {
      const halfGap = (ent.width || 3.4) / 2;
      const leftLen = Math.max(0.5, ent.x - halfGap);
      const rightLen = Math.max(0.5, W - (ent.x + halfGap));
      addWall(leftLen / 2, H + wallT / 2, leftLen, wallT);
      addWall(W - rightLen / 2, H + wallT / 2, rightLen, wallT);
      // Decorative Main Entrance Arch
      const archMat = track(new THREE.MeshStandardMaterial({ color: pal.arch, roughness: 0.5 }));
      const postGeo = track(new THREE.BoxGeometry(0.45, 3.2, 0.55));
      const pL = new THREE.Mesh(postGeo, archMat);
      pL.position.set(ent.x - halfGap, 1.6, H + 0.14);
      const pR = new THREE.Mesh(postGeo, archMat);
      pR.position.set(ent.x + halfGap, 1.6, H + 0.14);
      const lintel = new THREE.Mesh(track(new THREE.BoxGeometry(ent.width + 0.9, 0.5, 0.6)), archMat);
      lintel.position.set(ent.x, 3.2, H + 0.14);
      pL.castShadow = pR.castShadow = lintel.castShadow = true;
      scene.add(pL, pR, lintel);
    } else {
      addWall(W / 2, H + wallT / 2, W + wallT * 2, wallT);
    }

    // ---- Open-side Airy Railing Markers ----
    const openMat = track(new THREE.MeshStandardMaterial({ color: "#5e90b5", roughness: 0.4, metalness: 0.25, transparent: true, opacity: 0.55 }));
    for (const s of wedding.open_sides ?? []) {
      const [x1, z1] = s.start;
      const [x2, z2] = s.end;
      const len = Math.hypot(x2 - x1, z2 - z1);
      const rail = new THREE.Mesh(track(new THREE.BoxGeometry(len, 0.55, 0.12)), openMat);
      rail.position.set((x1 + x2) / 2, 0.4, (z1 + z2) / 2);
      rail.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      scene.add(rail);
    }

    // ---- Emergency Exits (green sign headers) ----
    const exitMat = track(new THREE.MeshStandardMaterial({ color: "#25704c", emissive: "#1b563a", emissiveIntensity: 0.35, roughness: 0.4 }));
    for (const ex of wedding.emergency_exits ?? []) {
      const sign = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.55, 1.6)), exitMat);
      sign.position.set(ex.x === 0 ? -0.18 : W + 0.18, 2.0, ex.y);
      scene.add(sign);
    }

    // ---- Ceremonial Red Runner / Walkways ----
    for (const wk of wedding.walkways ?? []) {
      const isMain = wk.id === "W-main";
      const mesh = new THREE.Mesh(
        track(new THREE.PlaneGeometry(wk.w, wk.h)),
        track(
          new THREE.MeshStandardMaterial({
            color: isMain ? pal.runner : "#efe3cd",
            roughness: 0.92,
            transparent: true,
            opacity: isMain ? 0.42 : 0.35,
          })
        )
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(wk.x + wk.w / 2, isMain ? 0.02 : 0.012, wk.y + wk.h / 2);
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    // ---- Dance Floor (Courtyard Hall) ----
    for (const f of wedding.features ?? []) {
      if (f.type === "dance_floor") {
        const df = new THREE.Mesh(
          track(new THREE.BoxGeometry(f.width, 0.08, f.height)),
          track(new THREE.MeshStandardMaterial({ color: "#d4ba92", roughness: 0.42, metalness: 0.08 }))
        );
        df.position.set(f.x + f.width / 2, 0.04, f.y + f.height / 2);
        df.receiveShadow = true;
        scene.add(df);
      }
    }

    // ---- Front-Centre Stage (& optional Ornate Mandap) ----
    const stage = wedding.stage;
    const mandap = wedding.mandap;
    if (stage) {
      const stageH = 0.65;
      const stageMesh = new THREE.Mesh(
        track(new THREE.BoxGeometry(stage.w, stageH, stage.h)),
        track(new THREE.MeshStandardMaterial({ color: pal.stage, roughness: 0.65 }))
      );
      stageMesh.position.set(stage.x + stage.w / 2, stageH / 2, stage.y + stage.h / 2);
      stageMesh.castShadow = true;
      stageMesh.receiveShadow = true;
      scene.add(stageMesh);

      // Trim
      const trim = new THREE.Mesh(
        track(new THREE.BoxGeometry(stage.w + 0.14, 0.08, stage.h + 0.14)),
        track(new THREE.MeshStandardMaterial({ color: pal.trim, roughness: 0.35, metalness: 0.55 }))
      );
      trim.position.set(stage.x + stage.w / 2, stageH, stage.y + stage.h / 2);
      scene.add(trim);

      // Left/right stairs if present
      for (const st of [stage.steps_left, stage.steps_right].filter(Boolean)) {
        const stepMesh = new THREE.Mesh(
          track(new THREE.BoxGeometry(st.w, stageH * 0.5, st.h)),
          track(new THREE.MeshStandardMaterial({ color: "#ecd9cf", roughness: 0.72 }))
        );
        stepMesh.position.set(st.x + st.w / 2, stageH * 0.25, st.y + st.h / 2);
        stepMesh.receiveShadow = true;
        scene.add(stepMesh);
      }

      // Wheelchair stage ramp (right side)
      if (stage.ramp) {
        const rampMat = track(new THREE.MeshStandardMaterial({ color: "#d4e6f2", roughness: 0.7 }));
        const ramp = new THREE.Mesh(track(new THREE.BoxGeometry(stage.ramp.w, 0.14, stage.ramp.h)), rampMat);
        ramp.position.set(stage.ramp.x + stage.ramp.w / 2, stageH / 2 - 0.04, stage.ramp.y + stage.ramp.h / 2);
        ramp.rotation.z = Math.atan2(stageH, stage.ramp.w);
        ramp.receiveShadow = true;
        scene.add(ramp);
      }
    }

    if (stage && mandap) {
      const stageH = 0.65;
      if (theme.isWedding) {
        // Ornate Wedding Mandap: 4 brass pillars, marigold canopy, crest, sacred Havan Kund
        const pillarMat = track(new THREE.MeshStandardMaterial({ color: "#dca032", roughness: 0.3, metalness: 0.65 }));
        const pillarH = 3.8;
        const pillarGeo = track(new THREE.CylinderGeometry(0.14, 0.2, pillarH, 16));
        const baseGeo = track(new THREE.BoxGeometry(0.5, 0.22, 0.5));
        const corners = [
          [mandap.x + 0.15, mandap.y + 0.15],
          [mandap.x + mandap.w - 0.15, mandap.y + 0.15],
          [mandap.x + 0.15, mandap.y + mandap.h - 0.15],
          [mandap.x + mandap.w - 0.15, mandap.y + mandap.h - 0.15],
        ];
        for (const [px, pz] of corners) {
          const base = new THREE.Mesh(baseGeo, pillarMat);
          base.position.set(px, stageH + 0.11, pz);
          base.castShadow = true;
          scene.add(base);

          const p = new THREE.Mesh(pillarGeo, pillarMat);
          p.position.set(px, stageH + pillarH / 2, pz);
          p.castShadow = true;
          scene.add(p);
        }

        const canopyMat = track(
          new THREE.MeshStandardMaterial({
            color: pal.canopy,
            roughness: 0.62,
            transparent: true,
            opacity: 0.92,
          })
        );
        const canopy = new THREE.Mesh(track(new THREE.BoxGeometry(mandap.w + 0.35, 0.26, mandap.h + 0.35)), canopyMat);
        canopy.position.set(mandap.cx, stageH + pillarH + 0.1, mandap.cy);
        canopy.castShadow = true;
        scene.add(canopy);

        const crest = new THREE.Mesh(
          track(new THREE.ConeGeometry(mandap.w * 0.52, 1.3, 4)),
          track(new THREE.MeshStandardMaterial({ color: pal.crest, roughness: 0.55 }))
        );
        crest.position.set(mandap.cx, stageH + pillarH + 0.85, mandap.cy);
        crest.rotation.y = Math.PI / 4;
        crest.castShadow = true;
        scene.add(crest);

        const kund = new THREE.Mesh(
          track(new THREE.BoxGeometry(1.05, 0.3, 1.05)),
          track(new THREE.MeshStandardMaterial({ color: "#b65a34", roughness: 0.8 }))
        );
        kund.position.set(mandap.cx, stageH + 0.15, mandap.cy);
        scene.add(kund);

        const fire = new THREE.Mesh(
          track(new THREE.ConeGeometry(0.24, 0.55, 8)),
          track(new THREE.MeshStandardMaterial({ color: "#ff7e29", emissive: "#ff5500", emissiveIntensity: 1.5, roughness: 0.2 }))
        );
        fire.position.set(mandap.cx, stageH + 0.5, mandap.cy);
        scene.add(fire);

        const fireLight = new THREE.PointLight("#ff9a3c", 2.2, 14);
        fireLight.position.set(mandap.cx, stageH + 1.8, mandap.cy);
        scene.add(fireLight);
      } else if (theme.id === "corporate") {
        // Office / Conference: sleek podium + wide front backdrop screen (NO mandap)
        const screen = new THREE.Mesh(
          track(new THREE.BoxGeometry(stage.w - 3.6, 2.8, 0.22)),
          track(new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.35 }))
        );
        screen.position.set(mandap.cx, stageH + 1.65, stage.y + 0.45);
        screen.castShadow = true;
        scene.add(screen);

        const frame = new THREE.Mesh(
          track(new THREE.BoxGeometry(stage.w - 3.3, 3.0, 0.14)),
          track(new THREE.MeshStandardMaterial({ color: pal.crest, roughness: 0.45 }))
        );
        frame.position.set(mandap.cx, stageH + 1.65, stage.y + 0.36);
        scene.add(frame);

        const podium = new THREE.Mesh(
          track(new THREE.BoxGeometry(1.1, 1.1, 0.65)),
          track(new THREE.MeshStandardMaterial({ color: pal.crest, roughness: 0.4 }))
        );
        podium.position.set(mandap.cx, stageH + 0.55, mandap.cy + 0.65);
        podium.castShadow = true;
        scene.add(podium);
      } else if (theme.id === "concert") {
        // Concert: open Main Stage + left/right speaker stacks + subtle backdrop (NO mandap)
        const spkMat = track(new THREE.MeshStandardMaterial({ color: "#2d1f33", roughness: 0.6, metalness: 0.25 }));
        const spkGeo = track(new THREE.BoxGeometry(1.2, 2.8, 1.1));
        for (const sx of [stage.x + 1.1, stage.x + stage.w - 1.1]) {
          const spk = new THREE.Mesh(spkGeo, spkMat);
          spk.position.set(sx, stageH + 1.4, stage.y + stage.h * 0.42);
          spk.castShadow = true;
          scene.add(spk);
        }
        const backdrop = new THREE.Mesh(
          track(new THREE.BoxGeometry(stage.w - 4.2, 3.0, 0.22)),
          track(new THREE.MeshStandardMaterial({ color: pal.canopy, roughness: 0.55 }))
        );
        backdrop.position.set(mandap.cx, stageH + 1.5, stage.y + 0.4);
        backdrop.castShadow = true;
        scene.add(backdrop);
      } else {
        // Banquet: dressed head host table (NO mandap)
        const headTbl = new THREE.Mesh(
          track(new THREE.BoxGeometry(5.2, 0.82, 1.3)),
          track(new THREE.MeshStandardMaterial({ color: "#fcfefb", roughness: 0.62 }))
        );
        headTbl.position.set(mandap.cx, stageH + 0.41, mandap.cy);
        headTbl.castShadow = true;
        scene.add(headTbl);

        const runner = new THREE.Mesh(
          track(new THREE.BoxGeometry(5.26, 0.05, 0.55)),
          track(new THREE.MeshStandardMaterial({ color: pal.crest, roughness: 0.5 }))
        );
        runner.position.set(mandap.cx, stageH + 0.83, mandap.cy);
        scene.add(runner);
      }
    }

    // ---- Food Serving Buffets ----
    for (const b of wedding.buffets ?? []) {
      const base = new THREE.Mesh(
        track(new THREE.BoxGeometry(b.w, 0.95, b.h)),
        track(new THREE.MeshStandardMaterial({ color: pal.buffet, roughness: 0.72 }))
      );
      base.position.set(b.x + b.w / 2, 0.475, b.y + b.h / 2);
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);

      const top = new THREE.Mesh(
        track(new THREE.BoxGeometry(b.w + 0.12, 0.08, b.h + 0.12)),
        track(new THREE.MeshStandardMaterial({ color: "#f8f4ec", roughness: 0.45 }))
      );
      top.position.set(b.x + b.w / 2, 0.97, b.y + b.h / 2);
      top.receiveShadow = true;
      scene.add(top);

      // Chafing dishes
      const count = b.station_count || 4;
      const dishMat = track(new THREE.MeshStandardMaterial({ color: "#d6a43e", metalness: 0.7, roughness: 0.28 }));
      const dishGeo = track(new THREE.BoxGeometry(0.95, 0.26, 0.65));
      for (let i = 0; i < count; i++) {
        const dx = b.x + (b.w * (i + 0.5)) / count;
        const dish = new THREE.Mesh(dishGeo, dishMat);
        dish.position.set(dx, 1.14, b.y + b.h * 0.45);
        dish.castShadow = true;
        scene.add(dish);
      }
    }

    // ---- Brass Patio Heaters (REMOVED in Concert & Office modes!) ----
    if (theme.id !== "concert" && theme.id !== "corporate") {
      const poleMat = track(new THREE.MeshStandardMaterial({ color: "#b67e28", metalness: 0.7, roughness: 0.35 }));
      const glowMat = track(new THREE.MeshStandardMaterial({ color: "#ffbf5e", emissive: "#ff8c1a", emissiveIntensity: 1.3 }));
      const poleGeo = track(new THREE.CylinderGeometry(0.06, 0.12, 2.2, 10));
      const domeGeo = track(new THREE.ConeGeometry(0.45, 0.22, 14));
      const glowGeo = track(new THREE.CylinderGeometry(0.14, 0.14, 0.35, 10));
      for (const h of wedding.heaters ?? []) {
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.set(h.x, 1.1, h.y);
        pole.castShadow = true;
        scene.add(pole);

        const core = new THREE.Mesh(glowGeo, glowMat);
        core.position.set(h.x, 2.0, h.y);
        scene.add(core);

        const dome = new THREE.Mesh(domeGeo, poleMat);
        dome.position.set(h.x, 2.3, h.y);
        scene.add(dome);
      }
    }

    // ---- Round Banquet Tables, Oriented Chairs & Seated Guests ----
    const pickables = [];
    const chairSeatGeo = track(new THREE.BoxGeometry(0.32, 0.08, 0.3));
    const chairBackGeo = track(new THREE.BoxGeometry(0.32, 0.46, 0.06));
    const chairLegMat = track(new THREE.MeshStandardMaterial({ color: "#6c5947", roughness: 0.75 }));
    const chairCushionMat = track(new THREE.MeshStandardMaterial({ color: "#efe4d2", roughness: 0.85 }));
    const torsoGeo = track(new THREE.CylinderGeometry(0.11, 0.16, 0.46, 10));
    const headGeo = track(new THREE.SphereGeometry(0.115, 12, 10));
    const groomMat = track(new THREE.MeshStandardMaterial({ color: pal.sideA, roughness: 0.55 }));
    const brideMat = track(new THREE.MeshStandardMaterial({ color: pal.sideB, roughness: 0.55 }));
    const headMat = track(new THREE.MeshStandardMaterial({ color: "#f0d2b6", roughness: 0.65 }));
    const elderRingGeo = track(new THREE.TorusGeometry(0.22, 0.035, 8, 16));
    const elderRingMat = track(new THREE.MeshStandardMaterial({ color: "#e5a324", emissive: "#b57410", emissiveIntensity: 0.35 }));
    const wcBoxGeo = track(new THREE.BoxGeometry(0.42, 0.36, 0.42));
    const wcMat = track(new THREE.MeshStandardMaterial({ color: "#3b6f99", roughness: 0.55 }));
    const skirtGeo = track(new THREE.CylinderGeometry(0.86, 0.94, 0.78, 28));
    const topGeo = track(new THREE.CircleGeometry(0.86, 28));
    const accRingGeo = track(new THREE.RingGeometry(1.06, 1.18, 28));
    const accRingMat = track(new THREE.MeshBasicMaterial({ color: "#3b6f99", side: THREE.DoubleSide, transparent: true, opacity: 0.65 }));
    const selRingGeo = track(new THREE.RingGeometry(1.42, 1.62, 32));
    const selRingMat = track(new THREE.MeshBasicMaterial({ color: pal.sideA, side: THREE.DoubleSide }));
    const selRing = new THREE.Mesh(selRingGeo, selRingMat);
    selRing.rotation.x = -Math.PI / 2;
    selRing.position.set(0, 0.04, 0);
    selRing.visible = false;
    scene.add(selRing);
    selRingRef.current = selRing;

    const isConcert3d = theme.id === "concert";
    const isOffice3d = theme.id === "corporate";
    const cTiers3d = isConcert3d ? getConcertTableTiers(wedding.tables, wedding.current?.table_tiers) : {};
    const oPrest3d = isOffice3d ? getOfficePrestigeMap(wedding.tables, wedding.current?.table_prestige) : {};

    for (const t of wedding.tables) {
      const colorHex = isConcert3d
        ? CONCERT_TIER_STYLE[cTiers3d[t.id] || "low"].bg
        : isOffice3d
        ? officePrestigeColor(oPrest3d[t.id] ?? 50)
        : warmthColor(t.warmth);
      const textHex = isConcert3d
        ? CONCERT_TIER_STYLE[cTiers3d[t.id] || "low"].fg
        : isOffice3d
        ? officePrestigeText(oPrest3d[t.id] ?? 50)
        : textOn(t.warmth);

      const skirtMat = track(new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.72 }));
      const skirt = new THREE.Mesh(skirtGeo, skirtMat);
      skirt.position.set(t.x, 0.39, t.y);
      skirt.castShadow = true;
      skirt.receiveShadow = true;
      skirt.userData.tableId = t.id;
      scene.add(skirt);
      pickables.push(skirt);

      const tex = track(makeTableTopTexture(tableNum(t.id), colorHex, textHex));
      const top = new THREE.Mesh(topGeo, track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 })));
      top.rotation.x = -Math.PI / 2;
      top.position.set(t.x, 0.785, t.y);
      top.userData.tableId = t.id;
      scene.add(top);
      pickables.push(top);

      if (t.accessible) {
        const ring = new THREE.Mesh(accRingGeo, accRingMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(t.x, 0.025, t.y);
        scene.add(ring);
      }

      // Oriented banquet chairs & seated guests
      const units = tableUnits.get(t.id) ?? [];
      const slots = buildSeatSlots3D(units, t.capacity, t, mandap);
      for (const s of slots) {
        if (s.kind === "clear") continue;
        const group = new THREE.Group();
        group.position.set(s.x, 0, s.z);
        // Face inward toward the table centre
        group.lookAt(t.x, 0, t.y);

        const seat = new THREE.Mesh(chairSeatGeo, chairCushionMat);
        seat.position.y = 0.44;
        seat.castShadow = true;
        seat.userData.tableId = t.id;
        group.add(seat);
        pickables.push(seat);

        const back = new THREE.Mesh(chairBackGeo, chairLegMat);
        back.position.set(0, 0.68, -0.13);
        back.castShadow = true;
        back.userData.tableId = t.id;
        group.add(back);
        pickables.push(back);

        if (s.kind === "guest") {
          const mat = theme.hasSides ? (s.side === "groom" ? groomMat : brideMat) : groomMat;
          if (s.wheelchair) {
            const wc = new THREE.Mesh(wcBoxGeo, wcMat);
            wc.position.set(0, 0.52, -0.02);
            wc.castShadow = true;
            wc.userData.tableId = t.id;
            group.add(wc);
            pickables.push(wc);
          }
          const body = new THREE.Mesh(torsoGeo, mat);
          body.position.set(0, 0.72, 0.02);
          body.castShadow = true;
          body.userData.tableId = t.id;
          group.add(body);
          pickables.push(body);

          const head = new THREE.Mesh(headGeo, headMat);
          head.position.set(0, 1.07, 0.02);
          head.castShadow = true;
          head.userData.tableId = t.id;
          group.add(head);
          pickables.push(head);

          if (s.elderly && !isConcert3d && !isOffice3d) {
            const halo = new THREE.Mesh(elderRingGeo, elderRingMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(0, 1.24, 0.02);
            group.add(halo);
          }
        }
        scene.add(group);
      }
    }

    // Initialize selection ring immediately if a table is already selected
    const initSel = wedding.tables.find((t) => t.id === selected);
    if (initSel) {
      selRing.position.set(initSel.x, 0.04, initSel.y);
      selRing.visible = true;
    }

    // ---- Click Raycasting ----
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = null;

    const pickAt = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits.length > 0 && hits[0].object.userData.tableId) {
        onSelectRef.current?.(hits[0].object.userData.tableId);
      }
    };

    const onPointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onClick = (e) => {
      if (downPos && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
      pickAt(e.clientX, e.clientY);
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("click", onClick);

    // ---- Responsive Resize ----
    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 800;
      const nh = container.clientHeight || 540;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    // ---- Animation Loop ----
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("click", onClick);
      controls.dispose();
      selRingRef.current = null;
      for (const d of disposables) d.dispose?.();
      renderer.dispose();
    };
  }, [wedding, tableUnits, W, H, pal, theme.isWedding, theme.id, theme.hasSides]);

  // Move the selection ring in-place WITHOUT rebuilding the 3D scene or resetting camera
  useEffect(() => {
    const ring = selRingRef.current;
    if (!ring) return;
    if (!selected) {
      ring.visible = false;
      return;
    }
    const tb = weddingTablesRef.current.find((t) => t.id === selected);
    if (tb) {
      ring.position.set(tb.x, 0.04, tb.y);
      ring.visible = true;
    } else {
      ring.visible = false;
    }
  }, [selected]);

  if (webglError) {
    return (
      <div className="v3d-fallback">
        <p>3D preview needs WebGL enabled in your browser. Please use the 2D floor plan view.</p>
      </div>
    );
  }

  return (
    <div className="v3d-shell">
      <div ref={mountRef} className="v3d-canvas" />
      <div className="v3d-bar" role="group" aria-label="3D camera angles">
        {[
          ["overview", "Overview"],
          ["front", "Front view"],
          ["side", "Side wing"],
          ["top", "Top down"],
        ].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            className={`v3d-btn${preset === id ? " active" : ""}`}
            onClick={() => jumpCamera(id)}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="v3d-hint">
        Drag to rotate · Scroll to zoom · Click any table to inspect
      </div>
    </div>
  );
}
