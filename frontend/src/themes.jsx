import { createContext, useContext, useEffect, useState } from "react";

export const THEMES = [
  {
    id: "wedding",
    label: "Wedding",
    swatch: "#c4412a",
    sideA: "Groom",
    sideB: "Bride",
    hasSides: true,
    focal: "MANDAP",
    stageLabel: "STAGE",
    subtitle: "Wedding & ceremony seating",
    isWedding: true,
    palette3d: {
      bg: "#f6efe2",
      outerFloor: "#eee3d1",
      hallFloor: "#fffbf3",
      wall: "#e6dac6",
      runner: "#c95b45",
      stage: "#f5e3da",
      trim: "#d49428",
      canopy: "#f2a93b",
      crest: "#c4412a",
      arch: "#b8442f",
      sideA: "#c4412a",
      sideB: "#18707a",
      buffet: "#6a8068",
    },
  },
  {
    id: "corporate",
    label: "Office",
    swatch: "#1e4d78",
    sideA: "Team A",
    sideB: "Team B",
    hasSides: false,
    focal: "PODIUM",
    stageLabel: "STAGE",
    subtitle: "Office & conference seating",
    isWedding: false,
    palette3d: {
      bg: "#edf2f7",
      outerFloor: "#e1e8f0",
      hallFloor: "#fbfdff",
      wall: "#cdd8e4",
      runner: "#2b6c9e",
      stage: "#e3ebf3",
      trim: "#1e4d78",
      canopy: "#326fa1",
      crest: "#1e4d78",
      arch: "#1e4d78",
      sideA: "#1e4d78",
      sideB: "#2e8b82",
      buffet: "#4f677d",
    },
  },
  {
    id: "concert",
    label: "Concert",
    swatch: "#6d2d6e",
    sideA: "Section A",
    sideB: "Section B",
    hasSides: false,
    focal: "MAIN STAGE",
    stageLabel: "WINGS",
    subtitle: "Concert & gala seating",
    isWedding: false,
    palette3d: {
      bg: "#f3eef5",
      outerFloor: "#e7deec",
      hallFloor: "#fdfbff",
      wall: "#d4c6dc",
      runner: "#8f3769",
      stage: "#ece1f0",
      trim: "#d49a2a",
      canopy: "#7b347c",
      crest: "#c4455e",
      arch: "#6d2d6e",
      sideA: "#8f3769",
      sideB: "#3a5b9c",
      buffet: "#624b6b",
    },
  },
  {
    id: "festive",
    label: "Banquet",
    swatch: "#1e6b52",
    sideA: "Group A",
    sideB: "Group B",
    hasSides: false,
    focal: "HOST TABLE",
    stageLabel: "STAGE",
    subtitle: "Banquet & social event seating",
    isWedding: false,
    palette3d: {
      bg: "#eef4f0",
      outerFloor: "#e0ebe3",
      hallFloor: "#fcfefb",
      wall: "#c8d8cd",
      runner: "#2b7a5e",
      stage: "#e6efe8",
      trim: "#d4961e",
      canopy: "#27795d",
      crest: "#c85a3a",
      arch: "#1e6b52",
      sideA: "#c85a3a",
      sideB: "#1e6b52",
      buffet: "#52705b",
    },
  },
];

const THEME_MAP = Object.fromEntries(THEMES.map((th) => [th.id, th]));

const ThemeContext = createContext({
  themeId: "wedding",
  theme: THEMES[0],
  setThemeId: () => {},
});

export function ThemeProvider({ children }) {
  const [themeId, setThemeIdState] = useState(() => {
    try {
      const saved = window.localStorage.getItem("gb_theme");
      if (saved && THEME_MAP[saved]) return saved;
    } catch {
      // ignore storage issues
    }
    return "wedding";
  });

  const setThemeId = (id) => {
    if (!THEME_MAP[id]) return;
    setThemeIdState(id);
    try {
      window.localStorage.setItem("gb_theme", id);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.dataset.theme = themeId;
  }, [themeId]);

  const theme = THEME_MAP[themeId] || THEMES[0];
  return (
    <ThemeContext.Provider value={{ themeId, theme, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
