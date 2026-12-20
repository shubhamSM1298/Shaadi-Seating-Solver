import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function makeLabelTexture(text, bg = "#fffdf8", fg = "#271d16") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "rgba(39,29,22,0.16)";
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 248, 120);
  ctx.fillStyle = fg;
  ctx.font = "700 40px 'DM Sans', 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(text || "").slice(0, 14), 128, 66);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function safeColor(hex, fallback = "#e8dfd2") {
  if (!hex || hex === "transparent") return fallback;
  return hex;
}

export default function LayoutBuilder3D({
  items,
  hallW,
  hallH,
  selectedIds = [],
  onSelectItem,
  overlaps = new Set(),
}) {
  const mountRef = useRef(null);
  const [preset, setPreset] = useState("iso");
  const cameraApiRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const width = mount.clientWidth || 800;
    const height = mount.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f6efe2");
    scene.fog = new THREE.Fog("#f6efe2", 65, 160);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 260);
    const span = Math.max(hallW, hallH);
    camera.position.set(hallW / 2, span * 0.68, hallH + span * 0.56);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.innerHTML = "";
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(hallW / 2, 0.5, hallH / 2);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 5;
    controls.maxDistance = span * 2.4;
    controls.update();

    cameraApiRef.current = (p) => {
      const cx = hallW / 2;
      const cz = hallH / 2;
      if (p === "top") {
        camera.position.set(cx, span * 1.25, cz + 0.01);
        controls.target.set(cx, 0, cz);
      } else if (p === "front") {
        camera.position.set(cx, 7, hallH + span * 0.28);
        controls.target.set(cx, 1.4, cz * 0.5);
      } else {
        camera.position.set(cx + span * 0.36, span * 0.6, hallH + span * 0.44);
        controls.target.set(cx, 0.5, cz);
      }
      controls.update();
    };

    // Sunlit editorial lighting
    scene.add(new THREE.HemisphereLight("#fff9ef", "#d8cbb8", 0.95));
    const sun = new THREE.DirectionalLight("#fff6e8", 1.1);
    sun.position.set(hallW * 0.85, 34, hallH * 0.9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 110;
    const d = Math.max(hallW, hallH) * 0.8;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    scene.add(sun);

    // Outer ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ color: "#eee3d1", roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(hallW / 2, -0.05, hallH / 2);
    ground.receiveShadow = true;
    scene.add(ground);

    // Hall slab
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(hallW, 0.16, hallH),
      new THREE.MeshStandardMaterial({ color: "#fffbf3", roughness: 0.88 })
    );
    floor.position.set(hallW / 2, -0.08, hallH / 2);
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(Math.max(hallW, hallH), Math.max(hallW, hallH), "#cdbba2", "#e6d8c3");
    grid.position.set(hallW / 2, 0.01, hallH / 2);
    scene.add(grid);

    // Low perimeter walls
    const wallMat = new THREE.MeshStandardMaterial({ color: "#e6dac6", roughness: 0.9 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(hallW + 0.4, 2.2, 0.28), wallMat);
    backWall.position.set(hallW / 2, 1.1, -0.14);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.4, hallH), wallMat);
    sideWallL.position.set(-0.14, 0.7, hallH / 2);
    scene.add(sideWallL);

    const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.4, hallH), wallMat);
    sideWallR.position.set(hallW + 0.14, 0.7, hallH / 2);
    scene.add(sideWallR);

    // Pickable meshes list
    const pickables = [];

    for (const it of items) {
      if (it.type === "measurement" || it.type === "text_label") continue;

      const group = new THREE.Group();
      group.position.set(it.x, 0, it.y);
      group.rotation.y = -((it.rotation || 0) * Math.PI) / 180;
      group.userData.itemId = it.id;

      const isSel = selectedIds.includes(it.id);
      const isBad = overlaps.has(it.id);
      const fillHex = safeColor(it.color, "#fffdf8");
      const strokeHex = isBad ? "#a82828" : isSel ? "#1e4d78" : safeColor(it.stroke, "#5f4f41");

      const baseMat = new THREE.MeshStandardMaterial({
        color: fillHex,
        roughness: 0.55,
        metalness: 0.05,
        emissive: isSel ? "#1e4d78" : isBad ? "#a82828" : "#000000",
        emissiveIntensity: isSel ? 0.18 : isBad ? 0.22 : 0,
      });
      const accentMat = new THREE.MeshStandardMaterial({ color: strokeHex, roughness: 0.45 });
      const legMat = new THREE.MeshStandardMaterial({ color: "#5f4f41", roughness: 0.65 });

      const addPick = (mesh) => {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.itemId = it.id;
        group.add(mesh);
        pickables.push(mesh);
      };

      const w = Math.max(0.3, Number(it.w) || 2);
      const h = Math.max(0.25, Number(it.h) || 2);

      if (it.type === "round_table") {
        const r = Math.min(w, h) / 2;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.09, 28), baseMat);
        top.position.y = 0.76;
        addPick(top);

        const tex = makeLabelTexture(it.label, fillHex, strokeHex);
        const cap = new THREE.Mesh(
          new THREE.CircleGeometry(r * 0.78, 24),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true })
        );
        cap.rotation.x = -Math.PI / 2;
        cap.position.y = 0.815;
        group.add(cap);

        const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.72, 16), legMat);
        pedestal.position.y = 0.36;
        addPick(pedestal);

        const chairs = Math.min(16, Math.max(0, Number(it.chairs ?? it.capacity ?? 8)));
        for (let i = 0; i < chairs; i += 1) {
          const ang = (i / Math.max(1, chairs)) * Math.PI * 2;
          const cx = Math.cos(ang) * (r + 0.36);
          const cz = Math.sin(ang) * (r + 0.36);
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.34), accentMat);
          seat.position.set(cx, 0.45, cz);
          seat.rotation.y = -ang;
          addPick(seat);
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.34), accentMat);
          back.position.set(cx + Math.cos(ang) * 0.14, 0.65, cz + Math.sin(ang) * 0.14);
          back.rotation.y = -ang;
          addPick(back);
        }
      } else if (it.type === "rect_table" || it.type === "square_table" || it.type === "vip_seating") {
        const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, h), baseMat);
        top.position.y = 0.76;
        addPick(top);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.05, h + 0.04), accentMat);
        trim.position.y = 0.72;
        group.add(trim);

        const labelTex = makeLabelTexture(it.label, fillHex, strokeHex);
        const cap = new THREE.Mesh(
          new THREE.PlaneGeometry(Math.min(w * 0.8, 2.2), Math.min(h * 0.75, 1.1)),
          new THREE.MeshBasicMaterial({ map: labelTex, transparent: true })
        );
        cap.rotation.x = -Math.PI / 2;
        cap.position.y = 0.82;
        group.add(cap);

        const legOffsets = [[-w / 2 + 0.2, -h / 2 + 0.2], [w / 2 - 0.2, -h / 2 + 0.2], [-w / 2 + 0.2, h / 2 - 0.2], [w / 2 - 0.2, h / 2 - 0.2]];
        for (const [lx, lz] of legOffsets) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 8), legMat);
          leg.position.set(lx, 0.36, lz);
          group.add(leg);
        }

        const chairs = Math.min(16, Math.max(0, Number(it.chairs ?? it.capacity ?? 6)));
        const nTop = Math.ceil(chairs / 2);
        const nBot = chairs - nTop;
        for (let i = 0; i < nTop; i += 1) {
          const x = -w / 2 + ((i + 0.5) / Math.max(1, nTop)) * w;
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.34), accentMat);
          seat.position.set(x, 0.22, -h / 2 - 0.34);
          addPick(seat);
        }
        for (let i = 0; i < nBot; i += 1) {
          const x = -w / 2 + ((i + 0.5) / Math.max(1, nBot)) * w;
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.34), accentMat);
          seat.position.set(x, 0.22, h / 2 + 0.34);
          addPick(seat);
        }
      } else if (it.type === "chair") {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.45, h), baseMat);
        seat.position.y = 0.225;
        addPick(seat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, 0.08), accentMat);
        back.position.set(0, 0.62, -h / 2 + 0.04);
        addPick(back);
      } else if (it.type === "sofa") {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.46, h), baseMat);
        seat.position.y = 0.23;
        addPick(seat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(w, 0.48, h * 0.26), accentMat);
        back.position.set(0, 0.55, -h * 0.37);
        addPick(back);
      } else if (it.type === "stage") {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.85, h), baseMat);
        deck.position.y = 0.425;
        addPick(deck);
        const fascia = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.14, h + 0.08), accentMat);
        fascia.position.y = 0.82;
        group.add(fascia);
      } else if (it.type === "mandap") {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.55, h), baseMat);
        deck.position.y = 0.275;
        addPick(deck);
        const pCoords = [[-w / 2 + 0.3, -h / 2 + 0.3], [w / 2 - 0.3, -h / 2 + 0.3], [-w / 2 + 0.3, h / 2 - 0.3], [w / 2 - 0.3, h / 2 - 0.3]];
        for (const [px, pz] of pCoords) {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 12), accentMat);
          col.position.set(px, 2.0, pz);
          addPick(col);
        }
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.25, 0.28, h + 0.25),
          new THREE.MeshStandardMaterial({ color: "#f2a93b", roughness: 0.45 })
        );
        canopy.position.y = 3.65;
        addPick(canopy);
      } else if (it.type === "pillar") {
        const col = new THREE.Mesh(new THREE.BoxGeometry(w, 3.4, h), baseMat);
        col.position.y = 1.7;
        addPick(col);
      } else if (it.type === "wall") {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 2.4, h), baseMat);
        wall.position.y = 1.2;
        addPick(wall);
      } else if (it.type === "partition") {
        const part = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, h), baseMat);
        part.position.y = 0.9;
        addPick(part);
      } else if (it.type === "reception_desk") {
        const desk = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, h), baseMat);
        desk.position.y = 0.525;
        addPick(desk);
        const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.08, h + 0.08), accentMat);
        top.position.y = 1.06;
        group.add(top);
      } else if (it.type === "custom_shape" && it.shape === "circle") {
        const cyl = new THREE.Mesh(
          new THREE.CylinderGeometry(Math.min(w, h) / 2, Math.min(w, h) / 2, 0.5, 32),
          baseMat
        );
        cyl.position.y = 0.25;
        addPick(cyl);
      } else if (it.type === "room") {
        const padMat = new THREE.MeshStandardMaterial({
          color: fillHex,
          roughness: 0.96,
          transparent: true,
          opacity: 0.45,
          emissive: isSel ? "#1e4d78" : "#000000",
          emissiveIntensity: isSel ? 0.16 : 0,
        });
        const pad = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, h), padMat);
        pad.position.y = 0.015;
        pad.receiveShadow = true;
        pad.userData.itemId = it.id;
        group.add(pad);
        pickables.push(pad);
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.04, h)),
          new THREE.LineBasicMaterial({ color: strokeHex })
        );
        edges.position.y = 0.025;
        group.add(edges);
      } else if (it.type === "stairs") {
        const isVert = it.stairDir === "v" || (!it.stairDir && h > w);
        const steps = 7;
        const maxH = 1.65;
        for (let s = 0; s < steps; s += 1) {
          const sh = ((s + 1) / steps) * maxH;
          const sw = isVert ? w - 0.12 : w / steps;
          const sd = isVert ? h / steps : h - 0.12;
          const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), baseMat);
          if (isVert) {
            stepMesh.position.set(0, sh / 2, h / 2 - (s + 0.5) * sd);
          } else {
            stepMesh.position.set(-w / 2 + (s + 0.5) * sw, sh / 2, 0);
          }
          addPick(stepMesh);
        }
        // Subtle side stringer handrails
        const railLen = isVert ? h : w;
        const railGeo = isVert ? new THREE.BoxGeometry(0.08, maxH * 0.55, railLen) : new THREE.BoxGeometry(railLen, maxH * 0.55, 0.08);
        for (const sign of [-1, 1]) {
          const rail = new THREE.Mesh(railGeo, accentMat);
          if (isVert) rail.position.set(sign * (w / 2 - 0.04), maxH * 0.28, 0);
          else rail.position.set(0, maxH * 0.28, sign * (h / 2 - 0.04));
          group.add(rail);
        }
      } else if (it.type === "dance_floor" || it.type === "dining_area" || it.type === "custom_shape") {
        const mat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, h), baseMat);
        mat.position.y = 0.04;
        addPick(mat);
      } else if (it.type === "entrance" || it.type === "exit" || it.type === "door" || it.type === "emergency_exit") {
        const door = new THREE.Mesh(new THREE.BoxGeometry(w, 1.9, Math.max(0.22, h * 0.45)), accentMat);
        door.position.y = 0.95;
        addPick(door);
      } else {
        const box = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, h), baseMat);
        box.position.y = 0.25;
        addPick(box);
      }

      scene.add(group);
    }

    // Raycaster for click selection in 3D
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onDown = (e) => { downPos = { x: e.clientX, y: e.clientY }; };
    const onUp = (e) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits.length > 0) {
        onSelectItem?.(hits[0].object.userData.itemId);
      } else {
        onSelectItem?.(null);
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver(() => {
      const nw = mount.clientWidth || 800;
      const nh = mount.clientHeight || 520;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      controls.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, hallW, hallH, selectedIds, overlaps]);

  const applyPreset = (p) => {
    setPreset(p);
    cameraApiRef.current?.(p);
  };

  return (
    <div className="lb3d-wrap">
      <div className="lb3d-presets" role="group" aria-label="3D camera presets">
        {[["iso", "3D Iso"], ["front", "Stage View"], ["top", "Top-Down"]].map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            className={`chip-btn${preset === id ? " active" : ""}`}
            onClick={() => applyPreset(id)}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div ref={mountRef} className="lb3d-mount" />
    </div>
  );
}
