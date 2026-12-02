import livingAtlasV1 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/living-atlas-v1.css?raw";
import livingAtlasV2 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/living-atlas-v2.css?raw";
import worldcraftV1 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/worldcraft-v1.css?raw";
import worldcraftV2 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/worldcraft-v2.css?raw";
import creativeExplorerV1 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/creative-explorer-v1.css?raw";
import creativeExplorerV2 from "../3DMC-Cursor-Handover/3DMC-Cursor-Handover/assets-approved/themes/creative-explorer-v2.css?raw";

export type ThemeId =
  | "living-atlas-v1"
  | "living-atlas-v2"
  | "worldcraft-v1"
  | "worldcraft-v2"
  | "creative-explorer-v1"
  | "creative-explorer-v2";

export type ThemeChoice = {
  id: ThemeId;
  label: string;
  scheme: "light" | "dark";
  css: string;
};

export const themes: ThemeChoice[] = [
  { id: "living-atlas-v1", label: "Living Atlas V1", scheme: "light", css: livingAtlasV1 },
  { id: "living-atlas-v2", label: "Light · Living Atlas V2", scheme: "dark", css: livingAtlasV2 },
  { id: "worldcraft-v1", label: "Worldcraft V1", scheme: "light", css: worldcraftV1 },
  { id: "worldcraft-v2", label: "Worldcraft V2", scheme: "light", css: worldcraftV2 },
  { id: "creative-explorer-v1", label: "Dark · Creative Explorer V1", scheme: "dark", css: creativeExplorerV1 },
  { id: "creative-explorer-v2", label: "Creative Explorer V2", scheme: "dark", css: creativeExplorerV2 },
];

export const defaultThemeId: ThemeId = "living-atlas-v2";
