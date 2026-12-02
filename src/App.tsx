import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Blocks,
  Bookmark,
  ChevronDown,
  CircleHelp,
  CircleUserRound,
  Compass,
  Copy,
  Crosshair,
  Folder,
  Layers,
  LayoutGrid,
  MapPin,
  MapPinPlus,
  Maximize,
  Minus,
  Mountain,
  Navigation,
  PanelRightClose,
  Play,
  Plus,
  Route,
  Ruler,
  Save,
  Search,
  Settings,
  Share2,
  SunMoon,
} from "lucide-react";
import { filterCatalog, productionCatalog, villageExamples, type CatalogEntry, type Dimension } from "./catalog";
import {
  firstPlacementY,
  recommendGroundY,
  specificationFootprint,
  supportingGroundY,
  terrainCutFillForPlacement,
} from "./foundation";
import { defaultThemeId, themes, type ThemeId } from "./themes";
import "./shell.css";

const iconProps = { size: 18, strokeWidth: 2, "aria-hidden": true as const };
const catalog = productionCatalog();
const groups = ["Biomes", "Structures and features", "Structure variants"] as const;

const tools = [
  { id: "explore", label: "Explore", icon: Compass, connected: true },
  { id: "markers", label: "Markers", icon: MapPin, connected: false },
  { id: "measure", label: "Measure", icon: Ruler, connected: false },
  { id: "build", label: "Build planning", icon: LayoutGrid, connected: false },
  { id: "foundation", label: "Foundation", icon: Blocks, connected: true },
  { id: "infrastructure", label: "Infrastructure", icon: Route, connected: false },
  { id: "terraforming", label: "Terraforming", icon: Mountain, connected: false },
  { id: "layers", label: "Layers", icon: Layers, connected: false },
] as const;

function formatExample(value: number | null): string {
  return value === null ? "—" : String(value);
}

export function App() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLElement>(null);
  const noticeTimer = useRef<number | undefined>(undefined);
  const searchFieldId = useId();
  const [themeId, setThemeId] = useState<ThemeId>(defaultThemeId);
  const [seed, setSeed] = useState("847291630");
  const [dimension, setDimension] = useState<Dimension>("Overworld");
  const [tool, setTool] = useState<(typeof tools)[number]["id"]>("explore");
  const [leftClosed, setLeftClosed] = useState(false);
  const [rightClosed, setRightClosed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState<CatalogEntry | null>(
    catalog.find((entry) => entry.id === "village") ?? null,
  );
  const [exampleIndex, setExampleIndex] = useState(0);
  const [jumpX, setJumpX] = useState("");
  const [jumpZ, setJumpZ] = useState("");
  const [notice, setNotice] = useState("");
  const footprint = specificationFootprint();
  const recommendation = recommendGroundY(footprint);
  const recommendedPlacement = firstPlacementY(recommendation.groundY);
  const [placementOverride, setPlacementOverride] = useState<number | null>(null);
  const [placementDraft, setPlacementDraft] = useState(String(recommendedPlacement));
  const placementY = placementOverride ?? recommendedPlacement;
  const foundationVolumes = terrainCutFillForPlacement(footprint, placementY);

  const theme = themes.find((item) => item.id === themeId) ?? themes[1];
  const matches = useMemo(() => filterCatalog(catalog, dimension, query), [dimension, query]);
  const showingExamples = selection?.id === "village" && dimension === "Overworld";
  const example = showingExamples ? villageExamples[exampleIndex] : null;

  useEffect(() => {
    let style = document.getElementById("theme-css");
    if (!(style instanceof HTMLStyleElement)) {
      style = document.createElement("style");
      style.id = "theme-css";
      document.head.appendChild(style);
    }
    style.textContent = theme.css;
    document.documentElement.style.colorScheme = theme.scheme;
  }, [theme]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    function closeOnOutside(event: PointerEvent) {
      if (!searchRef.current?.contains(event.target as Node)) setSearchOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [searchOpen]);

  function notify(message: string) {
    setNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 3500);
  }

  function chooseTheme(id: ThemeId) {
    setThemeId(id);
    dialogRef.current?.close();
  }

  function openSettings() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function chooseCatalog(entry: CatalogEntry) {
    setSelection(entry);
    setExampleIndex(0);
    setSearchOpen(false);
    setQuery("");
  }

  function changeDimension(next: Dimension) {
    setDimension(next);
    const biome = catalog.find((entry) => entry.group === "Biomes" && entry.dimensions.includes(next));
    setSelection(biome ?? null);
    setExampleIndex(0);
  }

  function activateFirstMatch() {
    const first = matches[0];
    if (first) chooseCatalog(first);
  }

  function goToCoordinates() {
    if (!/^-?\d+$/.test(jumpX.trim()) || !/^-?\d+$/.test(jumpZ.trim())) {
      notify("Enter valid integer X and Z coordinates.");
      return;
    }
    notify("World navigation is not connected.");
  }

  async function copyExample() {
    if (!example) return;
    const text = `${example.x}, ${formatExample(example.y)}, ${example.z}`;
    await navigator.clipboard?.writeText(text);
    notify("Copied example coordinates.");
  }

  const workspaceClass = `workspace${leftClosed ? " leftclosed" : ""}${rightClosed ? " rightclosed" : ""}`;

  return (
    <>
      <header>
        <div className="logo">
          <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24">
            <path d="M12 2 22 7v10l-10 5L2 17V7z M2 7l10 5 10-5 M12 12v10" />
          </svg>
          3DMC
        </div>
        <div className="sep" />
        <button className="active" type="button"><Compass {...iconProps} />Explore</button>
        <button className="link" type="button" onClick={() => notify("My Worlds is not connected.")}><Folder {...iconProps} />My Worlds</button>
        <button className="link" type="button" onClick={() => notify("Help is not connected.")}><CircleHelp {...iconProps} />Help</button>
        <div className="world">
          <label>Seed <input id="seed" value={seed} onChange={(event) => setSeed(event.target.value)} inputMode="decimal" autoComplete="off" /></label>
          <label>Edition
            <select aria-label="Edition" defaultValue="Java">
              <option>Java</option>
              <option>Bedrock</option>
            </select>
          </label>
          <label>Version
            <select aria-label="Version" title="Example version selections; compatibility validation pending" defaultValue="1.21.x">
              <option>1.21.x</option>
              <option>1.20.x</option>
              <option>26.x (preview selection)</option>
            </select>
          </label>
          <label>Dimension
            <select aria-label="Dimension" value={dimension} onChange={(event) => changeDimension(event.target.value as Dimension)}>
              <option>Overworld</option>
              <option>Nether</option>
              <option>End</option>
            </select>
          </label>
          <button className="primary" type="button" onClick={() => notify("Generate is not connected.")}><Play {...iconProps} />Generate</button>
        </div>
        <button type="button" onClick={() => notify("Save is not connected.")}><Save {...iconProps} />Save</button>
        <button type="button" onClick={() => notify("Share is not connected.")}><Share2 {...iconProps} />Share</button>
        <button type="button" aria-label="Account" onClick={() => notify("Account is not connected.")}><CircleUserRound {...iconProps} /></button>
      </header>
      <main className={workspaceClass}>
        <section className="panel left" aria-label="Tools">
          <div className="heading">
            <span>Tools</span>
            <button className="collapse" type="button" aria-expanded={!leftClosed} aria-label="Collapse sidebar" onClick={() => setLeftClosed((closed) => !closed)}>
              {leftClosed ? "»" : "«"}
            </button>
          </div>
          <div className="tools">
            {tools.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} className={tool === item.id ? "active" : undefined} type="button" onClick={() => {
                  setTool(item.id);
                  if (!item.connected) notify(`${item.label} is not connected.`);
                }}>
                  <Icon {...iconProps} /><span className="label">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="leftbottom">
            <button type="button" onClick={openSettings}><Settings {...iconProps} />Workspace settings</button>
          </div>
        </section>
        <section className="map" ref={mapRef} aria-label="Illustrative Minecraft terrain reference">
          <div className="map-placeholder">
            <strong>Illustrative Minecraft terrain reference</strong>
            <span>Demo terrain · no live seed</span>
            <small>Simulated picture. This is not a generated Minecraft world.</small>
            {tool === "foundation" ? (
              <form
                className="foundation-panel"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!/^-?\d+$/.test(placementDraft.trim())) {
                    notify("Enter an integer first-placement Y.");
                    return;
                  }
                  setPlacementOverride(Number(placementDraft.trim()));
                }}
              >
                <small>Synthetic fixture. Fifty solid columns. Not a generated Minecraft world.</small>
                <small>Recommendation objective: smallest cut plus fill, reported separately. {recommendation.tie ? "Tied; the lower ground is used." : "No tie on this fixture."}</small>
                <div><span>Applied placement Y</span><strong>{placementY}</strong></div>
                <div><span>Supporting ground Y</span><strong>{supportingGroundY(placementY)}</strong></div>
                <div><span>Cut</span><strong>{foundationVolumes.cut}</strong></div>
                <div><span>Fill</span><strong>{foundationVolumes.fill}</strong></div>
                <p>{placementOverride === null ? "Using the recommendation." : "Manual override."}</p>
                <label>
                  First placement block Y
                  <input
                    aria-label="First placement block Y"
                    inputMode="numeric"
                    value={placementDraft}
                    onChange={(event) => setPlacementDraft(event.target.value)}
                  />
                </label>
                <button type="submit">Apply elevation</button>
                <button
                  type="button"
                  onClick={() => {
                    setPlacementOverride(null);
                    setPlacementDraft(String(recommendedPlacement));
                  }}
                >
                  Restore recommendation
                </button>
              </form>
            ) : null}
          </div>
          <div className="compass-mark" aria-label="Compass">N</div>
          <div className="map-controls">
            <div className="zoom">
              <button type="button" aria-label="Zoom in" onClick={() => notify("World navigation is not connected.")}><Plus {...iconProps} /></button>
              <button type="button" aria-label="Zoom out" onClick={() => notify("World navigation is not connected.")}><Minus {...iconProps} /></button>
            </div>
            <button type="button" aria-label="Go to spawn" onClick={() => notify("World navigation is not connected.")}><Crosshair {...iconProps} /></button>
            <button type="button" aria-label="Fullscreen" onClick={() => {
              if (!mapRef.current?.requestFullscreen) notify("Fullscreen is unavailable.");
              else void mapRef.current.requestFullscreen();
            }}><Maximize {...iconProps} /></button>
          </div>
          <svg className="reference-scale" viewBox="0 0 144 94" role="img" aria-label="Scale: illustrative">
            <text x="8" y="86">Scale: illustrative</text>
          </svg>
        </section>
        <section className="panel right" aria-label="Search">
          <div className="heading">
            <h2>Search</h2>
            <button className="collapse" type="button" aria-expanded={!rightClosed} aria-label="Collapse search" onClick={() => setRightClosed((closed) => !closed)}>
              <PanelRightClose {...iconProps} />
            </button>
          </div>
          <div className="search-wrap" ref={searchRef}>
            <button className="search-box" type="button" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
              <Search {...iconProps} />
              <span>{selection?.name ?? "Catalog"}</span>
              <ChevronDown {...iconProps} />
            </button>
            {searchOpen ? (
              <div className="dropdown">
                <input id={searchFieldId} autoFocus placeholder="Name or describe…" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
                  if (event.key === "Enter") activateFirstMatch();
                }} />
                {matches.length === 0 ? <p>No matching catalog entries in this dimension.</p> : groups.map((group) => {
                  const rows = matches.filter((entry) => entry.group === group);
                  if (rows.length === 0) return null;
                  return (
                    <div key={group}>
                      <h3>{group}</h3>
                      {rows.map((entry) => (
                        <button key={entry.id} type="button" onClick={() => chooseCatalog(entry)}>{entry.name}</button>
                      ))}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
          <h3>Go to coordinates</h3>
          <div className="coords">
            <input aria-label="X" value={jumpX} onChange={(event) => setJumpX(event.target.value)} />
            <input aria-label="Z" value={jumpZ} onChange={(event) => setJumpZ(event.target.value)} />
          </div>
          <button className="go" type="button" onClick={goToCoordinates}><Navigation {...iconProps} />Go</button>
          <h3>Results</h3>
          <div className="results">
            {showingExamples ? villageExamples.map((item, index) => (
              <button key={`${item.name}-${item.x}`} className={`result${index === exampleIndex ? " selected" : ""}`} type="button" onClick={() => setExampleIndex(index)}>
                <SunMoon {...iconProps} />
                <div><strong>{item.name}</strong><small>Example structure</small></div>
              </button>
            )) : (
              <div className="result selected">
                <Bookmark {...iconProps} />
                <div><strong>{selection?.name ?? "Catalog"}</strong><small>Catalog entry · location unknown</small></div>
              </div>
            )}
          </div>
          <div className="details">
            <div className="detailhead">
              <MapPin {...iconProps} />
              <div>
                <strong>{example?.name ?? selection?.name ?? "Catalog"}</strong>
                <small>{example ? "Example structure" : "Catalog entry · location unknown"}</small>
              </div>
            </div>
            <div className="xyz">
              <div><small>X</small><b>{example ? example.x : "—"}</b></div>
              <div><small>Y</small><b>{example ? formatExample(example.y) : "—"}</b></div>
              <div><small>Z</small><b>{example ? example.z : "—"}</b></div>
            </div>
            <div className="biome"><span>Biome</span><span>{example?.biome ?? "—"}</span></div>
            <p className="origin">Data origin: simulated. Not a validated world.</p>
            <button className="action" type="button" disabled={!example} onClick={() => void copyExample()}><Copy {...iconProps} />Copy</button>
            <button className="action marker" type="button" disabled={!example} onClick={() => notify("Markers are not connected.")}><MapPinPlus {...iconProps} />Add marker</button>
          </div>
        </section>
      </main>
      <footer className="status">
        <span>{example ? `X: ${example.x}　Y: ${formatExample(example.y)}　Z: ${example.z}` : "Coordinates not resolved"}</span>
        <span>Biome: {example?.biome ?? "—"}</span>
        <span>Scale: illustrative</span>
        <span>Demo terrain · no live seed</span>
      </footer>
      {notice ? <div className="notice panel" role="status">{notice}</div> : null}
      <dialog ref={dialogRef} className="panel" aria-labelledby="appearance-title" onCancel={() => dialogRef.current?.close()}>
        <h2 id="appearance-title">Workspace settings</h2>
        <p>Appearance</p>
        {themes.map((item) => (
          <button key={item.id} type="button" onClick={() => chooseTheme(item.id)}>{item.label}</button>
        ))}
        <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
      </dialog>
    </>
  );
}
