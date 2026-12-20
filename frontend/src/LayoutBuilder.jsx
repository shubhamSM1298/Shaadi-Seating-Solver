import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api.js";
import LayoutBuilder3D from "./LayoutBuilder3D.jsx";

const STORAGE_KEY = "ess_builder_layouts_v1";
const TEMPLATES_KEY = "ess_builder_templates_v1";

const PALETTE_GROUPS = [
  {
    group: "Seating",
    items: [
      { type: "round_table", label: "Round table", short: "Round", w: 2.2, h: 2.2, capacity: 8, chairs: 8, color: "#fffdf8", stroke: "#c4412a", category: "table" },
      { type: "rect_table", label: "Rect table", short: "Rect", w: 3.4, h: 1.4, capacity: 8, chairs: 8, color: "#fffdf8", stroke: "#1e4d78", category: "table" },
      { type: "square_table", label: "Square table", short: "Square", w: 2.0, h: 2.0, capacity: 4, chairs: 4, color: "#fffdf8", stroke: "#1e6b52", category: "table" },
      { type: "chair", label: "Chair", short: "Chair", w: 0.65, h: 0.65, capacity: 1, chairs: 1, color: "#f2e6d3", stroke: "#5f4f41", category: "seat" },
      { type: "vip_seating", label: "VIP seating", short: "VIP", w: 3.2, h: 1.6, capacity: 6, chairs: 6, color: "#fdf1d6", stroke: "#b45309", category: "table" },
      { type: "sofa", label: "Sofa", short: "Sofa", w: 2.4, h: 1.0, capacity: 3, chairs: 3, color: "#f5e6ef", stroke: "#8f3769", category: "seat" },
    ],
  },
  {
    group: "Stage & Zones",
    items: [
      { type: "stage", label: "Stage", short: "Stage", w: 10.0, h: 3.2, color: "#e3ebf3", stroke: "#1e4d78", category: "focal" },
      { type: "mandap", label: "Mandap", short: "Mandap", w: 4.8, h: 4.4, color: "#fde8c9", stroke: "#b8442f", category: "focal" },
      { type: "dining_area", label: "Dining area", short: "Dining", w: 7.0, h: 2.4, color: "#e5f4ec", stroke: "#25704c", category: "zone" },
      { type: "reception_desk", label: "Reception desk", short: "Recep.", w: 3.6, h: 1.1, color: "#e6f0f7", stroke: "#3b6f99", category: "zone" },
      { type: "dance_floor", label: "Dance floor", short: "Dance", w: 6.0, h: 6.0, color: "#f8edf4", stroke: "#6d2d6e", category: "zone" },
      { type: "room", label: "Room / Area", short: "Room", w: 8.0, h: 6.0, color: "#f4f7fa", stroke: "#64748b", category: "zone" },
    ],
  },
  {
    group: "Doors & Structure",
    items: [
      { type: "entrance", label: "Entrance", short: "Entry", w: 3.0, h: 0.7, color: "#e5f4ec", stroke: "#25704c", category: "door", doorType: "Main Entrance", accessible: true },
      { type: "exit", label: "Exit", short: "Exit", w: 2.4, h: 0.7, color: "#e6f0f7", stroke: "#3b6f99", category: "door", doorType: "Standard Exit", accessible: true },
      { type: "door", label: "Door", short: "Door", w: 1.8, h: 0.55, color: "#f2e6d3", stroke: "#5f4f41", category: "door", doorType: "Single Door", accessible: true },
      { type: "emergency_exit", label: "Emergency exit", short: "Emerg.", w: 2.4, h: 0.7, color: "#fce9e9", stroke: "#a82828", category: "door", doorType: "Emergency Exit", accessible: true },
      { type: "stairs", label: "Stairs / Escalator", short: "Stairs", w: 3.2, h: 1.2, color: "#f1f5f9", stroke: "#475569", category: "access" },
      { type: "pillar", label: "Pillar", short: "Pillar", w: 0.9, h: 0.9, color: "#d5c7b5", stroke: "#5f4f41", category: "structure" },
      { type: "wall", label: "Wall", short: "Wall", w: 8.0, h: 0.4, color: "#8a7562", stroke: "#271d16", category: "structure" },
      { type: "partition", label: "Partition", short: "Part.", w: 5.0, h: 0.25, color: "#cfb99d", stroke: "#5f4f41", category: "structure" },
    ],
  },
  {
    group: "Annotations",
    items: [
      { type: "custom_shape", label: "Custom shape", short: "Shape", w: 3.0, h: 2.0, color: "#e2f2f3", stroke: "#18707a", category: "anno" },
      { type: "text_label", label: "Text label", short: "Text", w: 4.0, h: 1.0, color: "transparent", stroke: "#271d16", category: "anno" },
      { type: "measurement", label: "Measurement line", short: "Measure", w: 6.0, h: 0.6, color: "transparent", stroke: "#8a7562", category: "anno" },
    ],
  },
];

const FLAT_PALETTE = PALETTE_GROUPS.flatMap((g) => g.items);
const PALETTE_MAP = Object.fromEntries(FLAT_PALETTE.map((p) => [p.type, p]));

function buildFixedCourtyardItems() {
  const out = [
    { id: "STG1", type: "stage", label: "STAGE", x: 18, y: 2.0, w: 11.0, h: 2.9, rotation: 0, color: "#e3ebf3", stroke: "#1e4d78" },
    { id: "DF1", type: "dance_floor", label: "Dance Floor", x: 18, y: 12.2, w: 5.0, h: 15.2, rotation: 0, color: "#f8edf4", stroke: "#6d2d6e" },
    { id: "D1", type: "entrance", label: "Main Entrance", x: 18, y: 21.65, w: 3.2, h: 0.65, rotation: 0, doorType: "Main Entrance", accessible: true, color: "#e5f4ec", stroke: "#25704c" },
    { id: "D2", type: "exit", label: "Side Door", x: 35.65, y: 8, w: 2.2, h: 0.6, rotation: 90, doorType: "Standard Exit", accessible: true, color: "#e6f0f7", stroke: "#3b6f99" },
  ];
  let idx = 1;
  for (const [x0, sideColor, checkAcc] of [
    [2.5, "#c4412a", (c) => c >= 3],
    [22.3, "#18707a", (c) => c <= 1],
  ]) {
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const id = `T${String(idx).padStart(2, "0")}`;
        const acc = checkAcc(c);
        out.push({
          id,
          type: "round_table",
          label: id,
          x: round1(x0 + 2.8 * c),
          y: round1(4.6 + 3.4 * r),
          w: 1.9,
          h: 1.9,
          rotation: 0,
          capacity: 10,
          chairs: 10,
          accessible: acc,
          color: "#fffdf8",
          stroke: acc ? "#18707a" : sideColor,
        });
        idx += 1;
      }
    }
  }
  return out;
}

function buildFixedMandapItems() {
  const W = 52;
  const H = 32;
  const out = [
    { id: "MANDAP", type: "mandap", label: "MANDAP", x: W / 2, y: 3.6, w: 7.2, h: 4.4, rotation: 0, color: "#fde8c9", stroke: "#b8442f" },
    { id: "BUF1", type: "dining_area", label: "Buffet · Left", x: 11.5, y: 28.4, w: 12, h: 2.2, rotation: 0, color: "#e5f4ec", stroke: "#25704c" },
    { id: "BUF2", type: "dining_area", label: "Buffet · Right", x: 40.5, y: 28.4, w: 12, h: 2.2, rotation: 0, color: "#e5f4ec", stroke: "#25704c" },
    { id: "ENT1", type: "entrance", label: "Main Entrance", x: W / 2, y: 31.6, w: 4.2, h: 0.7, rotation: 0, doorType: "Main Entrance", accessible: true, color: "#e5f4ec", stroke: "#25704c" },
    { id: "EX1", type: "emergency_exit", label: "Emergency Exit", x: 0.4, y: 12, w: 2.6, h: 0.65, rotation: 90, doorType: "Emergency Exit", accessible: true, color: "#fce9e9", stroke: "#a82828" },
    { id: "EX2", type: "emergency_exit", label: "Emergency Exit", x: W - 0.4, y: 12, w: 2.6, h: 0.65, rotation: 90, doorType: "Emergency Exit", accessible: true, color: "#fce9e9", stroke: "#a82828" },
  ];
  const arcs = [6, 8, 8, 8, 10]; // 40 round tables
  const rowYs = [9.2, 13.0, 16.8, 20.6, 24.4];
  let idx = 1;
  arcs.forEach((cnt, rIdx) => {
    const half = cnt / 2;
    const baseY = rowYs[rIdx];
    for (let s = 0; s < 2; s += 1) {
      const sign = s === 0 ? -1 : 1;
      for (let k = 0; k < half; k += 1) {
        const distFromAisle = 4.4 + k * 4.1;
        const arcDrop = (k / Math.max(1, half)) * 1.1;
        const id = `T${String(idx).padStart(2, "0")}`;
        const acc = k === 0;
        out.push({
          id,
          type: "round_table",
          label: id,
          x: round1(W / 2 + sign * distFromAisle),
          y: round1(baseY + arcDrop),
          w: 2.2,
          h: 2.2,
          rotation: 0,
          capacity: 10,
          chairs: 10,
          accessible: acc,
          color: "#fffdf8",
          stroke: sign < 0 ? "#c4412a" : "#18707a",
        });
        idx += 1;
      }
    }
  });
  return out;
}

const FIXED_LAYOUTS = [
  {
    id: "fixed-mandap",
    name: "Mandap Hall (Fixed · 40 tables)",
    hallCode: "M",
    width: 52,
    height: 32,
    getItems: buildFixedMandapItems,
  },
  {
    id: "fixed-courtyard",
    name: "Courtyard Hall (Fixed · 50 tables)",
    hallCode: "B",
    width: 36,
    height: 22,
    getItems: buildFixedCourtyardItems,
  },
];

const STARTER_TEMPLATES = [
  {
    id: "tpl-wedding-classic",
    name: "Wedding Front Mandap (Starter)",
    width: 36,
    height: 24,
    items: [
      { id: "STG1", type: "mandap", label: "MANDAP", x: 18, y: 3.2, w: 6.4, h: 4.0, rotation: 0, color: "#fde8c9", stroke: "#b8442f" },
      { id: "T1", type: "round_table", label: "T1", x: 7.5, y: 10, w: 2.4, h: 2.4, rotation: 0, capacity: 8, chairs: 8, accessible: true, color: "#fffdf8", stroke: "#c4412a" },
      { id: "T2", type: "round_table", label: "T2", x: 12.5, y: 10, w: 2.4, h: 2.4, rotation: 0, capacity: 8, chairs: 8, accessible: false, color: "#fffdf8", stroke: "#c4412a" },
      { id: "T3", type: "round_table", label: "T3", x: 23.5, y: 10, w: 2.4, h: 2.4, rotation: 0, capacity: 8, chairs: 8, accessible: false, color: "#fffdf8", stroke: "#18707a" },
      { id: "T4", type: "round_table", label: "T4", x: 28.5, y: 10, w: 2.4, h: 2.4, rotation: 0, capacity: 8, chairs: 8, accessible: true, color: "#fffdf8", stroke: "#18707a" },
      { id: "DIN1", type: "dining_area", label: "Buffet Zone", x: 18, y: 20.5, w: 12, h: 2.2, rotation: 0, color: "#e5f4ec", stroke: "#25704c" },
      { id: "ENT1", type: "entrance", label: "Main Entrance", x: 18, y: 23.6, w: 3.8, h: 0.7, rotation: 0, doorType: "Main Entrance", accessible: true, color: "#e5f4ec", stroke: "#25704c" },
      { id: "EX1", type: "emergency_exit", label: "Emergency Exit", x: 35.6, y: 12, w: 2.4, h: 0.7, rotation: 90, doorType: "Emergency Exit", accessible: true, color: "#fce9e9", stroke: "#a82828" },
    ],
  },
  {
    id: "tpl-office-summit",
    name: "Office Executive Summit (Starter)",
    width: 34,
    height: 22,
    items: [
      { id: "STG1", type: "stage", label: "PODIUM / STAGE", x: 17, y: 2.4, w: 12, h: 2.8, rotation: 0, color: "#e3ebf3", stroke: "#1e4d78" },
      { id: "VIP1", type: "vip_seating", label: "Front VIP", x: 11, y: 7.5, w: 4.5, h: 1.7, rotation: 0, capacity: 6, chairs: 6, accessible: true, color: "#fdf1d6", stroke: "#b45309" },
      { id: "VIP2", type: "vip_seating", label: "Chairman Row", x: 17, y: 7.5, w: 4.5, h: 1.7, rotation: 0, capacity: 6, chairs: 6, accessible: true, color: "#fdf1d6", stroke: "#b45309" },
      { id: "VIP3", type: "vip_seating", label: "Exec VIP", x: 23, y: 7.5, w: 4.5, h: 1.7, rotation: 0, capacity: 6, chairs: 6, accessible: true, color: "#fdf1d6", stroke: "#b45309" },
      { id: "T1", type: "rect_table", label: "T1", x: 9, y: 13, w: 4.2, h: 1.5, rotation: 0, capacity: 8, chairs: 8, accessible: false, color: "#fffdf8", stroke: "#1e4d78" },
      { id: "T2", type: "rect_table", label: "T2", x: 17, y: 13, w: 4.2, h: 1.5, rotation: 0, capacity: 8, chairs: 8, accessible: false, color: "#fffdf8", stroke: "#1e4d78" },
      { id: "T3", type: "rect_table", label: "T3", x: 25, y: 13, w: 4.2, h: 1.5, rotation: 0, capacity: 8, chairs: 8, accessible: false, color: "#fffdf8", stroke: "#1e4d78" },
      { id: "REC1", type: "reception_desk", label: "Check-in", x: 8, y: 20, w: 4.0, h: 1.1, rotation: 0, color: "#e6f0f7", stroke: "#3b6f99" },
      { id: "ENT1", type: "entrance", label: "Entrance", x: 17, y: 21.6, w: 3.4, h: 0.7, rotation: 0, doorType: "Main Entrance", accessible: true, color: "#e5f4ec", stroke: "#25704c" },
    ],
  },
];

function weddingToBuilderItems(wedding, activeThemeLabel = "Wedding") {
  if (!wedding?.tables?.length) return STARTER_TEMPLATES[0].items;
  const isWedding = String(activeThemeLabel).toLowerCase() === "wedding";
  const W = wedding.hall?.width || 36;
  const H = wedding.hall?.height || 22;
  const out = [];
  if (isWedding && wedding.mandap) {
    out.push({
      id: "MANDAP",
      type: "mandap",
      label: "MANDAP",
      x: wedding.mandap.cx ?? W / 2,
      y: wedding.mandap.cy ?? 3.2,
      w: wedding.mandap.w ?? 4.8,
      h: wedding.mandap.h ?? 4.0,
      rotation: 0,
      color: "#fde8c9",
      stroke: "#b8442f",
    });
  } else if (wedding.stage) {
    out.push({
      id: "STAGE",
      type: "stage",
      label: "STAGE",
      x: (wedding.stage.x ?? 10) + (wedding.stage.w ?? 10) / 2,
      y: (wedding.stage.y ?? 0.6) + (wedding.stage.h ?? 2.8) / 2,
      w: wedding.stage.w ?? 10,
      h: wedding.stage.h ?? 2.8,
      rotation: 0,
      color: "#e3ebf3",
      stroke: "#1e4d78",
    });
  }
  for (const tb of wedding.tables) {
    out.push({
      id: tb.id,
      type: "round_table",
      label: tb.id,
      x: Number(tb.x) || W / 2,
      y: Number(tb.y) || H / 2,
      w: 2.1,
      h: 2.1,
      rotation: 0,
      capacity: Number(tb.capacity) || 8,
      chairs: Number(tb.capacity) || 8,
      accessible: Boolean(tb.accessible),
      color: "#fffdf8",
      stroke: tb.accessible ? "#18707a" : "#c4412a",
    });
  }
  for (const d of wedding.doors || []) {
    out.push({
      id: d.id || `D_${out.length}`,
      type: "door",
      label: d.id || "Door",
      x: Number(d.x) || W / 2,
      y: Number(d.y) || H,
      w: 2.2,
      h: 0.6,
      rotation: d.x <= 1 || d.x >= W - 1 ? 90 : 0,
      doorType: "Hall Door",
      accessible: true,
      color: "#f2e6d3",
      stroke: "#5f4f41",
    });
  }
  return out;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function round1(v) {
  return Math.round(v * 10) / 10;
}

function makeId(type, items) {
  const meta = PALETTE_MAP[type];
  const prefix =
    meta?.category === "table"
      ? "T"
      : meta?.category === "focal"
      ? type === "mandap"
        ? "M"
        : "S"
      : meta?.category === "door"
      ? "D"
      : "E";
  let n = 1;
  const taken = new Set(items.map((it) => it.id));
  while (taken.has(`${prefix}${n}`)) n += 1;
  return `${prefix}${n}`;
}

function detectOverlaps(items) {
  const checkable = items.filter((it) => {
    const cat = PALETTE_MAP[it.type]?.category;
    return cat === "table" || cat === "focal" || cat === "structure" || cat === "seat";
  });
  const overlapping = new Set();
  for (let i = 0; i < checkable.length; i += 1) {
    const a = checkable[i];
    const ax1 = a.x - a.w * 0.44;
    const ax2 = a.x + a.w * 0.44;
    const ay1 = a.y - a.h * 0.44;
    const ay2 = a.y + a.h * 0.44;
    for (let j = i + 1; j < checkable.length; j += 1) {
      const b = checkable[j];
      const bx1 = b.x - b.w * 0.44;
      const bx2 = b.x + b.w * 0.44;
      const by1 = b.y - b.h * 0.44;
      const by2 = b.y + b.h * 0.44;
      if (ax1 < bx2 && ax2 > bx1 && ay1 < by2 && ay2 > by1) {
        overlapping.add(a.id);
        overlapping.add(b.id);
      }
    }
  }
  return overlapping;
}

function orientationFromRot(rot = 0) {
  const r = ((rot % 360) + 360) % 360;
  if (r >= 45 && r < 135) return "East (90°)";
  if (r >= 135 && r < 225) return "South (180°)";
  if (r >= 225 && r < 315) return "West (270°)";
  return "North (0°)";
}

function BtnIcon({ name }) {
  const props = {
    width: 14,
    height: 14,
    viewBox: "0 0 20 20",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    style: { flexShrink: 0 },
  };
  if (name === "save") {
    return (
      <svg {...props}>
        <path d="M4 3h9l3 3v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M7 3v5h6V3" />
        <rect x="6" y="12" width="8" height="6" rx="0.8" />
      </svg>
    );
  }
  if (name === "update") {
    return (
      <svg {...props}>
        <path d="M16.5 9.5a6.5 6.5 0 1 1-1.9-4.6L17 7" />
        <path d="M17 3v4h-4" />
      </svg>
    );
  }
  if (name === "delete") {
    return (
      <svg {...props}>
        <path d="M3.5 6h13" />
        <path d="M7.5 6V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
        <path d="M5.5 6l1 11a1 1 0 0 0 1 .9h5a1 1 0 0 0 1-.9l1-11" />
        <line x1="8.5" y1="9.5" x2="8.5" y2="14" />
        <line x1="11.5" y1="9.5" x2="11.5" y2="14" />
      </svg>
    );
  }
  return null;
}

function parseSvgShapesToItems(svgText, hallW, hallH) {
  try {
    const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
    const root = doc.querySelector("svg");
    if (!root) return [];
    const vb = (root.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    const sw = (vb.length === 4 && vb[2] > 0) ? vb[2] : parseFloat(root.getAttribute("width")) || 1000;
    const sh = (vb.length === 4 && vb[3] > 0) ? vb[3] : parseFloat(root.getAttribute("height")) || 700;
    const ox = vb.length === 4 ? vb[0] : 0;
    const oy = vb.length === 4 ? vb[1] : 0;
    const sx = hallW / sw;
    const sy = hallH / sh;
    const out = [];
    let tIdx = 1;
    let dIdx = 1;
    let sIdx = 1;

    // Circles / Ellipses -> round tables
    for (const el of doc.querySelectorAll("circle, ellipse")) {
      const cx = (parseFloat(el.getAttribute("cx")) - ox) * sx;
      const cy = (parseFloat(el.getAttribute("cy")) - oy) * sy;
      const rx = parseFloat(el.getAttribute("r") || el.getAttribute("rx")) * sx;
      const ry = parseFloat(el.getAttribute("r") || el.getAttribute("ry")) * sy;
      const diam = Math.max(rx, ry) * 2;
      if (diam >= 0.8 && diam <= 5.5 && cx > 0 && cx < hallW && cy > 0 && cy < hallH) {
        const id = `T${String(tIdx).padStart(2, "0")}`;
        out.push({
          id,
          type: "round_table",
          label: id,
          x: round1(cx),
          y: round1(cy),
          w: round1(clamp(diam, 1.4, 3.6)),
          h: round1(clamp(diam, 1.4, 3.6)),
          rotation: 0,
          capacity: 8,
          chairs: 8,
          accessible: false,
          color: "#fffdf8",
          stroke: "#c4412a",
        });
        tIdx += 1;
      }
    }

    // Large rects -> Stage; wide thin edge rects -> Doors
    for (const el of doc.querySelectorAll("rect")) {
      const w = parseFloat(el.getAttribute("width")) * sx;
      const h = parseFloat(el.getAttribute("height")) * sy;
      const x = (parseFloat(el.getAttribute("x") || 0) - ox) * sx + w / 2;
      const y = (parseFloat(el.getAttribute("y") || 0) - oy) * sy + h / 2;
      // Skip outer background frame
      if (w >= hallW * 0.85 && h >= hallH * 0.85) continue;
      if (w >= 4.0 && h >= 1.8 && h <= 8.0 && w <= hallW * 0.6) {
        out.push({
          id: `STG${sIdx}`,
          type: "stage",
          label: "STAGE",
          x: round1(x),
          y: round1(y),
          w: round1(w),
          h: round1(h),
          rotation: 0,
          color: "#e3ebf3",
          stroke: "#1e4d78",
        });
        sIdx += 1;
      } else if ((h <= 0.9 && w >= 1.2 && w <= 6.0) || (w <= 0.9 && h >= 1.2 && h <= 6.0)) {
        const isVert = w < h;
        const onBottom = y > hallH * 0.82;
        out.push({
          id: `D${dIdx}`,
          type: onBottom ? "entrance" : "door",
          label: onBottom ? "Entrance" : `Door ${dIdx}`,
          x: round1(x),
          y: round1(y),
          w: round1(isVert ? h : w),
          h: round1(Math.max(0.5, isVert ? w : h)),
          rotation: isVert ? 90 : 0,
          doorType: onBottom ? "Main Entrance" : "Hall Door",
          accessible: true,
          color: onBottom ? "#e5f4ec" : "#f2e6d3",
          stroke: onBottom ? "#25704c" : "#5f4f41",
        });
        dIdx += 1;
      }
    }
    return out.slice(0, 120);
  } catch {
    return [];
  }
}

function generateAutoLayoutItems({
  bounds,
  style = "rows",
  tableCount = 16,
  seatsPerTable = 8,
  includeStage = true,
  includeDoors = true,
  isWedding = true,
}) {
  const bx = bounds.x;
  const by = bounds.y;
  const bw = Math.max(12, bounds.w);
  const bh = Math.max(10, bounds.h);
  const cx = bx + bw / 2;
  const out = [];

  if (includeStage) {
    const sw = clamp(bw * 0.28, 4.5, 11.0);
    const sh = clamp(bh * 0.14, 2.2, 4.0);
    out.push({
      id: isWedding && style === "mandap" ? "MANDAP" : "STG1",
      type: isWedding && style === "mandap" ? "mandap" : "stage",
      label: isWedding && style === "mandap" ? "MANDAP" : "STAGE",
      x: round1(cx),
      y: round1(by + sh / 2 + 0.8),
      w: round1(sw),
      h: round1(sh),
      rotation: 0,
      color: isWedding && style === "mandap" ? "#fde8c9" : "#e3ebf3",
      stroke: isWedding && style === "mandap" ? "#b8442f" : "#1e4d78",
    });
  }

  if (includeDoors) {
    out.push(
      {
        id: "ENT1",
        type: "entrance",
        label: "Main Entrance",
        x: round1(cx),
        y: round1(by + bh - 0.4),
        w: round1(clamp(bw * 0.12, 2.4, 4.2)),
        h: 0.65,
        rotation: 0,
        doorType: "Main Entrance",
        accessible: true,
        color: "#e5f4ec",
        stroke: "#25704c",
      },
      {
        id: "EX1",
        type: "emergency_exit",
        label: "Emergency Exit",
        x: round1(bx + 0.45),
        y: round1(by + bh * 0.45),
        w: 2.2,
        h: 0.6,
        rotation: 90,
        doorType: "Emergency Exit",
        accessible: true,
        color: "#fce9e9",
        stroke: "#a82828",
      },
      {
        id: "EX2",
        type: "emergency_exit",
        label: "Emergency Exit",
        x: round1(bx + bw - 0.45),
        y: round1(by + bh * 0.45),
        w: 2.2,
        h: 0.6,
        rotation: 90,
        doorType: "Emergency Exit",
        accessible: true,
        color: "#fce9e9",
        stroke: "#a82828",
      }
    );
  }

  const topY = by + (includeStage ? clamp(bh * 0.14, 2.2, 4.0) + 2.9 : 2.2);
  const botY = by + bh - (includeDoors ? 2.6 : 1.8);
  const usableH = Math.max(4, botY - topY);
  const leftX = bx + 2.4;
  const rightX = bx + bw - 2.4;
  const aisleGap = clamp(bw * 0.09, 2.4, 4.2);

  const n = clamp(Math.round(tableCount), 1, 64);
  const cols = Math.max(2, Math.ceil(Math.sqrt(n * (bw / Math.max(6, usableH)))));
  const rows = Math.max(1, Math.ceil(n / cols));
  const rowStep = rows > 1 ? usableH / (rows - 1) : 0;

  let idx = 1;
  for (let r = 0; r < rows && idx <= n; r += 1) {
    const inThisRow = Math.min(cols, n - (idx - 1));
    const half = Math.ceil(inThisRow / 2);
    const baseY = rows === 1 ? topY + usableH / 2 : topY + r * rowStep;

    for (let i = 0; i < inThisRow && idx <= n; i += 1) {
      const isLeft = i < half;
      const sideCount = isLeft ? half : inThisRow - half;
      const sideIdx = isLeft ? i : i - half;
      const sideSpan = Math.max(1, (rightX - leftX - aisleGap) / 2);
      const x = isLeft
        ? leftX + (sideCount === 1 ? sideSpan * 0.5 : (sideIdx / (sideCount - 1)) * (sideSpan - 0.8))
        : cx + aisleGap / 2 + 0.4 + (sideCount === 1 ? sideSpan * 0.5 : (sideIdx / (sideCount - 1)) * (sideSpan - 0.8));
      const arcOffset =
        style === "mandap" ? ((isLeft ? sideCount - 1 - sideIdx : sideIdx) / Math.max(1, sideCount)) * 0.9 : 0;
      const isRect = style === "office";
      const id = `T${String(idx).padStart(2, "0")}`;
      const accessible = isLeft ? sideIdx === sideCount - 1 : sideIdx === 0;
      out.push({
        id,
        type: isRect ? "rect_table" : "round_table",
        label: id,
        x: round1(clamp(x, leftX, rightX)),
        y: round1(clamp(baseY + arcOffset, topY, botY)),
        w: isRect ? 3.0 : 2.1,
        h: isRect ? 1.3 : 2.1,
        rotation: 0,
        capacity: seatsPerTable,
        chairs: seatsPerTable,
        accessible,
        color: "#fffdf8",
        stroke: accessible ? "#18707a" : isRect ? "#1e4d78" : "#c4412a",
      });
      idx += 1;
    }
  }
  return out;
}

function loadSavedTemplates() {
  try {
    const raw = localStorage.getItem(TEMPLATES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadSavedLayouts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function suggestUniqueName(baseName, existingNamesSet) {
  const clean = String(baseName || "Custom Floor Plan")
    .replace(/\s+[—-]\s+Copy\s+\d+$/i, "")
    .trim();
  let n = 1;
  let candidate = `${clean} — Copy ${n}`;
  while (existingNamesSet.has(candidate.toLowerCase())) {
    n += 1;
    candidate = `${clean} — Copy ${n}`;
  }
  return candidate;
}

export default function LayoutBuilder({
  initialWedding = null,
  initialPreset = null,
  activeThemeLabel = "Wedding",
  onBackHome = null,
  onApplied = null,
}) {
  const initialFixed = initialPreset ? FIXED_LAYOUTS.find((f) => f.id === initialPreset) : null;
  const [layoutName, setLayoutName] = useState(
    initialFixed
      ? initialFixed.name
      : initialWedding
      ? `${activeThemeLabel} Custom Hall`
      : "My Custom Floor Plan"
  );
  const [hallW, setHallW] = useState(initialFixed?.width || initialWedding?.hall?.width || 36);
  const [hallH, setHallH] = useState(initialFixed?.height || initialWedding?.hall?.height || 24);
  const [items, setItems] = useState(() =>
    initialFixed
      ? initialFixed.getItems()
      : initialWedding
      ? weddingToBuilderItems(initialWedding, activeThemeLabel)
      : STARTER_TEMPLATES[0].items
  );
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panTool, setPanTool] = useState(false);
  const [interactionMode, setInteractionMode] = useState("drag"); // "drag" | "click"
  const [builderDim, setBuilderDim] = useState("2d"); // "2d" | "3d"
  const [ghostDrag, setGhostDrag] = useState(null); // { type, label, color, stroke, x, y }
  const [armedType, setArmedType] = useState(null); // Click-to-place item type in Click mode
  const [snap, setSnap] = useState(0.5);
  const [showGrid, setShowGrid] = useState(true);
  const [bgImg, setBgImg] = useState(null); // { url, name, kind, x, y, w, h, opacity, locked }
  const [templates, setTemplates] = useState(loadSavedTemplates);
  const [savedLayouts, setSavedLayouts] = useState(loadSavedLayouts);
  const [sourceLayoutName, setSourceLayoutName] = useState(
    initialFixed ? initialFixed.name : initialWedding ? `${activeThemeLabel} Hall` : STARTER_TEMPLATES[0].name
  );
  const [saveDialog, setSaveDialog] = useState(null); // { mode: "layout" | "template", name: string, error: string }
  const [manageOpen, setManageOpen] = useState(false);
  const [confirmDelId, setConfirmDelId] = useState(null); // id waiting for delete confirm
  const [autoStyle, setAutoStyle] = useState(String(activeThemeLabel).toLowerCase() === "office" ? "office" : "mandap");
  const [autoTables, setAutoTables] = useState(16);
  const [autoSeats, setAutoSeats] = useState(8);
  const [autoIncludeStage, setAutoIncludeStage] = useState(true);
  const [autoIncludeDoors, setAutoIncludeDoors] = useState(true);
  const [statusMsg, setStatusMsg] = useState(null);
  const [saving, setSaving] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiValidation, setAiValidation] = useState(null);
  const [aiEngine, setAiEngine] = useState(null);
  const [aiProposalBackup, setAiProposalBackup] = useState(null);
  const [showPalette, setShowPalette] = useState(true);
  const [showProps, setShowProps] = useState(true);
  const [cursorCoords, setCursorCoords] = useState(null);

  const svgRef = useRef(null);
  const fileRef = useRef(null);
  const dragRef = useRef(null);
  const clipboardRef = useRef([]);
  const pasteCountRef = useRef(0);
  const scalePx = 22; // base pixels per metre inside viewBox

  const snapVal = useCallback((v) => (snap > 0 ? Math.round(v / snap) * snap : round1(v)), [snap]);

  const commit = useCallback((nextItems) => {
    setItems((prev) => {
      setHistory((h) => [...h.slice(-39), prev]);
      setFuture([]);
      return typeof nextItems === "function" ? nextItems(prev) : nextItems;
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setItems((cur) => {
        setFuture((f) => [cur, ...f.slice(0, 39)]);
        return last;
      });
      return h.slice(0, -1);
    });
  }, []);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const nxt = f[0];
      setItems((cur) => {
        setHistory((h) => [...h.slice(-39), cur]);
        return nxt;
      });
      return f.slice(1);
    });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
      } else if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedIds.length > 0) {
          e.preventDefault();
          const del = new Set(selectedIds);
          commit((prev) => prev.filter((it) => !del.has(it.id)));
          setSelectedIds([]);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") {
        if (selectedIds.length > 0) {
          const picked = items.filter((it) => selectedIds.includes(it.id));
          if (picked.length > 0) {
            e.preventDefault();
            clipboardRef.current = picked.map((it) => ({ ...it }));
            pasteCountRef.current = 0;
            setStatusMsg(`Copied ${picked.length} element${picked.length === 1 ? "" : "s"} — press Ctrl+V to paste.`);
          }
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "v") {
        if (clipboardRef.current.length > 0) {
          e.preventDefault();
          pasteCountRef.current += 1;
          const offset = 1.5 * pasteCountRef.current;
          const next = [...items];
          const newIds = [];
          for (const src of clipboardRef.current) {
            const id = makeId(src.type, next);
            const copy = {
              ...src,
              id,
              label: PALETTE_MAP[src.type]?.category === "table" ? id : src.label,
              x: clamp(round1(src.x + offset), 0.5, hallW - 0.5),
              y: clamp(round1(src.y + offset), 0.5, hallH - 0.5),
            };
            next.push(copy);
            newIds.push(id);
          }
          commit(next);
          setSelectedIds(newIds);
          setStatusMsg(`Pasted ${newIds.length} element${newIds.length === 1 ? "" : "s"}.`);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        if (selectedIds.length > 0) {
          e.preventDefault();
          duplicateSelected();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIds, items, hallW, hallH, undo, redo, commit]);

  const overlaps = useMemo(() => detectOverlaps(items), [items]);
  const selectedItems = useMemo(() => items.filter((it) => selectedIds.includes(it.id)), [items, selectedIds]);
  const primaryItem = selectedItems.length === 1 ? selectedItems[0] : null;
  const tableCount = useMemo(
    () => items.filter((it) => PALETTE_MAP[it.type]?.category === "table").length,
    [items]
  );
  const totalSeats = useMemo(
    () =>
      items.reduce((s, it) => {
        const cat = PALETTE_MAP[it.type]?.category;
        return s + (cat === "table" || cat === "seat" ? Number(it.capacity || it.chairs || 1) : 0);
      }, 0),
    [items]
  );

  const clientToMetres = useCallback((clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: hallW / 2, y: hallH / 2 };
    const rect = svg.getBoundingClientRect();
    const vbW = hallW * scalePx;
    const vbH = hallH * scalePx;
    const px = ((clientX - rect.left) / rect.width) * vbW;
    const py = ((clientY - rect.top) / rect.height) * vbH;
    return { x: px / scalePx, y: py / scalePx };
  }, [hallW, hallH]);

  const addElement = (type, atX = null, atY = null) => {
    const meta = PALETTE_MAP[type];
    if (!meta) return;
    const id = makeId(type, items);
    const x = snapVal(atX != null ? atX : hallW / 2 + ((items.length % 5) - 2) * 0.8);
    const y = snapVal(atY != null ? atY : hallH / 2 + ((items.length % 3) - 1) * 0.8);
    const obj = {
      id,
      type,
      label:
        meta.category === "table"
          ? id
          : type === "measurement"
          ? `${meta.w.toFixed(1)} m`
          : meta.label,
      x: clamp(x, 0.5, hallW - 0.5),
      y: clamp(y, 0.5, hallH - 0.5),
      w: meta.w,
      h: meta.h,
      rotation: 0,
      capacity: meta.capacity || 0,
      chairs: meta.chairs || 0,
      accessible: Boolean(meta.accessible),
      doorType: meta.doorType || "Standard Door",
      color: meta.color,
      stroke: meta.stroke,
    };
    commit((prev) => [...prev, obj]);
    setSelectedIds([id]);
  };

  const handleDropOnCanvas = (e) => {
    e.preventDefault();
    const type = e.dataTransfer.getData("application/x-ess-element");
    if (!type) return;
    const pt = clientToMetres(e.clientX, e.clientY);
    addElement(type, pt.x, pt.y);
  };

  const startDragItem = (e, it) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.stopPropagation();
    const isShift = e.shiftKey;
    let nextSel = selectedIds;
    if (isShift) {
      nextSel = selectedIds.includes(it.id)
        ? selectedIds.filter((x) => x !== it.id)
        : [...selectedIds, it.id];
      setSelectedIds(nextSel);
    } else if (!selectedIds.includes(it.id)) {
      nextSel = [it.id];
      setSelectedIds(nextSel);
    }
    // In Click mode, clicking selects without dragging objects
    if (interactionMode === "click" || panTool) return;
    const pt = clientToMetres(e.clientX, e.clientY);
    const movingIds = new Set(nextSel);
    const starts = {};
    for (const x of items) {
      if (movingIds.has(x.id)) starts[x.id] = { x: x.x, y: x.y };
    }
    dragRef.current = { mode: "move", startPt: pt, starts, snapshot: items, moved: false };
    attachWindowDrag();
  };

  const startResizeItem = (e, it) => {
    e.stopPropagation();
    const pt = clientToMetres(e.clientX, e.clientY);
    dragRef.current = { mode: "resize", id: it.id, startPt: pt, startW: it.w, startH: it.h, snapshot: items, moved: false };
    attachWindowDrag();
  };

  const startBgDrag = (e) => {
    if (!bgImg || bgImg.locked || interactionMode === "click" || panTool) return;
    e.stopPropagation();
    const pt = clientToMetres(e.clientX, e.clientY);
    dragRef.current = { mode: "bg", startPt: pt, startX: bgImg.x, startY: bgImg.y };
    attachWindowDrag();
  };

  const startPan = (e) => {
    if (interactionMode === "click" && armedType) {
      const pt = clientToMetres(e.clientX, e.clientY);
      addElement(armedType, pt.x, pt.y);
      setArmedType(null);
      return;
    }
    if (e.button === 1 || panTool || (interactionMode === "drag" && e.button === 0)) {
      dragRef.current = { mode: "pan", startClient: { x: e.clientX, y: e.clientY }, startPan: { ...pan }, moved: false };
      attachWindowDrag();
      return;
    }
    setSelectedIds([]);
  };

  const handlePalettePointerDown = (e, item) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const startX = e.clientX;
    const startY = e.clientY;
    let dragging = false;

    const onMove = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
        dragging = true;
        setBuilderDim("2d");
      }
      if (dragging) {
        setGhostDrag({
          type: item.type,
          label: item.label,
          color: item.color === "transparent" ? "#fffdf8" : item.color,
          stroke: item.stroke,
          x: ev.clientX,
          y: ev.clientY,
        });
      }
    };

    const onUp = (ev) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      setGhostDrag(null);
      if (dragging) {
        const svg = svgRef.current;
        if (svg) {
          const rect = svg.getBoundingClientRect();
          if (ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
            const pt = clientToMetres(ev.clientX, ev.clientY);
            addElement(item.type, pt.x, pt.y);
          }
        }
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handlePointerMove = useCallback((e) => {
    const d = dragRef.current;
    if (!d) return;
    if (d.mode === "pan") {
      const dx = e.clientX - d.startClient.x;
      const dy = e.clientY - d.startClient.y;
      if (Math.hypot(dx, dy) > 4) d.moved = true;
      setPan({ x: d.startPan.x + dx, y: d.startPan.y + dy });
      return;
    }
    const pt = clientToMetres(e.clientX, e.clientY);
    if (d.mode === "bg") {
      setBgImg((prev) =>
        prev
          ? {
              ...prev,
              x: round1(d.startX + (pt.x - d.startPt.x)),
              y: round1(d.startY + (pt.y - d.startPt.y)),
            }
          : prev
      );
      return;
    }
    if (d.mode === "move") {
      const dx = pt.x - d.startPt.x;
      const dy = pt.y - d.startPt.y;
      if (Math.hypot(dx, dy) > 0.08) d.moved = true;
      setItems((prev) =>
        prev.map((it) => {
          const st = d.starts[it.id];
          if (!st) return it;
          return {
            ...it,
            x: clamp(snapVal(st.x + dx), 0.3, hallW - 0.3),
            y: clamp(snapVal(st.y + dy), 0.3, hallH - 0.3),
          };
        })
      );
    } else if (d.mode === "resize") {
      const dx = pt.x - d.startPt.x;
      const dy = pt.y - d.startPt.y;
      if (Math.hypot(dx, dy) > 0.05) d.moved = true;
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== d.id) return it;
          const nw = clamp(snapVal(d.startW + dx * 2), 0.4, hallW);
          const nh = clamp(snapVal(d.startH + dy * 2), 0.25, hallH);
          const patch = { w: nw, h: nh };
          if (it.type === "round_table") {
            const sq = clamp(snapVal(d.startW + Math.max(dx, dy) * 2), 1.2, 6.0);
            patch.w = sq;
            patch.h = sq;
          } else if (it.type === "measurement") {
            patch.label = `${nw.toFixed(1)} m`;
          }
          return { ...it, ...patch };
        })
      );
    }
  }, [clientToMetres, hallH, hallW, snapVal]);

  const moveHandlerRef = useRef(null);
  moveHandlerRef.current = handlePointerMove;

  const endPointer = useCallback(() => {
    const d = dragRef.current;
    if (d && d.mode === "pan" && !d.moved) {
      setSelectedIds([]);
    } else if (d && d.moved && d.snapshot) {
      setHistory((h) => [...h.slice(-39), d.snapshot]);
      setFuture([]);
    }
    dragRef.current = null;
  }, []);

  const attachWindowDrag = useCallback(() => {
    const onMove = (ev) => moveHandlerRef.current?.(ev);
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      endPointer();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }, [endPointer]);

  const patchItem = (id, patch) => {
    commit((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const duplicateSelected = () => {
    if (selectedItems.length === 0) return;
    const next = [...items];
    const newIds = [];
    for (const it of selectedItems) {
      const id = makeId(it.type, next);
      const copy = {
        ...it,
        id,
        label: PALETTE_MAP[it.type]?.category === "table" ? id : it.label,
        x: clamp(round1(it.x + 1.5), 0.5, hallW - 0.5),
        y: clamp(round1(it.y + 1.5), 0.5, hallH - 0.5),
      };
      next.push(copy);
      newIds.push(id);
    }
    commit(next);
    setSelectedIds(newIds);
  };

  const deleteSelected = () => {
    if (selectedIds.length === 0) return;
    const del = new Set(selectedIds);
    commit((prev) => prev.filter((it) => !del.has(it.id)));
    setSelectedIds([]);
  };

  const alignSelected = (mode) => {
    if (selectedItems.length < 2) return;
    const xs = selectedItems.map((i) => i.x);
    const ys = selectedItems.map((i) => i.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), midX = (minX + maxX) / 2;
    const minY = Math.min(...ys), maxY = Math.max(...ys), midY = (minY + maxY) / 2;
    const sel = new Set(selectedIds);

    if (mode === "distH" && selectedItems.length >= 3) {
      const sorted = [...selectedItems].sort((a, b) => a.x - b.x);
      const step = (sorted[sorted.length - 1].x - sorted[0].x) / (sorted.length - 1);
      const map = Object.fromEntries(sorted.map((it, idx) => [it.id, round1(sorted[0].x + idx * step)]));
      commit((prev) => prev.map((it) => (map[it.id] != null ? { ...it, x: map[it.id] } : it)));
      return;
    }
    if (mode === "distV" && selectedItems.length >= 3) {
      const sorted = [...selectedItems].sort((a, b) => a.y - b.y);
      const step = (sorted[sorted.length - 1].y - sorted[0].y) / (sorted.length - 1);
      const map = Object.fromEntries(sorted.map((it, idx) => [it.id, round1(sorted[0].y + idx * step)]));
      commit((prev) => prev.map((it) => (map[it.id] != null ? { ...it, y: map[it.id] } : it)));
      return;
    }

    commit((prev) =>
      prev.map((it) => {
        if (!sel.has(it.id)) return it;
        if (mode === "left") return { ...it, x: minX };
        if (mode === "center") return { ...it, x: round1(midX) };
        if (mode === "right") return { ...it, x: maxX };
        if (mode === "top") return { ...it, y: minY };
        if (mode === "middle") return { ...it, y: round1(midY) };
        if (mode === "bottom") return { ...it, y: maxY };
        return it;
      })
    );
  };

  const handleAutoArrangeOnPlan = () => {
    const bounds = bgImg
      ? { x: Number(bgImg.x) || 0, y: Number(bgImg.y) || 0, w: Number(bgImg.w) || hallW, h: Number(bgImg.h) || hallH }
      : { x: 0, y: 0, w: hallW, h: hallH };
    const generated = generateAutoLayoutItems({
      bounds,
      style: autoStyle,
      tableCount: autoTables,
      seatsPerTable: autoSeats,
      includeStage: autoIncludeStage,
      includeDoors: autoIncludeDoors,
      isWedding: String(activeThemeLabel).toLowerCase() === "wedding",
    });
    commit(generated);
    setSelectedIds([]);
    setBuilderDim("2d");
    setStatusMsg(
      `Auto-arranged ${autoTables} tables (${autoTables * autoSeats} seats)${autoIncludeStage ? " + focal stage" : ""}${autoIncludeDoors ? " + entrance & emergency exits" : ""} ${bgImg ? "over your imported plan" : "inside hall bounds"}. Press Ctrl+Z to undo.`
    );
  };

  const [analyzingImg, setAnalyzingImg] = useState(false);

  const handleAiGenerate = async (overridePrompt) => {
    const text = (typeof overridePrompt === "string" ? overridePrompt : aiPrompt).trim();
    if (!text) {
      setStatusMsg("Describe your desired layout first (e.g., \"25 round tables, 10 chairs each, front stage, 2 emergency exits\").");
      return;
    }
    setAiBusy(true);
    setStatusMsg("Generating & geometrically validating AI layout proposal…");
    try {
      const res = await api.aiGenerateLayout({ prompt: text });
      if (!aiProposalBackup) {
        setAiProposalBackup({ items: items.map((x) => ({ ...x })), hallW, hallH });
      }
      setHallW(res.hall_width);
      setHallH(res.hall_height);
      setItems(res.items || []);
      setSelectedIds([]);
      setAiValidation(res.validation || null);
      setAiEngine(res.ai_engine || null);
      setStatusMsg(res.summary || "AI proposal ready — review and confirm or discard.");
    } catch (err) {
      setStatusMsg(`AI generation failed: ${err.message}`);
    } finally {
      setAiBusy(false);
    }
  };

  const handleConfirmAiProposal = () => {
    if (aiProposalBackup) {
      setHistory((h) => [...h.slice(-39), aiProposalBackup.items]);
      setFuture([]);
    }
    setAiProposalBackup(null);
    setStatusMsg("AI layout proposal confirmed! You can now adjust manually, save, or apply to your event.");
  };

  const handleDiscardAiProposal = () => {
    if (aiProposalBackup) {
      setItems(aiProposalBackup.items);
      setHallW(aiProposalBackup.hallW);
      setHallH(aiProposalBackup.hallH);
    }
    setAiProposalBackup(null);
    setAiValidation(null);
    setStatusMsg("Discarded AI proposal and restored your previous layout.");
  };

  const handleValidateCurrentLayout = async (itemsOverride = items) => {
    setAiBusy(true);
    try {
      const report = await api.validateLayout({
        items: itemsOverride,
        hall_width: hallW,
        hall_height: hallH,
      });
      setAiValidation(report);
      setStatusMsg(`Layout Quality Check: ${report.score}/100 (${report.grade}) — ${report.overlaps.length} overlap(s), ${report.blocked_exits.length} blocked exit(s).`);
    } catch (err) {
      setStatusMsg(`Validation failed: ${err.message}`);
    } finally {
      setAiBusy(false);
    }
  };

  const handleApplySuggestedMoves = async () => {
    const moves = aiValidation?.suggested_moves || [];
    if (moves.length === 0) return;
    const moveMap = Object.fromEntries(moves.map((m) => [m.id, m]));
    const nextItems = items.map((it) =>
      moveMap[it.id] ? { ...it, x: moveMap[it.id].to_x, y: moveMap[it.id].to_y } : it
    );
    commit(nextItems);
    await handleValidateCurrentLayout(nextItems);
    setStatusMsg(`Applied ${moves.length} suggested table move(s) (Ctrl+Z to undo).`);
  };

  const runImageAnalysis = async (dataUrl, fileName, w = hallW, h = hallH, seats = autoSeats) => {
    setAnalyzingImg(true);
    setStatusMsg(`Scanning "${fileName}" for round tables, stage, and entrances…`);
    try {
      const res = await api.analyzeLayoutImage({
        image_b64: dataUrl,
        hall_width_m: Number(w) || 50,
        hall_height_m: Number(h) || 32,
        default_seats: Number(seats) || 12,
      });
      if (res?.items?.length) {
        commit(res.items);
        setSelectedIds([]);
        const parts = [`${res.detected_tables} table(s)`];
        if (res.detected_stages) parts.push(`${res.detected_stages} stage`);
        if (res.detected_dance_floors) parts.push(`${res.detected_dance_floors} dance floor`);
        if (res.detected_doors) parts.push(`${res.detected_doors} door(s)`);
        if (res.detected_stairs) parts.push(`${res.detected_stairs} stair/escalator(s)`);
        if (res.detected_walls) parts.push(`${res.detected_walls} wall(s)`);
        if (res.detected_rooms) parts.push(`${res.detected_rooms} room(s)`);
        setStatusMsg(
          `Built floor plan from "${fileName}": ${parts.join(", ")}. Drag or edit any element (Ctrl+Z to undo).`
        );
      } else {
        setStatusMsg(`Imported "${fileName}" — no clear table circles detected. Use Auto-Arrange in the right panel to place seating.`);
      }
    } catch (err) {
      setStatusMsg(`Imported "${fileName}" as reference background (auto-detect failed: ${err.message}).`);
    } finally {
      setAnalyzingImg(false);
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    const kind = ext === "pdf" ? "pdf" : "image";
    const url = URL.createObjectURL(file);
    setBgImg({
      url,
      name: file.name,
      kind,
      x: 0,
      y: 0,
      w: hallW,
      h: hallH,
      opacity: 0.42,
      locked: false,
      dataUrl: null,
    });
    // Deselect objects so the Reference Floor Plan + Auto-Arrange controls open immediately!
    setSelectedIds([]);
    setBuilderDim("2d");

    if (ext === "svg") {
      file.text().then((svgText) => {
        const extracted = parseSvgShapesToItems(svgText, hallW, hallH);
        if (extracted.length > 0) {
          commit(extracted);
          setStatusMsg(`Imported "${file.name}" and extracted ${extracted.length} shape(s) (tables/stage/doors). Use Auto-Arrange in the right panel to refine.`);
        } else {
          setStatusMsg(`Imported "${file.name}" as reference background. Click "Auto-Arrange on Plan" in the right panel to place seating over it.`);
        }
      }).catch(() => {
        setStatusMsg(`Imported "${file.name}" as reference background. Click "Auto-Arrange on Plan" in the right panel.`);
      });
    } else if (["png", "jpg", "jpeg", "webp"].includes(ext)) {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        const imgProbe = new Image();
        imgProbe.onload = () => {
          // Match hall width/height proportion cleanly to the imported drawing
          const aspect = imgProbe.height / Math.max(1, imgProbe.width);
          const nextW = 50;
          const nextH = clamp(Math.round(nextW * aspect), 18, 60);
          setHallW(nextW);
          setHallH(nextH);
          setBgImg((prev) => (prev ? { ...prev, w: nextW, h: nextH, dataUrl } : prev));
          runImageAnalysis(dataUrl, file.name, nextW, nextH, 12);
        };
        imgProbe.onerror = () => {
          setBgImg((prev) => (prev ? { ...prev, dataUrl } : prev));
          runImageAnalysis(dataUrl, file.name, hallW, hallH, 12);
        };
        imgProbe.src = dataUrl;
      };
      reader.readAsDataURL(file);
    } else {
      setStatusMsg(`Imported "${file.name}" as a PDF reference background. Click "Auto-Arrange on Plan" in the right panel to place seating over it.`);
    }
    e.target.value = "";
  };

  const persistLocal = (list, key = STORAGE_KEY) => {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      // storage quota optional
    }
  };

  const allExistingNames = useMemo(() => {
    const names = new Set();
    for (const f of FIXED_LAYOUTS) names.add(f.name.trim().toLowerCase());
    for (const t of STARTER_TEMPLATES) names.add(t.name.trim().toLowerCase());
    for (const t of templates) names.add(String(t.name || "").trim().toLowerCase());
    for (const l of savedLayouts) names.add(String(l.name || "").trim().toLowerCase());
    return names;
  }, [templates, savedLayouts]);

  const executeSaveLayout = async (finalName) => {
    setSaving(true);
    try {
      const record = {
        id: `custom-${Date.now()}`,
        name: finalName,
        basedOn: sourceLayoutName || null,
        width: hallW,
        height: hallH,
        items: items.map((x) => ({ ...x })),
        savedAt: new Date().toISOString(),
      };
      const next = [record, ...savedLayouts].slice(0, 30);
      setSavedLayouts(next);
      persistLocal(next, STORAGE_KEY);
      setLayoutName(finalName);
      setSourceLayoutName(finalName);

      let backendId = null;
      const tablesOnly = items.filter((it) => PALETTE_MAP[it.type]?.category === "table");
      if (api.awsS3SaveLayout) {
        api.awsS3SaveLayout(record.name, record).catch(() => null);
      }
      if (tablesOnly.length > 0 && api.saveLayout) {
        const res = await api
          .saveLayout({
            name: record.name,
            hall: "M",
            tables: tablesOnly.length,
            seats_per_table: Number(tablesOnly[0]?.capacity || 8),
            width: Math.round(hallW),
            height: Math.round(hallH),
            arrangement: "rows",
            theme: activeThemeLabel.toLowerCase(),
          })
          .catch(() => null);
        backendId = res?.layout?.id || res?.id || null;
      }
      if (backendId) {
        const updated = next.map((x) => (x.id === record.id ? { ...x, backendId } : x));
        setSavedLayouts(updated);
        persistLocal(updated, STORAGE_KEY);
      }
      setSaveDialog(null);
      setStatusMsg(`Saved as new layout "${record.name}" — original layout kept unchanged.`);
    } finally {
      setSaving(false);
    }
  };

  const executeSaveTemplate = (finalName) => {
    const tpl = {
      id: `tpl-${Date.now()}`,
      name: finalName,
      basedOn: sourceLayoutName || null,
      width: hallW,
      height: hallH,
      items: items.map((x) => ({ ...x })),
    };
    const next = [tpl, ...templates];
    setTemplates(next);
    persistLocal(next, TEMPLATES_KEY);
    setLayoutName(finalName);
    setSourceLayoutName(finalName);
    setSaveDialog(null);
    setStatusMsg(`Saved as new template "${tpl.name}" — original kept unchanged.`);
  };

  const handleSaveLayout = () => {
    const trimmed = layoutName.trim() || "Custom Floor Plan";
    // If name already exists (fixed, starter, or previously saved), ALWAYS ask for a new unique name so nothing is overwritten!
    if (allExistingNames.has(trimmed.toLowerCase())) {
      setSaveDialog({
        mode: "layout",
        name: suggestUniqueName(trimmed, allExistingNames),
        error: "",
      });
      return;
    }
    executeSaveLayout(trimmed);
  };

  const handleSaveTemplate = () => {
    const trimmed = layoutName.trim() || "My Template";
    const suggested = allExistingNames.has(trimmed.toLowerCase())
      ? suggestUniqueName(trimmed, allExistingNames)
      : trimmed;
    setSaveDialog({ mode: "template", name: suggested, error: "" });
  };

  const confirmSaveDialog = (e) => {
    e.preventDefault();
    if (!saveDialog) return;
    const finalName = saveDialog.name.trim();
    if (!finalName) {
      setSaveDialog((d) => ({ ...d, error: "Please enter a name for the new layout." }));
      return;
    }
    if (allExistingNames.has(finalName.toLowerCase())) {
      setSaveDialog((d) => ({
        ...d,
        error: `"${finalName}" already exists. Choose a different name so the original is never overwritten.`,
      }));
      return;
    }
    if (saveDialog.mode === "template") executeSaveTemplate(finalName);
    else executeSaveLayout(finalName);
  };

  const activeSavedLayout = useMemo(
    () => savedLayouts.find((l) => l.name === sourceLayoutName) || null,
    [savedLayouts, sourceLayoutName]
  );

  const activeSavedTemplate = useMemo(
    () => templates.find((t) => t.name === sourceLayoutName) || null,
    [templates, sourceLayoutName]
  );

  const handleUpdateSavedLayout = (record) => {
    const trimmed = layoutName.trim() || record.name;
    // Never allow renaming onto a fixed layout or a different existing layout
    const nameTakenByOther =
      FIXED_LAYOUTS.some((f) => f.name.toLowerCase() === trimmed.toLowerCase()) ||
      STARTER_TEMPLATES.some((t) => t.name.toLowerCase() === trimmed.toLowerCase()) ||
      savedLayouts.some((l) => l.id !== record.id && l.name.toLowerCase() === trimmed.toLowerCase()) ||
      templates.some((t) => t.name.toLowerCase() === trimmed.toLowerCase());
    if (nameTakenByOther) {
      setStatusMsg(`"${trimmed}" is already taken or protected. Choose a unique name or click Save As New.`);
      return;
    }
    const updatedRecord = {
      ...record,
      name: trimmed,
      width: hallW,
      height: hallH,
      items: items.map((x) => ({ ...x })),
      updatedAt: new Date().toISOString(),
    };
    const next = savedLayouts.map((l) => (l.id === record.id ? updatedRecord : l));
    setSavedLayouts(next);
    persistLocal(next, STORAGE_KEY);
    setLayoutName(trimmed);
    setSourceLayoutName(trimmed);
    setStatusMsg(`Updated saved layout "${trimmed}".`);
  };

  const handleUpdateSavedTemplate = (tpl) => {
    const trimmed = layoutName.trim() || tpl.name;
    const nameTakenByOther =
      FIXED_LAYOUTS.some((f) => f.name.toLowerCase() === trimmed.toLowerCase()) ||
      STARTER_TEMPLATES.some((t) => t.name.toLowerCase() === trimmed.toLowerCase()) ||
      templates.some((t) => t.id !== tpl.id && t.name.toLowerCase() === trimmed.toLowerCase()) ||
      savedLayouts.some((l) => l.name.toLowerCase() === trimmed.toLowerCase());
    if (nameTakenByOther) {
      setStatusMsg(`"${trimmed}" is already taken or protected. Choose a unique name or click Save As Template.`);
      return;
    }
    const updatedTpl = {
      ...tpl,
      name: trimmed,
      width: hallW,
      height: hallH,
      items: items.map((x) => ({ ...x })),
      updatedAt: new Date().toISOString(),
    };
    const next = templates.map((t) => (t.id === tpl.id ? updatedTpl : t));
    setTemplates(next);
    persistLocal(next, TEMPLATES_KEY);
    setLayoutName(trimmed);
    setSourceLayoutName(trimmed);
    setStatusMsg(`Updated saved template "${trimmed}".`);
  };

  const handleDeleteSavedLayout = (record) => {
    const next = savedLayouts.filter((l) => l.id !== record.id);
    setSavedLayouts(next);
    persistLocal(next, STORAGE_KEY);
    if (record.backendId && api.deleteLayout) {
      api.deleteLayout(record.backendId).catch(() => null);
    }
    if (sourceLayoutName === record.name) {
      setSourceLayoutName("");
      setLayoutName("My Custom Floor Plan");
    }
    setConfirmDelId(null);
    setStatusMsg(`Deleted saved layout "${record.name}".`);
  };

  const handleDeleteSavedTemplate = (tpl) => {
    const next = templates.filter((t) => t.id !== tpl.id);
    setTemplates(next);
    persistLocal(next, TEMPLATES_KEY);
    if (sourceLayoutName === tpl.name) {
      setSourceLayoutName("");
      setLayoutName("My Custom Floor Plan");
    }
    setConfirmDelId(null);
    setStatusMsg(`Deleted saved template "${tpl.name}".`);
  };

  const handleLoadTemplate = (tplId) => {
    if (!tplId) return;
    if (tplId === "__active__" && initialWedding) {
      const name = `${activeThemeLabel} Hall`;
      setLayoutName(name);
      setSourceLayoutName(name);
      setHallW(initialWedding.hall?.width || 36);
      setHallH(initialWedding.hall?.height || 22);
      commit(weddingToBuilderItems(initialWedding, activeThemeLabel));
      setSelectedIds([]);
      setStatusMsg(`Loaded "${name}". Saving edits will create a new named copy.`);
      return;
    }
    const fixed = FIXED_LAYOUTS.find((x) => x.id === tplId);
    if (fixed) {
      setLayoutName(fixed.name);
      setSourceLayoutName(fixed.name);
      setHallW(fixed.width);
      setHallH(fixed.height);
      commit(fixed.getItems());
      setSelectedIds([]);
      setPan({ x: 0, y: 0 });
      setZoom(1);
      setStatusMsg(`Loaded fixed layout "${fixed.name}". Edits never overwrite it — save under a new name.`);
      return;
    }
    const all = [...savedLayouts, ...STARTER_TEMPLATES, ...templates];
    const found = all.find((x) => x.id === tplId);
    if (!found) return;
    setLayoutName(found.name);
    setSourceLayoutName(found.name);
    setHallW(found.width);
    setHallH(found.height);
    commit(found.items.map((x) => ({ ...x })));
    setSelectedIds([]);
    setStatusMsg(`Loaded "${found.name}". Saving edits will create a new named layout (original untouched).`);
  };

  const handleApplyToTheme = async () => {
    const tablesOnly = items.filter((it) => PALETTE_MAP[it.type]?.category === "table");
    if (tablesOnly.length === 0) {
      setStatusMsg("Add at least one table before applying to an event theme.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        width: Math.max(20, Math.min(120, Math.round(hallW))),
        height: Math.max(14, Math.min(90, Math.round(hallH))),
        tables: tablesOnly.map((tb, idx) => ({
          id: /^T\d+$/.test(tb.id) ? tb.id : `T${String(idx + 1).padStart(2, "0")}`,
          x: round1(clamp(tb.x, 1.2, hallW - 1.2)),
          y: round1(clamp(tb.y, 1.2, hallH - 1.2)),
          capacity: Math.max(2, Math.min(16, Number(tb.capacity) || 8)),
          accessible: Boolean(tb.accessible),
        })),
      };
      await api.saveLayoutGeometry(payload);
      setStatusMsg(`Applied ${tablesOnly.length} tables to ${activeThemeLabel} workspace!`);
      onApplied?.(payload);
    } catch (e) {
      setStatusMsg(`Could not apply to theme: ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleExportPNG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const serialized = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(hallW * scalePx * 2);
      canvas.height = Math.round(hallH * scalePx * 2);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fffdf8";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${(layoutName || "floor-plan").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      setStatusMsg("Exported PNG image.");
    };
    img.src = url;
  };

  const handleExportPDF = () => {
    setStatusMsg("Opening print dialog — choose 'Save as PDF' to export.");
    setTimeout(() => window.print(), 120);
  };

  const renderCanvasObject = (it) => {
    const isSel = selectedIds.includes(it.id);
    const isBad = overlaps.has(it.id);
    const w = it.w * scalePx;
    const h = it.h * scalePx;
    const cx = it.x * scalePx;
    const cy = it.y * scalePx;
    const strokeCol = isBad ? "#a82828" : isSel ? "#1e4d78" : it.stroke || "#5f4f41";
    const sw = isSel ? 2.6 : isBad ? 2.4 : 1.5;

    const chairCount = Number(it.chairs || it.capacity || 0);
    const renderChairs = () => {
      if (it.type === "round_table") {
        const r = Math.min(w, h) / 2;
        const n = Math.min(16, Math.max(0, chairCount));
        return Array.from({ length: n }).map((_, idx) => {
          const ang = (idx / n) * Math.PI * 2 - Math.PI / 2;
          return (
            <circle
              key={idx}
              cx={Math.cos(ang) * (r + 6)}
              cy={Math.sin(ang) * (r + 6)}
              r={4}
              fill="#f7efe2"
              stroke={it.stroke || "#5f4f41"}
              strokeWidth="1"
            />
          );
        });
      }
      if (it.type === "rect_table" || it.type === "vip_seating" || it.type === "square_table") {
        const n = Math.min(16, Math.max(0, chairCount));
        const top = Math.ceil(n / 2);
        const bot = n - top;
        const els = [];
        for (let i = 0; i < top; i += 1) {
          const x = -w / 2 + ((i + 0.5) / Math.max(1, top)) * w;
          els.push(<circle key={`t${i}`} cx={x} cy={-h / 2 - 6} r={3.6} fill="#f7efe2" stroke={it.stroke} strokeWidth="1" />);
        }
        for (let i = 0; i < bot; i += 1) {
          const x = -w / 2 + ((i + 0.5) / Math.max(1, bot)) * w;
          els.push(<circle key={`b${i}`} cx={x} cy={h / 2 + 6} r={3.6} fill="#f7efe2" stroke={it.stroke} strokeWidth="1" />);
        }
        return els;
      }
      return null;
    };

    return (
      <g
        key={it.id}
        className={`lb-canvas-obj${isSel ? " is-sel" : ""}`}
        transform={`translate(${cx}, ${cy}) rotate(${it.rotation || 0})`}
        onPointerDown={(e) => startDragItem(e, it)}
        style={{ cursor: panTool ? "grab" : interactionMode === "drag" ? "move" : "pointer" }}
      >
        {renderChairs()}
        {it.type === "round_table" || (it.type === "custom_shape" && it.shape === "circle") ? (
          <ellipse cx="0" cy="0" rx={w / 2} ry={h / 2} fill={it.color} stroke={strokeCol} strokeWidth={sw} strokeDasharray={isBad ? "4 3" : undefined} />
        ) : it.type === "pillar" ? (
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="3" fill={it.color} stroke={strokeCol} strokeWidth={sw} />
        ) : it.type === "measurement" ? (
          <>
            <line x1={-w / 2} y1="0" x2={w / 2} y2="0" stroke={strokeCol} strokeWidth="1.8" strokeDasharray="5 3" />
            <line x1={-w / 2} y1="-6" x2={-w / 2} y2="6" stroke={strokeCol} strokeWidth="1.8" />
            <line x1={w / 2} y1="-6" x2={w / 2} y2="6" stroke={strokeCol} strokeWidth="1.8" />
          </>
        ) : it.type === "text_label" ? (
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="4" fill={isSel ? "rgba(30,77,120,0.08)" : "transparent"} stroke={isSel ? "#1e4d78" : "transparent"} strokeDasharray="4 3" />
        ) : it.type === "mandap" ? (
          <>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="6" fill={it.color} stroke={strokeCol} strokeWidth={sw} />
            <rect x={-w * 0.32} y={-h * 0.32} width={w * 0.64} height={h * 0.64} rx="4" fill="none" stroke={it.stroke} strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="0" cy="0" r={Math.min(w, h) * 0.14} fill="#c4412a" opacity="0.25" />
          </>
        ) : it.type === "room" ? (
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx="4"
            fill={it.color}
            fillOpacity="0.48"
            stroke={strokeCol}
            strokeWidth={isSel ? 2.4 : 1.4}
            strokeDasharray="6 4"
          />
        ) : it.type === "stairs" ? (
          <>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="2" fill={it.color} stroke={strokeCol} strokeWidth={sw} />
            {(it.stairDir === "v" || (!it.stairDir && h > w)) ? (
              <>
                {Array.from({ length: Math.max(4, Math.min(12, Math.floor(h / 7))) }).map((_, si, arr) => {
                  const ty = -h / 2 + ((si + 1) / (arr.length + 1)) * h;
                  return <line key={si} x1={-w / 2 + 2} y1={ty} x2={w / 2 - 2} y2={ty} stroke={strokeCol} strokeWidth="1.1" opacity="0.72" />;
                })}
                <line x1="0" y1={h * 0.32} x2="0" y2={-h * 0.32} stroke={strokeCol} strokeWidth="1.2" opacity="0.85" />
                <polyline points={`-4,${-h * 0.2} 0,${-h * 0.34} 4,${-h * 0.2}`} fill="none" stroke={strokeCol} strokeWidth="1.2" opacity="0.85" />
              </>
            ) : (
              <>
                {Array.from({ length: Math.max(5, Math.min(14, Math.floor(w / 7))) }).map((_, si, arr) => {
                  const tx = -w / 2 + ((si + 1) / (arr.length + 1)) * w;
                  return <line key={si} x1={tx} y1={-h / 2 + 2} x2={tx} y2={h / 2 - 2} stroke={strokeCol} strokeWidth="1.1" opacity="0.72" />;
                })}
                <line x1={-w * 0.34} y1="0" x2={w * 0.34} y2="0" stroke={strokeCol} strokeWidth="1.2" opacity="0.85" />
                <polyline points={`${w * 0.2},-4 ${w * 0.35},0 ${w * 0.2},4`} fill="none" stroke={strokeCol} strokeWidth="1.2" opacity="0.85" />
              </>
            )}
          </>
        ) : (
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx={it.type === "sofa" || it.type === "reception_desk" ? 6 : 3}
            fill={it.color}
            stroke={strokeCol}
            strokeWidth={sw}
            strokeDasharray={it.type === "partition" || it.type === "dining_area" || isBad ? "5 3" : undefined}
          />
        )}

        {/* Label */}
        {it.type !== "pillar" && it.type !== "wall" && it.type !== "partition" && !(it.type === "chair" && items.length > 40) && (
          <text
            x={it.type === "room" ? -w / 2 + 8 : 0}
            y={it.type === "measurement" ? -8 : it.type === "room" ? -h / 2 + 12 : 1}
            textAnchor={it.type === "room" ? "start" : "middle"}
            dominantBaseline="middle"
            fontSize={it.type === "text_label" ? 13 : it.type === "stairs" ? 9 : it.type === "room" ? 10 : 10.5}
            fontWeight="700"
            fill={it.type === "room" ? strokeCol : "#271d16"}
            style={{ pointerEvents: "none", userSelect: "none" }}
          >
            {it.label}
            {PALETTE_MAP[it.type]?.category === "table" && it.capacity ? ` (${it.capacity})` : ""}
          </text>
        )}

        {/* Resize handle for single selected item */}
        {isSel && (
          <>
            <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} fill="none" stroke="#1e4d78" strokeWidth="1.2" strokeDasharray="4 3" pointerEvents="none" />
            <rect
              x={w / 2 - 5}
              y={h / 2 - 5}
              width="10"
              height="10"
              rx="2"
              fill="#1e4d78"
              stroke="#fff"
              strokeWidth="1.5"
              style={{ cursor: "nwse-resize" }}
              onPointerDown={(e) => startResizeItem(e, it)}
            />
          </>
        )}
      </g>
    );
  };

  const primaryCat = primaryItem ? PALETTE_MAP[primaryItem.type]?.category : null;
  const vbW = hallW * scalePx;
  const vbH = hallH * scalePx;

  return (
    <div className="lb-shell">
      <header className="lb-topbar">
        <div className="lb-topbar-left">
          {onBackHome && (
            <button type="button" className="btn ghost lb-sm" onClick={onBackHome}>
              ← Home
            </button>
          )}
          <input
            type="text"
            className="lb-name-input"
            value={layoutName}
            onChange={(e) => setLayoutName(e.target.value)}
            aria-label="Layout name"
          />
          {sourceLayoutName && allExistingNames.has(layoutName.trim().toLowerCase()) && (
            <span className="lb-lock-chip" title={`"${sourceLayoutName}" is preserved. Saving creates a new copy under a different name.`}>
              Protected · Saves as new
            </span>
          )}
          <span className="lb-meta-chip">{hallW} m × {hallH} m</span>
          <span className="lb-meta-chip">{tableCount} tables · {totalSeats} seats</span>
          {overlaps.size > 0 && (
            <span className="lb-warn-chip">⚠ {overlaps.size} overlapping</span>
          )}
        </div>

        <div className="lb-topbar-actions">
          <select
            className="dash-sort"
            defaultValue=""
            onChange={(e) => {
              handleLoadTemplate(e.target.value);
              e.target.value = "";
            }}
            aria-label="Load custom layout or template"
          >
            <option value="">Custom Layouts &amp; Templates…</option>
            <optgroup label="Fixed Hall Layouts">
              {FIXED_LAYOUTS.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </optgroup>
            {savedLayouts.length > 0 && (
              <optgroup label="Saved Layouts (Copies)">
                {savedLayouts.map((l) => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </optgroup>
            )}
            <optgroup label="Current &amp; Starters">
              {initialWedding && <option value="__active__">Active {activeThemeLabel} Hall</option>}
              {STARTER_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </optgroup>
            {templates.length > 0 && (
              <optgroup label="Saved Templates">
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </optgroup>
            )}
          </select>
          <button type="button" className="btn ghost lb-sm" onClick={() => { setConfirmDelId(null); setManageOpen(true); }}>
            Manage Saved ({savedLayouts.length + templates.length})
          </button>
          {(activeSavedLayout || activeSavedTemplate) && (
            <>
              <button
                type="button"
                className="btn ghost lb-sm lb-icon-btn"
                onClick={() =>
                  activeSavedLayout
                    ? handleUpdateSavedLayout(activeSavedLayout)
                    : handleUpdateSavedTemplate(activeSavedTemplate)
                }
                title="Save current canvas changes into this saved copy (never alters fixed originals)"
              >
                <BtnIcon name="update" />
                <span>Update</span>
              </button>
              <button
                type="button"
                className="btn ghost lb-sm lb-icon-btn leb-del"
                onClick={() => {
                  setConfirmDelId(activeSavedLayout ? activeSavedLayout.id : activeSavedTemplate.id);
                  setManageOpen(true);
                }}
                title="Delete currently loaded saved layout/template"
              >
                <BtnIcon name="delete" />
                <span>Delete</span>
              </button>
            </>
          )}
          <button type="button" className="btn ghost lb-sm lb-icon-btn" onClick={handleSaveTemplate}>
            <BtnIcon name="save" />
            <span>Save Template</span>
          </button>
          <button type="button" className="btn ghost lb-sm lb-icon-btn" onClick={handleSaveLayout} disabled={saving}>
            <BtnIcon name="save" />
            <span>Save As New</span>
          </button>
          <button type="button" className="btn primary lb-sm" onClick={handleApplyToTheme} disabled={saving}>
            Use in {activeThemeLabel}
          </button>
          <button type="button" className="btn ghost lb-sm" onClick={handleExportPNG}>PNG</button>
          <button type="button" className="btn ghost lb-sm" onClick={handleExportPDF}>PDF</button>
        </div>
      </header>

      {/* Full-width AI Natural Language Layout Bar */}
      <div className="lb-ai-bar" role="region" aria-label="AI layout generator">
        <input
          type="text"
          className="lb-ai-input"
          value={aiPrompt}
          onChange={(e) => setAiPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && aiPrompt.trim() && !aiBusy) {
              e.preventDefault();
              handleAiGenerate();
            }
          }}
          placeholder='Describe a layout with AI (e.g. "25 round tables, 10 chairs per table, stage at front, 2 clear emergency exits" or "0 tables, 250 chairs, 1 stage")…'
        />
        <button
          type="button"
          className="btn primary lb-sm"
          disabled={aiBusy || !aiPrompt.trim()}
          onClick={() => handleAiGenerate()}
        >
          {aiBusy ? "Generating…" : "AI Generate Layout"}
        </button>
        <button
          type="button"
          className="btn ghost lb-sm"
          disabled={aiBusy}
          onClick={() => handleValidateCurrentLayout()}
        >
          Check Layout Quality
        </button>
      </div>

      {aiValidation && (
        <div className="lb-ai-report" role="region" aria-label="Layout quality report">
          <div className="lb-ai-report-metrics">
            <strong>Quality: {aiValidation.score}/100 ({aiValidation.grade})</strong>
            <span className={aiValidation.valid ? "lb-ai-ok" : "lb-ai-bad"}>
              {aiValidation.valid ? "✓ Valid" : "Needs fixes"}
            </span>
            <span>Seats: <strong>{aiValidation.capacity.total_seats}</strong></span>
            <span>Overlaps: <strong>{aiValidation.overlaps.length}</strong></span>
            <span>Blocked exits: <strong>{aiValidation.blocked_exits.length}</strong></span>
            {aiValidation.aisle_spacing?.min_clear_m != null && (
              <span>
                Aisles: <strong>{aiValidation.aisle_spacing.min_clear_m} m min</strong> (rec {aiValidation.aisle_spacing.recommended_m} m)
              </span>
            )}
            {aiValidation.sightline_score != null && (
              <span>Sightlines: <strong>{aiValidation.sightline_score}/100</strong></span>
            )}
            {aiEngine && (
              <span className="mini-tag" title={aiEngine.model_id || ""}>
                {aiEngine.engine === "amazon-bedrock" ? `AWS Bedrock (${aiEngine.model_id})` : "Bedrock-Ready NLP"}
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
            {aiValidation.suggested_moves?.length > 0 && (
              <button
                type="button"
                className="btn primary lb-sm"
                disabled={aiBusy}
                onClick={handleApplySuggestedMoves}
              >
                Apply {aiValidation.suggested_moves.length} Suggested Move(s)
              </button>
            )}
            <button type="button" className="chip-btn" onClick={() => setAiValidation(null)}>Dismiss</button>
          </div>
        </div>
      )}

      <div className="lb-subbar">
        <div className="lb-subbar-group">
          <button
            type="button"
            className={`chip-btn${showPalette ? " active" : ""}`}
            onClick={() => setShowPalette((v) => !v)}
            title="Toggle left elements panel"
          >
            ◧ Elements
          </button>
          <span className="lb-subbar-sep" aria-hidden="true" />
          <button type="button" className="chip-btn" disabled={history.length === 0} onClick={undo}>↶ Undo</button>
          <button type="button" className="chip-btn" disabled={future.length === 0} onClick={redo}>↷ Redo</button>
          <button type="button" className="chip-btn" disabled={selectedIds.length === 0} onClick={duplicateSelected}>Duplicate</button>
          <button type="button" className="chip-btn leb-del" disabled={selectedIds.length === 0} onClick={deleteSelected}>Delete</button>
          <button
            type="button"
            className="chip-btn"
            onClick={() => {
              if (items.length === 0) return;
              commit([]);
              setSelectedIds([]);
            }}
          >
            Clear Canvas
          </button>
        </div>

        <div className="lb-subbar-group">
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("left")}>Align L</button>
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("center")}>Center</button>
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("right")}>R</button>
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("top")}>T</button>
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("middle")}>Mid</button>
          <button type="button" className={`chip-btn${selectedIds.length >= 2 ? "" : " muted"}`} disabled={selectedIds.length < 2} onClick={() => alignSelected("bottom")}>B</button>
          <button type="button" className="chip-btn" disabled={selectedIds.length < 3} onClick={() => alignSelected("distH")}>Dist H</button>
          <button type="button" className="chip-btn" disabled={selectedIds.length < 3} onClick={() => alignSelected("distV")}>Dist V</button>
        </div>

        <div className="lb-subbar-group">
          <button type="button" className={`chip-btn${panTool ? " active" : ""}`} onClick={() => setPanTool((v) => !v)}>
            {panTool ? "Pan ON" : "Pan"}
          </button>
          <button type="button" className="chip-btn" onClick={() => setZoom((z) => clamp(round1(z - 0.15), 0.4, 2.6))}>−</button>
          <span className="lb-zoom-lbl">{Math.round(zoom * 100)}%</span>
          <button type="button" className="chip-btn" onClick={() => setZoom((z) => clamp(round1(z + 0.15), 0.4, 2.6))}>+</button>
          <button type="button" className="chip-btn" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>Fit</button>
          <button type="button" className="chip-btn" onClick={() => fileRef.current?.click()}>Import Floor Plan</button>
          <span className="lb-subbar-sep" aria-hidden="true" />
          <button
            type="button"
            className={`chip-btn${showProps ? " active" : ""}`}
            onClick={() => setShowProps((v) => !v)}
            title="Toggle right inspector panel"
          >
            Inspector ◨
          </button>
          <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.svg,.pdf" hidden onChange={handleImportFile} />
        </div>
      </div>

      {aiProposalBackup && (
        <div
          className="lb-status-toast"
          role="region"
          aria-label="AI proposal confirmation"
          style={{ background: "#fef3c7", borderColor: "#d97706", color: "#78350f" }}
        >
          <span>
            <strong>AI Proposal Preview</strong> — Review the arrangement on the canvas, then confirm or restore your previous layout.
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            <button type="button" className="btn primary lb-sm" onClick={handleConfirmAiProposal}>
              Confirm Proposal
            </button>
            <button type="button" className="btn ghost lb-sm" onClick={handleDiscardAiProposal}>
              Discard &amp; Restore
            </button>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="lb-status-toast">
          <span>{statusMsg}</span>
          <button type="button" className="chip-btn" onClick={() => setStatusMsg(null)}>Dismiss</button>
        </div>
      )}

      <div className={`lb-workspace${!showPalette ? " lb-no-left" : ""}${!showProps ? " lb-no-right" : ""}`}>
        {/* Left Element Palette */}
        {showPalette && (
        <aside className="lb-palette" aria-label="Design elements">
          <p className="lb-panel-hint">
            {interactionMode === "drag"
              ? "Drag any element onto the canvas (or click to add)"
              : armedType
              ? `Click on the canvas to place ${PALETTE_MAP[armedType]?.label}`
              : "Click an element to add or arm placement"}
          </p>
          {PALETTE_GROUPS.map((g) => (
            <div key={g.group} className="lb-pal-group">
              <h4>{g.group}</h4>
              <div className="lb-pal-grid">
                {g.items.map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    className={`lb-pal-item${armedType === item.type ? " armed" : ""}`}
                    onPointerDown={(e) => handlePalettePointerDown(e, item)}
                    onClick={() => {
                      if (interactionMode === "click") {
                        setBuilderDim("2d");
                        setArmedType((cur) => (cur === item.type ? null : item.type));
                      } else {
                        setBuilderDim("2d");
                        addElement(item.type);
                      }
                    }}
                    title={interactionMode === "drag" ? `Drag or click to add ${item.label}` : `Click canvas to place ${item.label}`}
                  >
                    <span className="lb-pal-swatch" style={{ background: item.color === "transparent" ? "#fff" : item.color, borderColor: item.stroke }} />
                    <span>{item.short}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>
        )}

        {/* Interactive Canvas Region (2D SVG or 3D Three.js + Bottom-Center Floating Dock) */}
        <main className="lb-canvas-region">
          {builderDim === "3d" ? (
            <LayoutBuilder3D
              items={items}
              hallW={hallW}
              hallH={hallH}
              selectedIds={selectedIds}
              overlaps={overlaps}
              onSelectItem={(id) => setSelectedIds(id ? [id] : [])}
            />
          ) : (
            <div
              className="lb-canvas-wrap"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDropOnCanvas}
              onPointerMove={(e) => {
                if (svgRef.current) {
                  const pt = clientToMetres(e.clientX, e.clientY);
                  if (pt.x >= 0 && pt.x <= hallW && pt.y >= 0 && pt.y <= hallH) {
                    setCursorCoords({ x: round1(pt.x), y: round1(pt.y) });
                  }
                }
              }}
              onPointerLeave={() => setCursorCoords(null)}
              onWheel={(e) => {
                if (e.ctrlKey || e.metaKey) {
                  e.preventDefault();
                  setZoom((z) => clamp(round1(z + (e.deltaY < 0 ? 0.1 : -0.1)), 0.4, 2.6));
                }
              }}
            >
              <div
                className="lb-canvas-stage"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: "center center",
                }}
              >
                <svg
                  ref={svgRef}
                  className="lb-svg"
                  viewBox={`0 0 ${vbW} ${vbH}`}
                  width={vbW}
                  height={vbH}
                  onPointerDown={startPan}
                  style={{
                    cursor: armedType
                      ? "crosshair"
                      : panTool || interactionMode === "drag"
                      ? "grab"
                      : "default",
                    touchAction: "none",
                  }}
                >
              <defs>
                <pattern id="lbGridMinor" width={scalePx} height={scalePx} patternUnits="userSpaceOnUse">
                  <path d={`M ${scalePx} 0 L 0 0 0 ${scalePx}`} fill="none" stroke="#e4d6c2" strokeWidth="0.6" />
                </pattern>
                <pattern id="lbGridMajor" width={scalePx * 5} height={scalePx * 5} patternUnits="userSpaceOnUse">
                  <rect width={scalePx * 5} height={scalePx * 5} fill="url(#lbGridMinor)" />
                  <path d={`M ${scalePx * 5} 0 L 0 0 0 ${scalePx * 5}`} fill="none" stroke="#cdbba2" strokeWidth="1" />
                </pattern>
              </defs>

              <rect width={vbW} height={vbH} fill="#fffdf8" stroke="#8a7562" strokeWidth="2.5" />
              {showGrid && <rect width={vbW} height={vbH} fill="url(#lbGridMajor)" pointerEvents="none" />}

              {/* Imported Reference Background */}
              {bgImg && bgImg.kind === "image" && (
                <image
                  href={bgImg.url}
                  x={bgImg.x * scalePx}
                  y={bgImg.y * scalePx}
                  width={bgImg.w * scalePx}
                  height={bgImg.h * scalePx}
                  opacity={bgImg.opacity}
                  preserveAspectRatio="none"
                  style={{ cursor: bgImg.locked ? "default" : "move" }}
                  onPointerDown={startBgDrag}
                />
              )}
              {bgImg && bgImg.kind === "pdf" && (
                <foreignObject
                  x={bgImg.x * scalePx}
                  y={bgImg.y * scalePx}
                  width={bgImg.w * scalePx}
                  height={bgImg.h * scalePx}
                  style={{ opacity: bgImg.opacity, pointerEvents: bgImg.locked ? "none" : "auto" }}
                >
                  <embed src={bgImg.url} type="application/pdf" style={{ width: "100%", height: "100%", border: 0 }} />
                </foreignObject>
              )}

              {/* Metre Ruler Ticks */}
              {Array.from({ length: Math.floor(hallW / 5) + 1 }).map((_, i) => {
                const mx = i * 5;
                return (
                  <text key={`rx${mx}`} x={mx * scalePx + 4} y={13} fontSize="9.5" fill="#8a7562" fontWeight="600" pointerEvents="none">
                    {mx}m
                  </text>
                );
              })}
              {Array.from({ length: Math.floor(hallH / 5) + 1 }).map((_, i) => {
                const my = i * 5;
                if (my === 0) return null;
                return (
                  <text key={`ry${my}`} x={4} y={my * scalePx + 11} fontSize="9.5" fill="#8a7562" fontWeight="600" pointerEvents="none">
                    {my}m
                  </text>
                );
              })}

              {/* Render Rooms first, then Zones, then Stairs/Walls/Doors, then Stage & Tables */}
              {items.filter((it) => it.type === "room").map(renderCanvasObject)}
              {items.filter((it) => it.type !== "room" && PALETTE_MAP[it.type]?.category === "zone").map(renderCanvasObject)}
              {items.filter((it) => PALETTE_MAP[it.type]?.category === "structure" || PALETTE_MAP[it.type]?.category === "access").map(renderCanvasObject)}
              {items.filter((it) => it.type !== "room" && !["zone", "structure", "access"].includes(PALETTE_MAP[it.type]?.category)).map(renderCanvasObject)}
                </svg>
              </div>
            </div>
          )}

          {/* Bottom-Center Floating Dock: Drag / Click & 2D / 3D */}
          <div className="lb-bottom-dock" role="toolbar" aria-label="Canvas mode and view">
            <div className="lb-dock-seg" role="group" aria-label="Interaction mode">
              <button
                type="button"
                className={interactionMode === "drag" ? "active" : ""}
                aria-pressed={interactionMode === "drag"}
                onClick={() => {
                  setInteractionMode("drag");
                  setArmedType(null);
                  setPanTool(false);
                }}
                title="Drag mode — grab & drag objects or pan canvas"
              >
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 2v16M2 10h16M10 2l-2.5 2.5M10 2l2.5 2.5M10 18l-2.5-2.5M10 18l2.5-2.5M2 10l2.5-2.5M2 10l2.5 2.5M18 10l-2.5-2.5M18 10l-2.5 2.5" />
                </svg>
                <span>Drag</span>
              </button>
              <button
                type="button"
                className={interactionMode === "click" ? "active" : ""}
                aria-pressed={interactionMode === "click"}
                onClick={() => {
                  setInteractionMode("click");
                  setPanTool(false);
                }}
                title="Click mode — select objects or click canvas to place"
              >
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 3l11 6.5-4.7 1.4L9.2 16 5 3z" />
                </svg>
                <span>Click</span>
              </button>
            </div>

            <span className="lb-dock-sep" aria-hidden="true" />

            <div className="lb-dock-seg" role="group" aria-label="2D or 3D view">
              <button
                type="button"
                className={builderDim === "2d" ? "active" : ""}
                aria-pressed={builderDim === "2d"}
                onClick={() => setBuilderDim("2d")}
              >
                2D
              </button>
              <button
                type="button"
                className={builderDim === "3d" ? "active" : ""}
                aria-pressed={builderDim === "3d"}
                onClick={() => setBuilderDim("3d")}
              >
                3D
              </button>
            </div>
          </div>

          {cursorCoords && builderDim === "2d" && (
            <div className="lb-coords-pill" aria-hidden="true">
              X: {cursorCoords.x.toFixed(1)} m · Y: {cursorCoords.y.toFixed(1)} m
            </div>
          )}

          {ghostDrag && (
            <div
              className="lb-ghost-drag"
              style={{
                left: ghostDrag.x + 14,
                top: ghostDrag.y + 14,
                background: ghostDrag.color,
                borderColor: ghostDrag.stroke,
              }}
            >
              + {ghostDrag.label}
            </div>
          )}
        </main>

        {/* Right Properties Panel */}
        {showProps && (
        <aside className="lb-props" aria-label="Object properties">
          <h3>{primaryItem ? `${PALETTE_MAP[primaryItem.type]?.label || "Object"} Properties` : selectedIds.length > 1 ? `${selectedIds.length} objects selected` : "Hall & Canvas"}</h3>

          {!primaryItem && selectedIds.length === 0 && (
            <div className="lb-prop-form">
              <div className="lb-prop-row">
                <label>Hall Width (m)<input type="number" min="15" max="120" value={hallW} onChange={(e) => setHallW(clamp(Number(e.target.value) || 20, 15, 120))} /></label>
                <label>Hall Height (m)<input type="number" min="12" max="90" value={hallH} onChange={(e) => setHallH(clamp(Number(e.target.value) || 16, 12, 90))} /></label>
              </div>
              <label>Snap to Grid
                <select value={snap} onChange={(e) => setSnap(Number(e.target.value))}>
                  <option value={0}>Off (Free)</option>
                  <option value={0.25}>0.25 m</option>
                  <option value={0.5}>0.5 m</option>
                  <option value={1}>1.0 m</option>
                </select>
              </label>
              <label className="leb-check">
                <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} /> Show grid &amp; scale
              </label>

              <hr className="lb-hr" />
              <h4>Reference Floor Plan</h4>
              {bgImg ? (
                <>
                  <p className="lb-bg-name">{bgImg.name} ({bgImg.kind.toUpperCase()})</p>
                  <label>Opacity ({Math.round(bgImg.opacity * 100)}%)
                    <input type="range" min="0.1" max="1" step="0.05" value={bgImg.opacity} onChange={(e) => setBgImg((b) => ({ ...b, opacity: Number(e.target.value) }))} />
                  </label>
                  <div className="lb-prop-row">
                    <label>X (m)<input type="number" step="0.5" value={bgImg.x} onChange={(e) => setBgImg((b) => ({ ...b, x: Number(e.target.value) || 0 }))} /></label>
                    <label>Y (m)<input type="number" step="0.5" value={bgImg.y} onChange={(e) => setBgImg((b) => ({ ...b, y: Number(e.target.value) || 0 }))} /></label>
                  </div>
                  <div className="lb-prop-row">
                    <label>Width (m)<input type="number" min="5" value={bgImg.w} onChange={(e) => setBgImg((b) => ({ ...b, w: Math.max(5, Number(e.target.value) || 10) }))} /></label>
                    <label>Height (m)<input type="number" min="5" value={bgImg.h} onChange={(e) => setBgImg((b) => ({ ...b, h: Math.max(5, Number(e.target.value) || 10) }))} /></label>
                  </div>
                  <label className="leb-check">
                    <input type="checkbox" checked={bgImg.locked} onChange={(e) => setBgImg((b) => ({ ...b, locked: e.target.checked }))} /> Lock background layer
                  </label>
                  {bgImg.dataUrl && (
                    <button
                      type="button"
                      className="btn primary lb-sm"
                      disabled={analyzingImg}
                      onClick={() => runImageAnalysis(bgImg.dataUrl, bgImg.name, hallW, hallH, autoSeats)}
                    >
                      {analyzingImg ? "Scanning image…" : "Rebuild from Image"}
                    </button>
                  )}
                  <button type="button" className="chip-btn leb-del" onClick={() => setBgImg(null)}>Remove Background</button>
                  <p className="lb-panel-hint" style={{ marginTop: 6 }}>
                    Position, scale, adjust opacity, and lock uploaded floor plans as a reference background. Auto-detection is best-effort on crisp images and should be verified manually before confirming.
                  </p>
                </>
              ) : (
                <button type="button" className="btn ghost lb-sm" onClick={() => fileRef.current?.click()}>
                  Upload PNG / JPG / SVG / PDF
                </button>
              )}

              <hr className="lb-hr" />
              <h4>Auto-Arrange Tables &amp; Doors</h4>
              <label>Layout Style
                <select value={autoStyle} onChange={(e) => setAutoStyle(e.target.value)}>
                  <option value="mandap">Mandap Fan (Round)</option>
                  <option value="rows">Banquet Rows (Round)</option>
                  <option value="office">Executive Office (Rect)</option>
                </select>
              </label>
              <div className="lb-prop-row">
                <label>Tables<input type="number" min="1" max="60" value={autoTables} onChange={(e) => setAutoTables(clamp(Number(e.target.value) || 1, 1, 60))} /></label>
                <label>Seats / Table<input type="number" min="2" max="14" value={autoSeats} onChange={(e) => setAutoSeats(clamp(Number(e.target.value) || 2, 2, 14))} /></label>
              </div>
              <label className="leb-check">
                <input type="checkbox" checked={autoIncludeStage} onChange={(e) => setAutoIncludeStage(e.target.checked)} /> Include Stage / Mandap
              </label>
              <label className="leb-check">
                <input type="checkbox" checked={autoIncludeDoors} onChange={(e) => setAutoIncludeDoors(e.target.checked)} /> Include Entrance &amp; Exits
              </label>
              <button type="button" className="btn primary lb-sm" onClick={handleAutoArrangeOnPlan}>
                Auto-Arrange on Plan
              </button>

              <p className="lb-panel-hint">Shift+click multiple objects to align or distribute. Press Ctrl+C/V to copy-paste or Ctrl+Z to undo.</p>
            </div>
          )}

          {selectedIds.length > 1 && (
            <div className="lb-prop-form">
              <p className="lb-panel-hint">Use the toolbar above to align, distribute, duplicate, or delete all selected elements together.</p>
              <button type="button" className="chip-btn" onClick={duplicateSelected}>Duplicate {selectedIds.length} items</button>
              <button type="button" className="chip-btn leb-del" onClick={deleteSelected}>Delete {selectedIds.length} items</button>
            </div>
          )}

          {primaryItem && (
            <div className="lb-prop-form">
              {primaryCat === "table" && (
                <>
                  <label>Table ID<input type="text" value={primaryItem.id} onChange={(e) => {
                    const nextId = e.target.value.trim() || primaryItem.id;
                    patchItem(primaryItem.id, { id: nextId, label: nextId });
                    setSelectedIds([nextId]);
                  }} /></label>
                  <label>Table Shape
                    <select value={primaryItem.type} onChange={(e) => patchItem(primaryItem.id, { type: e.target.value })}>
                      <option value="round_table">Round table</option>
                      <option value="rect_table">Rectangular table</option>
                      <option value="square_table">Square table</option>
                      <option value="vip_seating">VIP seating</option>
                    </select>
                  </label>
                  <div className="lb-prop-row">
                    <label>Chairs<input type="number" min="0" max="16" value={primaryItem.chairs ?? primaryItem.capacity ?? 8} onChange={(e) => patchItem(primaryItem.id, { chairs: clamp(Number(e.target.value) || 0, 0, 16) })} /></label>
                    <label>Capacity<input type="number" min="1" max="24" value={primaryItem.capacity ?? 8} onChange={(e) => patchItem(primaryItem.id, { capacity: clamp(Number(e.target.value) || 1, 1, 24) })} /></label>
                  </div>
                  <label className="leb-check">
                    <input type="checkbox" checked={Boolean(primaryItem.accessible)} onChange={(e) => patchItem(primaryItem.id, { accessible: e.target.checked })} /> Wheelchair accessible
                  </label>
                </>
              )}

              {primaryCat === "focal" && (
                <>
                  <label>{primaryItem.type === "mandap" ? "Mandap Name" : "Stage Name"}
                    <input type="text" value={primaryItem.label} onChange={(e) => patchItem(primaryItem.id, { label: e.target.value })} />
                  </label>
                  <label>Orientation: <strong>{orientationFromRot(primaryItem.rotation)}</strong>
                    <div className="lb-orient-row">
                      {[[0, "N"], [90, "E"], [180, "S"], [270, "W"]].map(([deg, lbl]) => (
                        <button key={deg} type="button" className={`chip-btn${(primaryItem.rotation || 0) === deg ? " active" : ""}`} onClick={() => patchItem(primaryItem.id, { rotation: deg })}>{lbl}</button>
                      ))}
                    </div>
                  </label>
                </>
              )}

              {primaryCat === "door" && (
                <>
                  <label>Door Type
                    <select value={primaryItem.doorType || "Standard Door"} onChange={(e) => patchItem(primaryItem.id, { doorType: e.target.value, label: e.target.value })}>
                      <option>Main Entrance</option>
                      <option>Standard Exit</option>
                      <option>Emergency Exit</option>
                      <option>Service Door</option>
                      <option>Hall Door</option>
                    </select>
                  </label>
                  <label className="leb-check">
                    <input type="checkbox" checked={Boolean(primaryItem.accessible)} onChange={(e) => patchItem(primaryItem.id, { accessible: e.target.checked })} /> Wheelchair accessible route
                  </label>
                </>
              )}

              {primaryCat !== "table" && primaryCat !== "focal" && primaryCat !== "door" && (
                <label>Label<input type="text" value={primaryItem.label} onChange={(e) => patchItem(primaryItem.id, { label: e.target.value })} /></label>
              )}

              <div className="lb-prop-row">
                <label>Position X (m)<input type="number" step="0.5" value={primaryItem.x} onChange={(e) => patchItem(primaryItem.id, { x: clamp(Number(e.target.value) || 0, 0.3, hallW - 0.3) })} /></label>
                <label>Position Y (m)<input type="number" step="0.5" value={primaryItem.y} onChange={(e) => patchItem(primaryItem.id, { y: clamp(Number(e.target.value) || 0, 0.3, hallH - 0.3) })} /></label>
              </div>
              <div className="lb-prop-row">
                <label>Width (m)<input type="number" step="0.25" min="0.25" value={primaryItem.w} onChange={(e) => patchItem(primaryItem.id, { w: clamp(Number(e.target.value) || 0.5, 0.25, hallW) })} /></label>
                <label>Height (m)<input type="number" step="0.25" min="0.25" value={primaryItem.h} onChange={(e) => patchItem(primaryItem.id, { h: clamp(Number(e.target.value) || 0.5, 0.25, hallH) })} /></label>
              </div>
              <label>Rotation ({primaryItem.rotation || 0}°)
                <input type="range" min="0" max="355" step="5" value={primaryItem.rotation || 0} onChange={(e) => patchItem(primaryItem.id, { rotation: Number(e.target.value) })} />
              </label>
              <div className="lb-prop-row">
                <label>Fill Color<input type="color" value={primaryItem.color === "transparent" ? "#ffffff" : primaryItem.color} onChange={(e) => patchItem(primaryItem.id, { color: e.target.value })} /></label>
                <label>Border Color<input type="color" value={primaryItem.stroke || "#5f4f41"} onChange={(e) => patchItem(primaryItem.id, { stroke: e.target.value })} /></label>
              </div>
              <div className="lb-prop-actions">
                <button type="button" className="chip-btn" onClick={duplicateSelected}>Duplicate</button>
                <button type="button" className="chip-btn leb-del" onClick={deleteSelected}>Delete</button>
              </div>
            </div>
          )}
        </aside>
        )}
      </div>

      {manageOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setManageOpen(false)}>
          <div
            className="modal-card lb-manage-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Manage saved layouts and templates"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <h2 style={{ fontSize: "1.15rem", margin: 0 }}>Manage Saved Layouts &amp; Templates</h2>
                <p className="hint-sm" style={{ margin: "4px 0 0" }}>
                  Fixed layouts are protected. Load or delete your saved copies and templates below.
                </p>
              </div>
              <button type="button" className="icon-close" onClick={() => setManageOpen(false)} aria-label="Close">×</button>
            </div>

            <div className="lb-manage-body">
              <div className="lb-manage-sec">
                <h4>Fixed Hall Layouts (Protected)</h4>
                {FIXED_LAYOUTS.map((f) => (
                  <div key={f.id} className="lb-manage-row">
                    <div>
                      <strong>{f.name}</strong>
                      <span>{f.width} m × {f.height} m · Cannot be overwritten or deleted</span>
                    </div>
                    <div className="lb-manage-actions">
                      <button type="button" className="chip-btn" onClick={() => { handleLoadTemplate(f.id); setManageOpen(false); }}>Load</button>
                      <span className="lb-lock-chip">Protected</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lb-manage-sec">
                <h4>Saved Layouts ({savedLayouts.length})</h4>
                {savedLayouts.length === 0 ? (
                  <p className="hint-sm">No saved custom layouts yet. Use <strong>Save As New</strong> to save a copy.</p>
                ) : (
                  savedLayouts.map((l) => (
                    <div key={l.id} className="lb-manage-row">
                      <div>
                        <strong>{l.name}</strong>
                        <span>{l.width} m × {l.height} m · {l.items?.length || 0} elements</span>
                      </div>
                      <div className="lb-manage-actions">
                        {confirmDelId === l.id ? (
                          <>
                            <button type="button" className="chip-btn leb-del-solid" onClick={() => handleDeleteSavedLayout(l)}>Confirm Delete</button>
                            <button type="button" className="chip-btn" onClick={() => setConfirmDelId(null)}>Cancel</button>
                          </>
                        ) : (
                          <>
                            <button type="button" className="chip-btn" onClick={() => { handleLoadTemplate(l.id); setManageOpen(false); }}>Load</button>
                            <button type="button" className="chip-btn lb-icon-btn leb-del" onClick={() => setConfirmDelId(l.id)}>
                              <BtnIcon name="delete" />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="lb-manage-sec">
                <h4>Saved Templates ({templates.length})</h4>
                {templates.length === 0 ? (
                  <p className="hint-sm">No saved templates yet. Use <strong>Save As Template</strong> to create one.</p>
                ) : (
                  templates.map((t) => (
                    <div key={t.id} className="lb-manage-row">
                      <div>
                        <strong>{t.name}</strong>
                        <span>{t.width} m × {t.height} m · {t.items?.length || 0} elements</span>
                      </div>
                      <div className="lb-manage-actions">
                        {confirmDelId === t.id ? (
                          <>
                            <button type="button" className="chip-btn leb-del-solid" onClick={() => handleDeleteSavedTemplate(t)}>Confirm Delete</button>
                            <button type="button" className="chip-btn" onClick={() => setConfirmDelId(null)}>Cancel</button>
                          </>
                        ) : (
                          <>
                            <button type="button" className="chip-btn" onClick={() => { handleLoadTemplate(t.id); setManageOpen(false); }}>Load</button>
                            <button type="button" className="chip-btn lb-icon-btn leb-del" onClick={() => setConfirmDelId(t.id)}>
                              <BtnIcon name="delete" />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button type="button" className="btn ghost" onClick={() => setManageOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {saveDialog && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSaveDialog(null)}>
          <form
            className="modal-card lb-save-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Save as new layout name"
            onClick={(e) => e.stopPropagation()}
            onSubmit={confirmSaveDialog}
          >
            <div className="modal-head">
              <div>
                <h2 style={{ fontSize: "1.15rem", margin: 0 }}>
                  {saveDialog.mode === "template" ? "Save As New Template" : "Save As New Layout"}
                </h2>
                <p className="hint-sm" style={{ margin: "4px 0 0" }}>
                  <strong>{sourceLayoutName}</strong> will <strong>not</strong> be overwritten. Enter a different name to save your changes separately.
                </p>
              </div>
              <button type="button" className="icon-close" onClick={() => setSaveDialog(null)} aria-label="Close">×</button>
            </div>
            <label style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 12, fontSize: "0.84rem", fontWeight: 600 }}>
              <span>New {saveDialog.mode === "template" ? "Template" : "Layout"} Name</span>
              <input
                type="text"
                autoFocus
                className="lb-name-input"
                style={{ width: "100%", padding: "8px 10px" }}
                value={saveDialog.name}
                onChange={(e) => setSaveDialog((d) => ({ ...d, name: e.target.value, error: "" }))}
                placeholder="e.g. Mandap Hall — Reception Edition"
              />
            </label>
            {saveDialog.error && (
              <p style={{ color: "var(--crimson)", fontSize: "0.8rem", fontWeight: 600, margin: "8px 0 0" }}>
                {saveDialog.error}
              </p>
            )}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
              <button type="button" className="btn ghost" onClick={() => setSaveDialog(null)}>Cancel</button>
              <button type="submit" className="btn primary" disabled={saving}>
                {saveDialog.mode === "template" ? "Save New Template" : "Save New Layout"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
