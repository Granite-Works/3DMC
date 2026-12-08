import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactElement } from "react";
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
} from "lucide-react";
import { biomeGridQuery, boundedBiomeGridQuery, dimensionId, libraryVersion, loadBiomeGrid, loadGroundGrid, sampleStep, signedSeed, GRID_COLUMNS, type BiomeGrid, type GroundGrid } from "./biomeGrid";
import { clearExperimentalCache, cachedTerrain, experimentalCacheScope, sampleVisibleTerrain } from "./browserColumn";
import { EXPERIMENTAL_TERRAIN_LABEL, EXPERIMENTAL_ZOOM_LADDER, experimentalProgressLabel, experimentalSampleStep, experimentalScopeKey, overlayExperimental, visibleExperimentalColumns, type ExperimentalColumn } from "./experimentalTerrain";
import { coverageLattice, terrainTilesForCoverage, terrainViewFor, type RetainedColumn, type TerrainCoverage, type TerrainFrame } from "./terrainCoverage";
import { attachGround, groundComponent } from "./terrainProvider";
import { catalogIcon, productionCatalog, searchCatalog, villageExamples, type CatalogEntry, type Dimension } from "./catalog";
import type { MapTile } from "./map/MapCanvas";
import { createLocalAccount, deleteLocalAccount, readAccount, accountError, type LocalAccount } from "./account";
import { readOutbox, removeLocalMessage, type LocalMessage } from "./mail";
import { deleteProject, linkedProjectDimensionNote, linkedProjectEditionNote, linkedProjectSeedNote, linkedProjectVersionNote, projectDimensionDifference, projectDimensionNote, missingProjectEditionNote, projectMissingWorkspaceEditionNote, missingProjectPlacementNote, missingProjectVersionNote, projectMissingWorkspaceVersionNote, projectMissingWorkspacePlacementNote, projectPlacementDifference, projectMarkerLinkDifference, projectMarkerNote, projectMissingMarkerNote, projectMeasureLinkDifference, projectMeasureNote, projectMissingMeasureNote, projectRouteLinkDifference, projectRouteNote, projectMissingRouteNote, projectEditionDifference, projectEditionNote, projectError, projectMetadata, projectSeedDifference, projectVersionDifference, projectVersionNote, readProjects, renameProject, replaceProjectPlacement, saveProject, storedNameError, type LocalProject } from "./projects";
import {
  firstPlacementY,
  orientedFootprintCovered,
  recommendGroundY,
  facingSentence,
  halfSentence,
  hingeSentence,
  waterloggedSentence,
  mirrorHorizontal,
  turnedCellSentence,
  turnedLayerSentence,
  specificationFootprint,
  specificationFootprintSize,
  footprintSentence,
  supportingGroundY,
  terrainCutFill,
  terrainCutFillForPlacement,
  withinCutFillLimit,
  terrainSpan,
  unresolvedConstraints,
  bridgeGapSentence,
  groundSeparation,
  mixedColumnSentence,
  surfaceClassFixture,
  surfaceInterference,
  interferenceSentence,
  collisionFixture,
  collisionSentence,
  placementCollision,
  basementClearance,
  basementSentence,
  layerLimitSentence,
  defaultHandPlacement,
  placementSentence,
  regionOffsetSentence,
  regionPositionSentence,
  suggestedPlacement,
  suggestionSentence,
  virtualEarthworkSentence,
  type HandHalf,
  type HandPlacement,
  type ConstraintEvidence,
} from "./foundation";
import { themes, type ThemeId } from "./themes";
import { MapCanvas, type MapCameraHandle } from "./map/MapCanvas";
import { clearMarkers, markerColors, markerColorLabel, markerPinHex, type MarkerColor, markerCoordinateDifference, markerRouteEndDifference, markerWaypointDifference, markerSitePointDifference, markerDimensionDifference, markerDimensionNote, markerEditionDifference, markerEditionNote, markerMetadata, markerVersionNote, markerProjectNote, markerRouteProjectNote, markerMissingRouteProjectNote, markerMeasureProjectNote, markerMissingMeasureProjectNote, markerMeasureProjectDifference, markerRouteProjectDifference, markerProjectPlacementDifference, markerSeedDifference, markerSeedNote, markerVersionDifference, missingMarkerDimensionNote, markerMissingWorkspaceDimensionNote, missingMarkerEditionNote, markerMissingWorkspaceEditionNote, missingMarkerPlacementNote, markerMissingWorkspacePlacementNote, markerOffListedSiteNote, markerOnListedSiteNote, listedSiteMissingMarkerNote, listedSiteLinkedMarkerNote, missingMarkerProjectNote, markerMissingLocalProjectNote, missingMarkerSeedNote, markerMissingWorkspaceSeedNote, missingMarkerVersionNote, markerMissingWorkspaceVersionNote, readMarkers, replaceMarker, viewMarkerSentence, writeMarkers, type SimulatedMarker } from "./markers";
import { bridgeSpanSentence, chunkLabel, chunkSpan, clearMeasure, elevationDistinction, horizontalDistance, measureDimensionNote, measureMissingDimensionNote, measureWaypointCount, measureWaypointCountSentence, measureElevationSentence, measuredEndGroundSentence, measuredWaypointGroundSentence, planColumnGroundSentence, measureMetadata, measureProjectNote, measurePlacementElevationMatchNote, measureProjectMarkerNote, measureMissingRouteProjectNote, measureMissingMarkerProjectNote, measureMissingProjectNote, measureMissingWorkspacePlacementNote, measureEndOffListedSiteNote, measureEndOnListedSiteNote, listedSiteMissingMeasureEndNote, listedSiteLinkedMeasureEndNote, listedSiteMissingMeasureWaypointNote, listedSiteLinkedMeasureWaypointNote, measureWaypointOffListedSiteNote, measureWaypointOnListedSiteNote, measureMissingWaypointNote, measurePresentWaypointNote, measurePlacementElevationNote, measureProposedHeightNote, measureEditionNote, measureMissingEditionNote, measureSamePoint, measureSameEndsLeaveNote, measureWaypointEndNote, measureSeedNote, measureMissingSeedNote, measureVersionNote, measureMissingVersionNote, measuredLength, measuredSpan, planLength, railFixtureSentence, readMeasure, tunnelLengthSentence, writeMeasure, type SavedMeasure } from "./measure";
import { readRoutes, replaceRoute, acceptedRouteKind, clearRoutes, lengthTradeoff, linkedProjectNote, linkedSiteMoveNote, linkedSiteNote, missingLinkedProjectNote, routeMissingLocalProjectNote, missingLinkedSiteNote, routeMissingListedSiteNote, routeMissingListedSitePointNote, routeUnlistedSiteNote, routeMovedListedSiteNote, routeMatchedListedSiteNote, routeEndOffListedSiteNote, routeEndOnListedSiteNote, routeWaypointOffListedSiteNote, routeWaypointOnListedSiteNote, listedSiteMissingRouteNote, listedSiteLinkedRouteNote, listedSiteMissingRouteEndNote, listedSiteLinkedRouteEndNote, listedSiteMissingRouteWaypointNote, listedSiteLinkedRouteWaypointNote, routeMissingWaypointNote, routePresentWaypointNote, routeMissingKindNote, routePresentKindNote, routeMissingElevationNote, missingLinkedSitePointNote, missingRouteProjectPlacementNote, routeMissingWorkspacePlacementNote, missingRouteDimensionNote, routeMissingWorkspaceDimensionNote, routeMissingWorkspaceSeedNote, missingRouteEditionNote, routeMissingWorkspaceEditionNote, missingRouteElevationNote, missingRouteKindNote, missingRouteSeedNote, markerRouteEndNote, markerSitePointNote, markerWaypointNote, routeSitePointEndNote, routeSitePointWaypointNote, routeSameEndsLeaveNote, routeWaypointEndNote, routePlacementElevationMatchNote, routeProjectMarkerNote, routeMissingMarkerProjectNote, routeMeasureProjectNote, routeMissingMeasureProjectNote, routePlacementElevationNote, measureMarkerNote, measureSitePointNote, measureWaypointMarkerNote, measureRouteEndsNote, measureRouteEndWaypointNote, measureRouteWaypointEndNote, measureRouteWaypointNote, measureSitePointWaypointNote, missingRouteVersionNote, routeMissingWorkspaceVersionNote, missingRouteWaypointNote, repeatedName, routeActionName, routeDimensionNote, routeKindSentence, routeMetadata, routeEditionNote, routeProposedHeightNote, routeSeedNote, routeSummary, routeVersionNote, shortestLengthSentence, writeRoutes, type SimulatedRoute } from "./routes";
import { approximateScenicColumns, clearScenicColumns, obstructedScenicColumns, scenicView } from "./scenic";
import { readBridgeClearance, writeBridgeClearance } from "./bridgeClearance";
import { readTunnelExcavation, writeTunnelExcavation } from "./tunnelExcavation";
import { readEarthworkView, writeEarthworkView } from "./earthworkView";
import { readFoundationLimit, writeFoundationLimit } from "./foundationLimit";
import { readPlacementOverride, writePlacementOverride } from "./placementOverride";
import { readSiteChoices, writeSiteChoices } from "./siteChoices";
import { acceptedAvoid, diversitySentence, emptySiteSentence, preferSite, rankSites, readSiteMoves, separateSites, linkedSiteChunk, linkedSitePoint, placeSites, visibleSiteIds, writeSiteMoves, type SitePoint } from "./sites";
import { catalogGroups, readHiddenGroups, writeHiddenGroups } from "./catalogGroups";
import type { CatalogGroup } from "./catalog";
import { readPanelLayout, writePanelLayout } from "./panelLayout";
import { readPlanningFixture, writePlanningFixture } from "./planningFixture";
import { readSelectedTool, writeSelectedTool } from "./selectedTool";
import { coverageSentence, extendSearch, type SearchMode } from "./searchScope";
import { discardedTransform, missingSchematicFile, outsidePlacement, readSchematicTransformRecord, writeSchematicTransform } from "./schematicTransform";
import { readWorkspace, viewMetadata, writeWorkspace } from "./workspace";
import { clampHorizontal, withinHorizontalWorld, withinVerticalWorld } from "./worldBounds";
import { readLayers, writeLayers, type LayerSettings } from "./layers";
import "./shell.css";

const iconProps = { size: 18, strokeWidth: 2, "aria-hidden": true as const };
const catalog = productionCatalog();

const tools = [
  { id: "explore", label: "Explore", icon: Compass, connected: true },
  { id: "markers", label: "Markers", icon: MapPin, connected: true },
  { id: "measure", label: "Measure", icon: Ruler, connected: true },
  { id: "build", label: "Build planning", icon: LayoutGrid, connected: true },
  { id: "foundation", label: "Foundation", icon: Blocks, connected: true },
  { id: "infrastructure", label: "Infrastructure", icon: Route, connected: true },
  { id: "terraforming", label: "Terraforming", icon: Mountain, connected: true },
  { id: "layers", label: "Layers", icon: Layers, connected: true },
] as const;

function CatalogGlyph({ id }: { id: string }) {
  const src = catalogIcon(id);
  if (!src) return null;
  return <img className="catalog-icon" src={src} alt="" />;
}

function formatExample(value: number | null): string {
  return value === null ? "—" : String(value);
}

const handWrittenLayer = [
  ["solid", "air"],
  ["unknown", "air"],
] as const;

function Terraforming() {
  const recommendation = recommendGroundY(specificationFootprint());
  const [showingAfter, setShowingAfter] = useState(() => readEarthworkView(window.localStorage));
  useEffect(() => {
    try {
      writeEarthworkView(window.localStorage, showingAfter);
    } catch {
      // The readout stays on screen when this browser cannot store it.
    }
  }, [showingAfter]);
  return (
    <div className="foundation-panel">
      <small>Synthetic fixture only. Not a world site.</small>
      <strong>Recommended ground Y {recommendation.groundY}. Placement Y {firstPlacementY(recommendation.groundY)}.</strong>
      <small>{virtualEarthworkSentence(showingAfter)}</small>
      <small>The virtual readout stays in this browser. The map is not changed.</small>
      <button type="button" onClick={() => setShowingAfter((current) => !current)}>
        {showingAfter ? "Show the original fixture" : "Show the virtual change"}
      </button>
    </div>
  );
}

function BuildPlanning({
  siteLimit,
  setSiteLimit,
  siteMoves,
  onShowSite,
  onMoveSite,
  onShowPlacement,
  onNotice,
  avoided,
  onAvoid,
  preferredId,
  onPrefer,
  requireSlope,
  onRequireSlope,
  onRestoreSites,
  onRestoreChoices,
  dimension,
}: {
  siteLimit: number | null;
  setSiteLimit: (value: number | null) => void;
  siteMoves: Readonly<Record<string, SitePoint>>;
  onShowSite: (x: number, z: number) => void;
  onMoveSite: (id: string) => void;
  onShowPlacement: (x: number, z: number) => void;
  onNotice: (message: string) => void;
  dimension: Dimension;
  avoided: readonly string[];
  onAvoid: (id: string, avoid: boolean) => void;
  preferredId: string | null;
  onPrefer: (id: string | null) => void;
  requireSlope: boolean;
  onRequireSlope: (required: boolean) => void;
  onRestoreSites: () => void;
  onRestoreChoices: () => void;
}) {
  const [siteLimitDraft, setSiteLimitDraft] = useState(siteLimit === null ? "" : String(siteLimit));
  const placed = placeSites(siteMoves);
  const ranked = rankSites(placed, siteLimit);
  const withoutLimit = separateSites(rankSites(placed, null), 16);
  const blocked = acceptedAvoid(avoided);
  const bothAvoided = blocked.includes("ground-66") && blocked.includes("ground-64");
  const limitRemovedAll = siteLimit !== null && withoutLimit.length > 0 && withoutLimit.every((site) => site.total > siteLimit);
  const separated = separateSites(ranked, 16);
  const rankedSites = preferSite(separated.filter((site) => !requireSlope && !acceptedAvoid(avoided).includes(site.id)), preferredId);
  const removedNearby = ranked.length - separated.length;
  const [storedPlanning] = useState(() => readPlanningFixture(window.localStorage));
  const [cells, setCells] = useState(storedPlanning.cells);
  const [storedRead] = useState(() => readSchematicTransformRecord(window.localStorage));
  const storedTransform = storedRead.transform;
  const [turns, setTurns] = useState(storedTransform.turns);
  const [evidence, setEvidence] = useState<ConstraintEvidence>(storedPlanning.evidence);
  const [searchMode, setSearchMode] = useState<SearchMode>(storedPlanning.searchMode);
  const [countUnknownAir, setCountUnknownAir] = useState(storedTransform.countUnknownAir);
  const [mirrorOn, setMirrorOn] = useState(storedTransform.mirrored);
  const [half, setHalf] = useState<HandHalf>(storedTransform.half);
  const [waterlogged, setWaterlogged] = useState(storedTransform.waterlogged);
  const [placement, setPlacement] = useState<HandPlacement>(storedTransform.placement);
  const [placeX, setPlaceX] = useState(String(storedTransform.placement.x));
  const [placeY, setPlaceY] = useState(String(storedTransform.placement.y));
  const [placeZ, setPlaceZ] = useState(String(storedTransform.placement.z));
  useEffect(() => {
    try {
      writeSchematicTransform(window.localStorage, { turns, placement, countUnknownAir, mirrored: mirrorOn, half, waterlogged });
    } catch {
      onNotice("This browser did not keep the hand-written transform.");
    }
  }, [turns, placement, countUnknownAir, mirrorOn, half, waterlogged]);
  useEffect(() => {
    try {
      writePlanningFixture(window.localStorage, { searchMode, evidence, cells });
    } catch {
      onNotice("This browser did not keep the planning fixture.");
    }
  }, [searchMode, evidence, cells]);
  const definedSearch = ["saved", "cell-c"];
  const searchStep = extendSearch(["saved"], definedSearch, searchMode);
  const covered = orientedFootprintCovered(cells, turns);
  const unresolved = unresolvedConstraints([
    { id: "flat-ground", evidence: "match" },
    { id: "clearance", evidence },
  ]);
  const mirrored = mirrorHorizontal(handWrittenLayer);
  const turnedSource = mirrorOn ? mirrored : handWrittenLayer;
  const basement = basementClearance(handWrittenLayer.flat(), countUnknownAir);

  return (
    <form className="foundation-panel" onSubmit={(event) => event.preventDefault()}>
      <small>Hand-written cells. Not a schematic file and not a generated Minecraft world.</small>
      <small>Search fixture. Not a world search.</small>
      <p>{searchMode === "fixed" ? "Fixed scope kept the saved cells." : "Viewport mode added the newly visible cell."} Added {searchStep.added.join(", ") || "none"}.</p>
      <small>{coverageSentence(searchStep.evaluated, definedSearch)}</small>
      <button type="button" onClick={() => setSearchMode((mode) => (mode === "fixed" ? "viewport" : "fixed"))}>
        Search mode {searchMode}
      </button>
      <small>The search mode, the clearance label, and the covered cells stay in this browser. They are not a world search.</small>
      <small>
        {rankedSites.length === 0 ? emptySiteSentence(limitRemovedAll, bothAvoided, requireSlope) : `${rankedSites.map((site) => `${site.id}: ${site.reason}`).join(". ")}. No suitability percentage.`}
      </small>
      {rankedSites.some((site) => site.x !== undefined && site.z !== undefined) ? (
        <small>
          {rankedSites.filter((site) => site.x !== undefined && site.z !== undefined).map((site) => `${site.id}. ${chunkLabel(site.x ?? 0, site.z ?? 0)}`).join(" ")}
        </small>
      ) : null}
      {rankedSites.filter((site) => site.x !== undefined && site.z !== undefined).map((site) => (
        <button
          key={site.id}
          type="button"
          onClick={() => onShowSite(site.x ?? 0, site.z ?? 0)}
        >
          Show {site.id}
        </button>
      ))}
      {rankedSites.filter((site) => site.x !== undefined && site.z !== undefined).map((site) => (
        <button key={`move-${site.id}`} type="button" onClick={() => onMoveSite(site.id)}>
          Move {site.id}
        </button>
      ))}
      {diversitySentence(rankedSites) ? <small>{diversitySentence(rankedSites)}</small> : null}
      {removedNearby > 0 ? <small>{removedNearby} nearby duplicate on this fixture was removed.</small> : null}
      <small>An avoided site leaves this list. A linked route stays.</small>
      <small>A preference changes the order. It is not a suitability percentage.</small>
      <small>These site choices stay in this browser. They are not a world search.</small>
      <label>
        <input
          type="checkbox"
          aria-label="Require classified slope"
          checked={requireSlope}
          onChange={(event) => onRequireSlope(event.target.checked)}
        />
        Require classified slope
      </label>
      <small>A classified slope is a must-have only when it is required. The fixture slope is unknown.</small>
      <button type="button" onClick={onRestoreSites}>Restore fixture positions</button>
      <button type="button" onClick={() => {
        setSiteLimitDraft("");
        onRestoreChoices();
      }}>Restore site choices</button>
      <small>A moved site stays in this browser. Restore returns the fixture positions.</small>
      <label>
        <input
          type="checkbox"
          aria-label="Prefer ground-64"
          checked={preferredId === "ground-64"}
          onChange={(event) => onPrefer(event.target.checked ? "ground-64" : null)}
        />
        Prefer ground-64
      </label>
      {(["ground-66", "ground-64"] as const).map((id) => (
        <label key={id}>
          <input
            type="checkbox"
            aria-label={`Avoid ${id}`}
            checked={acceptedAvoid(avoided).includes(id)}
            onChange={(event) => onAvoid(id, event.target.checked)}
          />
          Avoid {id}
        </label>
      ))}
      <label>
        Maximum site total
        <input
          aria-label="Maximum site total"
          inputMode="numeric"
          value={siteLimitDraft}
          onChange={(event) => setSiteLimitDraft(event.target.value)}
        />
      </label>
      <button
        type="button"
        onClick={() => {
          if (siteLimitDraft.trim() === "") {
            setSiteLimit(null);
            return;
          }
          if (!/^\d+$/.test(siteLimitDraft.trim())) return;
          setSiteLimit(Number(siteLimitDraft.trim()));
        }}
      >
        Apply site limit
      </button>
      <small>{covered ? "Full footprint is covered." : "Boundary is not covered."}</small>
      <small>This check is the hand-written fixture only. It is not a world search.</small>
      <label>
        Quarter turns
        <input
          aria-label="Quarter turns"
          inputMode="numeric"
          value={String(turns)}
          onChange={(event) => {
            if (/^[0-3]$/.test(event.target.value)) setTurns(Number(event.target.value));
          }}
        />
      </label>
      <div>
        {cells.map((row, y) => row.map((cell, x) => (
          <button
            key={`${x}-${y}`}
            type="button"
            aria-pressed={cell}
            onClick={() => setCells((current) => current.map((line, rowIndex) => (
              rowIndex === y ? line.map((value, column) => (column === x ? !value : value)) : line
            )))}
          >
            {cell ? "In" : "Out"}
          </button>
        )))}
      </div>
      <p>Unresolved: {unresolved.join(", ") || "none"}</p>
      <button type="button" onClick={() => setEvidence((current) => (current === "unknown" ? "match" : "unknown"))}>
        Clearance is {evidence}
      </button>
      <small>{turnedLayerSentence(turnedSource, turns)}</small>
      <small>{turnedCellSentence(turnedSource, turns, placement)}</small>
      <small>{layerLimitSentence(handWrittenLayer.flat().length)}</small>
      <small>{layerLimitSentence(9)}</small>
      <small>{facingSentence(turns, mirrorOn)}</small>
      <small>{hingeSentence(turns, mirrorOn)}</small>
      <small>{halfSentence(half)}</small>
      <small>{waterloggedSentence(waterlogged)}</small>
      <label>
        <input type="checkbox" aria-label="Half is top" checked={half === "top"} onChange={(event) => setHalf(event.target.checked ? "top" : "bottom")} />
        Half is top
      </label>
      <label>
        <input type="checkbox" aria-label="Waterlogged" checked={waterlogged} onChange={(event) => setWaterlogged(event.target.checked)} />
        Waterlogged
      </label>
      <small>Mirrored layer: {mirrored.map((row) => row.join(" ")).join(" / ")}. Not a schematic file.</small>
      <small>{mirrorOn ? "Mirror is on. The layer is mirrored, then turned." : "Mirror is off."}</small>
      <label>
        <input type="checkbox" aria-label="Mirror the layer" checked={mirrorOn} onChange={(event) => setMirrorOn(event.target.checked)} />
        Mirror the layer
      </label>
      <small>{basementSentence(basement)}</small>
      <button type="button" onClick={() => setCountUnknownAir((current) => !current)}>
        {countUnknownAir ? "Leave unknown air unknown" : "Count unknown air as clearance"}
      </button>
      <small>{missingSchematicFile}</small>
      {storedRead.discarded ? <small>{discardedTransform}</small> : null}
      {storedRead.outside ? <small>{outsidePlacement}</small> : null}
      {withinVerticalWorld(placement.y, dimension) ? null : <small>The saved placement height is outside this dimension. It was not moved.</small>}
      <small>{regionOffsetSentence()}</small>
      <small>{regionPositionSentence(placement)}</small>
      <small>{placementSentence(placement)}</small>
      <small>{suggestionSentence(placement)}</small>
      <button type="button" onClick={() => {
        const suggested = suggestedPlacement();
        setPlacement(suggested);
        setPlaceX(String(suggested.x));
        setPlaceY(String(suggested.y));
        setPlaceZ(String(suggested.z));
      }}>Use suggested placement</button>
      <label>Placement X<input aria-label="Placement X" inputMode="numeric" value={placeX} onChange={(event) => setPlaceX(event.target.value)} /></label>
      <label>Placement Y<input aria-label="Placement Y" inputMode="numeric" value={placeY} onChange={(event) => setPlaceY(event.target.value)} /></label>
      <label>Placement Z<input aria-label="Placement Z" inputMode="numeric" value={placeZ} onChange={(event) => setPlaceZ(event.target.value)} /></label>
      <button type="button" onClick={() => {
        const drafts = [placeX, placeY, placeZ];
        if (!drafts.every((value) => /^-?\d+$/.test(value.trim()))) {
          onNotice("Enter integer placement coordinates.");
          return;
        }
        const nextPlacement = { x: Number(placeX.trim()), y: Number(placeY.trim()), z: Number(placeZ.trim()) };
        if (!withinHorizontalWorld(nextPlacement.x, nextPlacement.z)) {
          onNotice("Those coordinates are outside the horizontal world.");
          return;
        }
        if (!withinVerticalWorld(nextPlacement.y, dimension)) {
          onNotice("That height is outside the vertical world.");
          return;
        }
        setPlacement(nextPlacement);
      }}>Apply placement</button>
      <button type="button" onClick={() => onShowPlacement(placement.x, placement.z)}>Show placement</button>
      <button type="button" onClick={() => {
        setTurns(0);
        setMirrorOn(false);
        setPlacement(defaultHandPlacement);
        setPlaceX("0");
        setPlaceY("0");
        setPlaceZ("0");
      }}>Reset placement</button>
      <small>Reset restores quarter turns, the mirror, and placement. It leaves the unknown-air choice, the half, and the waterlogged value.</small>
    </form>
  );
}

function mapMeasurementSentence(points: readonly { x: number; z: number }[], showCoordinates: boolean, placing = false): string | null {
  if (points.length < 2) return null;
  const from = points[0];
  const to = points[points.length - 1];
  const where = showCoordinates ? ` from ${from.x}, ${from.z} to ${to.x}, ${to.z}` : "";
  const middles = points.slice(1, -1);
  const bends = middles.length === 0
    ? ""
    : middles.length === 1
      ? showCoordinates ? ` Includes waypoint ${middles[0].x}, ${middles[0].z}.` : " Includes one waypoint."
      : showCoordinates
        ? ` Includes waypoints ${middles.map((point) => `${point.x}, ${point.z}`).join("; ")}.`
        : ` Includes ${middles.length} waypoints.`;
  const label = placing ? "Placing a measurement" : "Saved measurement";
  return `${label} on the map${where}.${bends} Horizontal. Not a path through the world.`;
}

function mapRoutesSentence(
  routes: readonly { id: string; name: string; fromX: number; fromZ: number; toX: number; toZ: number; waypointX?: number; waypointZ?: number; kind?: "road" | "bridge" | "tunnel" }[],
  showCoordinates: boolean,
): string | null {
  if (routes.length === 0) return null;
  const names = routes.map((route) => {
    const kind = route.kind ? `, ${route.kind}` : "";
    const where = showCoordinates ? `, ${route.fromX}, ${route.fromZ} to ${route.toX}, ${route.toZ}` : "";
    const bend = route.waypointX !== undefined && route.waypointZ !== undefined
      ? showCoordinates ? `, waypoint ${route.waypointX}, ${route.waypointZ}` : ", one waypoint"
      : "";
    return `${repeatedName(routes, route)}${kind}${where}${bend}`;
  }).join("; ");
  return `Saved routes on the map: ${names}. Horizontal. Not a built route.`;
}

function placingRouteSentence(
  line: readonly { x: number; z: number }[],
  name: string,
  kind: "road" | "bridge" | "tunnel" | undefined,
  showCoordinates: boolean,
): string | null {
  if (line.length < 2) return null;
  const from = line[0];
  const to = line[line.length - 1];
  const parts = [
    name.trim() || "Route",
    kind ?? "",
    showCoordinates ? `${from.x}, ${from.z} to ${to.x}, ${to.z}` : "",
    line.length === 3 ? (showCoordinates ? `waypoint ${line[1].x}, ${line[1].z}` : "one waypoint") : "",
  ].filter((part) => part !== "");
  return `Placing a route on the map: ${parts.join(", ")}. Horizontal. Not a built route.`;
}

function viewGroundSentence(
  ground: GroundGrid | null,
  showCoordinates: boolean,
  x: number,
  z: number,
): string {
  if (!ground) return "Ground elevation at this view is unsupported. Not a validated surface.";
  const sample = ground.samples.find((item) => Number(item.x) === x && Number(item.z) === z);
  if (!sample) return "Ground Y at this view is unknown. The density sample does not cover this column.";
  if (!showCoordinates) return "Ground Y is approximate. The number is hidden with the view coordinates. Not a validated surface.";
  return `Ground Y ${sample.y}. Approximate. Not a validated surface.`;
}

function cellSampleGroundSentence(
  cell: { x: string; z: string } | undefined,
  samples: readonly { x: string; z: string; y: string }[],
  viewX: number,
  viewZ: number,
  showCoordinates: boolean,
): string | null {
  if (!cell) return null;
  const originX = Number(cell.x);
  const originZ = Number(cell.z);
  if (originX === viewX && originZ === viewZ) return null;
  const y = samples.find((sample) => Number(sample.x) === originX && Number(sample.z) === originZ)?.y;
  if (y === undefined) return null;
  if (!showCoordinates) return "The picture uses a cell sample. Ground Y is approximate. Not this column. Not a validated surface.";
  return `The picture uses the cell sample at ${originX}, ${originZ}. Ground Y ${y}. Approximate. Not this column. Not a validated surface.`;
}

function snowyPlainsPlacementSentence(cell: { registryId: string } | undefined): string | null {
  if (cell?.registryId !== "snowy-plains") return null;
  return "Snowy plains has no temperature modifier. Snow was not added. It declares freeze_top_layer and trees_snowy. Those placements are not run. Not a validated surface.";
}

function frozenModifierSentence(cell: { registryId: string } | undefined): string | null {
  if (cell?.registryId !== "frozen-ocean" && cell?.registryId !== "deep-frozen-ocean") return null;
  return "The frozen modifier is on frozen ocean and deep frozen ocean. The density sample does not return ice. Not a validated surface.";
}

function surfaceRuleSentence(cell: { registryId: string } | undefined, version: string): string | null {
  if (cell?.registryId === "beach" && version === "1.21.11") {
    return "This beach cell names sand and sandstone in the 1.21.11 surface rule. That rule is not applied. Not a validated surface.";
  }
  if (cell?.registryId === "beach" && version === "26.3") {
    return "The 26.3 material rule does not name beach. The sampler was not changed. Not a validated surface.";
  }
  if (cell?.registryId === "river" && version === "1.21.11") {
    return "The 1.21.11 surface rule does not name river. The sampler was not changed. Not a validated surface.";
  }
  if (cell?.registryId === "river" && version === "26.3") {
    return "The 26.3 material rule does not name river. The sampler was not changed. Not a validated surface.";
  }
  return null;
}

function markerBiomeNoteSentence(
  markers: readonly { name: string; x: number; z: number }[],
  cells: readonly { x: string; z: string; registryId: string }[],
  step: number,
  version: string,
  lead: string,
  untouched: string,
): string | null {
  const parts = markers.flatMap((marker) => {
    const cell = cells.find((item) => {
      const originX = Number(item.x);
      const originZ = Number(item.z);
      return marker.x >= originX && marker.x < originX + step && marker.z >= originZ && marker.z < originZ + step;
    });
    const note = snowyPlainsPlacementSentence(cell) ?? frozenModifierSentence(cell) ?? surfaceRuleSentence(cell, version);
    if (!note) return [];
    return [`${marker.name}. ${note}`];
  });
  if (parts.length === 0) return null;
  return `${lead}: ${parts.join(" ")} ${untouched}`;
}

function cellExtentGroundSentence(
  cell: { x: string; z: string } | undefined,
  samples: readonly { x: string; z: string; y: string }[],
  viewX: number,
  viewZ: number,
): string | null {
  if (!cell) return null;
  const originX = Number(cell.x);
  const originZ = Number(cell.z);
  if (originX !== viewX || originZ !== viewZ) return null;
  const y = samples.find((sample) => Number(sample.x) === originX && Number(sample.z) === originZ)?.y;
  if (y === undefined) return null;
  return "The picture uses this column for the whole cell. Other columns in the cell stay unnamed. Not a validated surface.";
}

function markerCellSampleSentence(
  markers: readonly { name: string; x: number; z: number }[],
  cells: readonly { x: string; z: string }[],
  samples: readonly { x: string; z: string; y: string }[],
  step: number,
  showCoordinates: boolean,
): string | null {
  const parts = markers.flatMap((marker) => {
    if (samples.some((sample) => Number(sample.x) === marker.x && Number(sample.z) === marker.z)) return [];
    const cell = cells.find((item) => {
      const originX = Number(item.x);
      const originZ = Number(item.z);
      return marker.x >= originX && marker.x < originX + step && marker.z >= originZ && marker.z < originZ + step;
    });
    if (!cell) return [];
    const originX = Number(cell.x);
    const originZ = Number(cell.z);
    const y = samples.find((sample) => Number(sample.x) === originX && Number(sample.z) === originZ)?.y;
    if (y === undefined || (originX === marker.x && originZ === marker.z)) return [];
    const where = showCoordinates
      ? `the cell sample at ${originX}, ${originZ}. Ground Y ${y}. Approximate.`
      : "a cell sample. Ground Y is approximate.";
    return [`${marker.name} uses ${where} Not this marker.`];
  });
  if (parts.length === 0) return null;
  return `Marker cell: ${parts.join(" ")} Not a validated surface. The marker was not moved.`;
}

function planCellSampleSentence(
  points: readonly { label: string; x: number; z: number }[],
  cells: readonly { x: string; z: string }[],
  samples: readonly { x: string; z: string; y: string }[],
  step: number,
  showCoordinates: boolean,
  lead: string,
  untouched: string,
  aside = "Not this column.",
): string | null {
  const parts = points.flatMap((point) => {
    if (samples.some((sample) => Number(sample.x) === point.x && Number(sample.z) === point.z)) return [];
    const cell = cells.find((item) => {
      const originX = Number(item.x);
      const originZ = Number(item.z);
      return point.x >= originX && point.x < originX + step && point.z >= originZ && point.z < originZ + step;
    });
    if (!cell) return [];
    const originX = Number(cell.x);
    const originZ = Number(cell.z);
    const y = samples.find((sample) => Number(sample.x) === originX && Number(sample.z) === originZ)?.y;
    if (y === undefined || (originX === point.x && originZ === point.z)) return [];
    const where = showCoordinates
      ? `the cell sample at ${originX}, ${originZ}. Ground Y ${y}. Approximate.`
      : "a cell sample. Ground Y is approximate.";
    return [`${point.label} uses ${where} ${aside}`];
  });
  if (parts.length === 0) return null;
  return `${lead}: ${parts.join(" ")} Not a validated surface. ${untouched}`;
}

function exactColumnGroundY(
  point: { x: number; z: number },
  samples: readonly { x: string; z: string; y: string }[],
): string | undefined {
  return samples.find((sample) => Number(sample.x) === point.x && Number(sample.z) === point.z)?.y;
}

function markerGroundSentence(
  markers: readonly { name: string; x: number; z: number }[],
  samples: readonly { x: string; z: string; y: string }[],
  showCoordinates: boolean,
): string | null {
  const parts = markers.flatMap((marker) => {
    const y = exactColumnGroundY(marker, samples);
    if (y === undefined) return [];
    const height = showCoordinates ? `ground Y ${y}. Approximate.` : "ground Y is approximate.";
    return [`${marker.name}, ${height}`];
  });
  if (parts.length === 0) return null;
  return `Marker ground: ${parts.join(" ")} Not a validated surface. The marker was not moved.`;
}

function placingMarkerGroundSentence(
  point: { x: number; z: number },
  samples: readonly { x: string; z: string; y: string }[],
  showCoordinates: boolean,
): string | null {
  const y = exactColumnGroundY(point, samples);
  if (y === undefined) return null;
  const height = showCoordinates ? `Ground Y ${y}. Approximate.` : "Ground Y is approximate.";
  return `Placing marker ground: ${height} Not a validated surface. Not a generated location.`;
}

function placingMarkerSentence(
  name: string,
  color: MarkerColor,
  point: { x: number; z: number },
  showCoordinates: boolean,
): string {
  const label = name.trim() || "Marker";
  const where = showCoordinates ? `, ${point.x}, ${point.z}` : "";
  return `Placing a marker on the map: ${label}, ${markerColorLabel(color)}${where}. Simulated. Not a generated location.`;
}

function savedMarkersSentence(markers: readonly { name: string; color?: MarkerColor }[]): string {
  const names = markers.map((marker) => marker.color ? `${marker.name}, ${markerColorLabel(marker.color)}` : marker.name);
  const separator = markers.some((marker) => marker.color) ? "; " : ", ";
  return `Saved markers: ${names.join(separator)}. Simulated.`;
}

function samePlan(left: readonly { x: number; z: number }[], right: readonly { x: number; z: number }[]): boolean {
  return left.length === right.length && left.every((point, index) => point.x === right[index].x && point.z === right[index].z);
}

function labeledPlanPoints(points: readonly { x: number; z: number }[], name: string): { label: string; x: number; z: number }[] {
  if (points.length < 2) return [];
  const middles = points.slice(1, -1);
  const labeled = [{ label: `${name} start`, x: points[0].x, z: points[0].z }];
  middles.forEach((point, index) => {
    const waypoint = middles.length === 1 ? "waypoint" : `waypoint ${index + 1}`;
    labeled.push({ label: `${name} ${waypoint}`, x: point.x, z: point.z });
  });
  labeled.push({ label: `${name} end`, x: points[points.length - 1].x, z: points[points.length - 1].z });
  return labeled;
}

function savedPlan(measure: { fromX: number; fromZ: number; toX: number; toZ: number; waypointX?: number; waypointZ?: number; waypoints?: { x: number; z: number }[] }): { x: number; z: number }[] {
  const points = [{ x: measure.fromX, z: measure.fromZ }];
  if (measure.waypoints && measure.waypoints.length >= 2) points.push(...measure.waypoints);
  else if (measure.waypointX !== undefined && measure.waypointZ !== undefined) points.push({ x: measure.waypointX, z: measure.waypointZ });
  points.push({ x: measure.toX, z: measure.toZ });
  return points;
}

function integerPoint(x: string, z: string): { x: number; z: number } | null {
  if (!/^-?\d+$/.test(x.trim()) || !/^-?\d+$/.test(z.trim())) return null;
  const point = { x: Number(x.trim()), z: Number(z.trim()) };
  return withinHorizontalWorld(point.x, point.z) ? point : null;
}

function planSegments(
  points: readonly { x: number; z: number }[],
  view: { x: number; z: number; zoom: number },
  keyPrefix: string,
  kind?: "road" | "bridge" | "tunnel" | "draft" | "measure",
) {
  const nodes: ReactElement[] = [];
  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    const x1 = ((from.x - view.x) * view.zoom) / 16;
    const z1 = ((from.z - view.z) * view.zoom) / 16;
    const x2 = ((to.x - view.x) * view.zoom) / 16;
    const z2 = ((to.z - view.z) * view.zoom) / 16;
    const length = Math.hypot(x2 - x1, z2 - z1);
    if (length === 0) continue;
    const angle = (Math.atan2(z2 - z1, x2 - x1) * 180) / Math.PI;
    nodes.push(
      <span
        key={`${keyPrefix}-${index}`}
        className={kind === "draft" ? "plan-segment draft" : `plan-segment${kind ? ` ${kind}` : ""}`}
        data-kind={kind && kind !== "draft" ? kind : undefined}
        aria-hidden="true"
        style={{
          left: `calc(50% + ${x1}px)`,
          top: `calc(50% + ${z1}px)`,
          width: `${length}px`,
          transform: `rotate(${angle}deg)`,
        }}
      />,
    );
  }
  return nodes;
}

export function App() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const accountDialogRef = useRef<HTMLDialogElement>(null);
  const projectsDialogRef = useRef<HTMLDialogElement>(null);
  const helpDialogRef = useRef<HTMLDialogElement>(null);
  const markerDialogRef = useRef<HTMLDialogElement>(null);
  const routeDialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLElement>(null);
  const mapCameraRef = useRef<MapCameraHandle>(null);
  const dragRef = useRef<{ id: number; x: number; y: number; originX: number; originZ: number } | null>(null);
  const cancelLoad = useRef<(() => void) | null>(null);
  const [loadingSample, setLoadingSample] = useState(false);
  const searchFieldId = useId();
  const [themeId, setThemeId] = useState<ThemeId>(() => readWorkspace(window.localStorage).themeId);
  const [seed, setSeed] = useState(() => readWorkspace(window.localStorage).seed);
  const [dimension, setDimension] = useState<Dimension>(() => readWorkspace(window.localStorage).dimension);
  const [tool, setTool] = useState<(typeof tools)[number]["id"]>(() => readSelectedTool(window.localStorage));
  const [storedPanels] = useState(() => readPanelLayout(window.localStorage));
  const [leftClosed, setLeftClosed] = useState(storedPanels.toolsClosed);
  const [rightClosed, setRightClosed] = useState(storedPanels.searchClosed);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState<CatalogEntry | null>(
    catalog.find((entry) => entry.id === "village") ?? null,
  );
  const [exampleIndex, setExampleIndex] = useState(0);
  const [jumpX, setJumpX] = useState("");
  const [jumpZ, setJumpZ] = useState("");
  const [notice, setNotice] = useState("");
  const [pictureStopped, setPictureStopped] = useState(false);
  const pictureStoppedNotice = "The map picture stopped. Saved work stays in this browser.";
  const statusText = pictureStopped ? pictureStoppedNotice : notice;
  const [view, setView] = useState(() => {
    const stored = readWorkspace(window.localStorage);
    return { x: stored.viewX, z: stored.viewZ, zoom: stored.zoom };
  });
  const [edition, setEdition] = useState<"Java" | "Bedrock">(() => readWorkspace(window.localStorage).edition);
  const [versionLabel, setVersionLabel] = useState(() => readWorkspace(window.localStorage).versionLabel);
  const [generation, setGeneration] = useState<{ seed: string } | null>(null);
  const [prediction, setPrediction] = useState<BiomeGrid | null>(null);
  const [ground, setGround] = useState<GroundGrid | null>(null);
  const [experimental, setExperimental] = useState<ExperimentalColumn[] | null>(null);
  const [experimentalProgress, setExperimentalProgress] = useState<string | null>(null);
  const [mapAspect, setMapAspect] = useState(1);
  const [terrainFrame, setTerrainFrame] = useState<TerrainFrame | null>(null);
  const [coverage, setCoverage] = useState<TerrainCoverage | null>(null);
  const [heldColumns, setHeldColumns] = useState<RetainedColumn[]>([]);
  const [markers, setMarkers] = useState<SimulatedMarker[]>(() => readMarkers(window.localStorage));
  const [markerName, setMarkerName] = useState("Camp");
  const [markerColor, setMarkerColor] = useState<MarkerColor>("white");
  const [markerDraft, setMarkerDraft] = useState<{ x: number; z: number } | null>(null);
  const [markerProjectId, setMarkerProjectId] = useState("");
  const [editingMarkerId, setEditingMarkerId] = useState<string | null>(null);
  const [savedMeasure] = useState(() => readMeasure(window.localStorage));
  const [measureFromX, setMeasureFromX] = useState(savedMeasure ? String(savedMeasure.fromX) : "0");
  const [measureFromZ, setMeasureFromZ] = useState(savedMeasure ? String(savedMeasure.fromZ) : "0");
  const [measureToX, setMeasureToX] = useState(savedMeasure ? String(savedMeasure.toX) : "3");
  const [measureToZ, setMeasureToZ] = useState(savedMeasure ? String(savedMeasure.toZ) : "4");
  const [measureWayX, setMeasureWayX] = useState(savedMeasure?.waypointX === undefined ? "" : String(savedMeasure.waypointX));
  const [measureWayZ, setMeasureWayZ] = useState(savedMeasure?.waypointZ === undefined ? "" : String(savedMeasure.waypointZ));
  const [distance, setDistance] = useState<number | null>(savedMeasure ? measuredLength(savedMeasure) : null);
  const [savedMeasurePoints, setSavedMeasurePoints] = useState<{ x: number; z: number }[]>(() => savedMeasure ? savedPlan(savedMeasure) : []);
  const [measureEnds, setMeasureEnds] = useState<Pick<SavedMeasure, "fromX" | "fromZ" | "toX" | "toZ"> | null>(
    savedMeasure ? { fromX: savedMeasure.fromX, fromZ: savedMeasure.fromZ, toX: savedMeasure.toX, toZ: savedMeasure.toZ } : null,
  );
  const [measureExtras, setMeasureExtras] = useState<{ x: number; z: number }[]>(
    savedMeasure?.waypoints && savedMeasure.waypoints.length >= 2 ? savedMeasure.waypoints.slice(1) : [],
  );
  const [measureArm, setMeasureArm] = useState<"from" | "to">("from");
  const measureDraftRef = useRef({
    wayX: savedMeasure?.waypointX === undefined ? "" : String(savedMeasure.waypointX),
    wayZ: savedMeasure?.waypointZ === undefined ? "" : String(savedMeasure.waypointZ),
    extras: savedMeasure?.waypoints && savedMeasure.waypoints.length >= 2 ? savedMeasure.waypoints.slice(1) : [] as { x: number; z: number }[],
    arm: "from" as "from" | "to",
  });
  const [measureWaypointTotal, setMeasureWaypointTotal] = useState(savedMeasure ? measureWaypointCount(savedMeasure) : 0);
  const [measureSavedWaypoint, setMeasureSavedWaypoint] = useState<{ x: number; z: number } | null>(
    savedMeasure?.waypointX !== undefined && savedMeasure.waypointZ !== undefined
      ? { x: savedMeasure.waypointX, z: savedMeasure.waypointZ }
      : null,
  );
  const [measurePointNote, setMeasurePointNote] = useState<string | null>(savedMeasure ? measureSamePoint(savedMeasure) : null);
  const [measureSeed, setMeasureSeed] = useState<string | undefined>(savedMeasure?.seed);
  const [measureEdition, setMeasureEdition] = useState(savedMeasure?.edition);
  const [measureVersion, setMeasureVersion] = useState(savedMeasure?.versionLabel);
  const [measureDimension, setMeasureDimension] = useState(savedMeasure?.dimension);
  const [measureSpan, setMeasureSpan] = useState<string | null>(savedMeasure ? measuredSpan(savedMeasure) : null);
  const [measureProposedDraft, setMeasureProposedDraft] = useState(savedMeasure?.proposedY === undefined ? "" : String(savedMeasure.proposedY));
  const [measureProposed, setMeasureProposed] = useState<number | undefined>(savedMeasure?.proposedY);
  const [measureProjectId, setMeasureProjectId] = useState(savedMeasure?.linkedProjectId ?? "");
  const [measureSavedLink, setMeasureSavedLink] = useState<Pick<SavedMeasure, "linkedProjectId" | "linkedProjectPlacementY"> | null>(
    savedMeasure?.linkedProjectId
      ? { linkedProjectId: savedMeasure.linkedProjectId, linkedProjectPlacementY: savedMeasure.linkedProjectPlacementY ?? null }
      : null,
  );
  const [routes, setRoutes] = useState<SimulatedRoute[]>(() => readRoutes(window.localStorage));
  const [routeName, setRouteName] = useState("Path");
  const [routeFromX, setRouteFromX] = useState("0");
  const [routeFromZ, setRouteFromZ] = useState("0");
  const [routeWayX, setRouteWayX] = useState("");
  const [routeWayZ, setRouteWayZ] = useState("");
  const [routeToX, setRouteToX] = useState("3");
  const [routeToZ, setRouteToZ] = useState("0");
  const [routeLink, setRouteLink] = useState("");
  const [routeProjectId, setRouteProjectId] = useState("");
  const [routeKind, setRouteKind] = useState("");
  const [routeProposedY, setRouteProposedY] = useState("");
  const [storedBridgeClearance] = useState(() => readBridgeClearance(window.localStorage));
  const [bridgeClearance, setBridgeClearance] = useState<number | null>(storedBridgeClearance);
  const [bridgeClearanceDraft, setBridgeClearanceDraft] = useState(storedBridgeClearance === null ? "" : String(storedBridgeClearance));
  const [storedTunnelExcavation] = useState(() => readTunnelExcavation(window.localStorage));
  const [tunnelExcavation, setTunnelExcavation] = useState<number | null>(storedTunnelExcavation);
  const [tunnelExcavationDraft, setTunnelExcavationDraft] = useState(storedTunnelExcavation === null ? "" : String(storedTunnelExcavation));
  const [editingRouteId, setEditingRouteId] = useState<string | null>(null);
  const [routeDraft, setRouteDraft] = useState<{ fromX: number; fromZ: number; toX: number; toZ: number } | null>(null);
  const [routeDialogKind, setRouteDialogKind] = useState("");
  const routePickRef = useRef<{ arm: "from" | "to"; fromX: number; fromZ: number }>({ arm: "from", fromX: 0, fromZ: 0 });
  const [layers, setLayers] = useState<LayerSettings>(() => readLayers(window.localStorage));
  const [hiddenGroups, setHiddenGroups] = useState<CatalogGroup[]>(() => readHiddenGroups(window.localStorage));
  const [storedSiteChoices] = useState(() => readSiteChoices(window.localStorage));
  const [siteLimit, setSiteLimit] = useState<number | null>(storedSiteChoices.limit);
  const [avoided, setAvoided] = useState<string[]>(storedSiteChoices.avoided);
  const [preferredId, setPreferredId] = useState<string | null>(storedSiteChoices.preferredId);
  const [requireSlope, setRequireSlope] = useState(storedSiteChoices.requireClassifiedSlope);
  const [siteMoves, setSiteMoves] = useState<Record<string, SitePoint>>(() => readSiteMoves(window.localStorage));
  const [account, setAccount] = useState<LocalAccount | null>(() => readAccount(window.localStorage));
  const [outbox, setOutbox] = useState<LocalMessage[]>(() => readOutbox(window.localStorage));
  const [accountName, setAccountName] = useState("Ada");
  const [accountEmail, setAccountEmail] = useState("ada@example.com");
  const [accountAge, setAccountAge] = useState("16");
  const [parentalConsent, setParentalConsent] = useState(false);
  const [projects, setProjects] = useState<LocalProject[]>(() => readProjects(window.localStorage));
  const [projectName, setProjectName] = useState("Local project");
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const footprint = specificationFootprint();
  const recommendation = recommendGroundY(footprint);
  const recommendedPlacement = firstPlacementY(recommendation.groundY);
  const [storedPlacementOverride] = useState(() => readPlacementOverride(window.localStorage));
  const [placementOverride, setPlacementOverride] = useState<number | null>(storedPlacementOverride);
  const [placementDraft, setPlacementDraft] = useState(String(storedPlacementOverride ?? recommendedPlacement));
  const [storedFoundationLimit] = useState(() => readFoundationLimit(window.localStorage));
  const [cutFillLimit, setCutFillLimit] = useState<number | null>(storedFoundationLimit);
  const [cutFillLimitDraft, setCutFillLimitDraft] = useState(storedFoundationLimit === null ? "" : String(storedFoundationLimit));
  const recommendedVolumes = terrainCutFill(footprint, recommendation.groundY);
  const recommendationAllowed = withinCutFillLimit(recommendedVolumes, cutFillLimit);
  const placementY = placementOverride ?? (recommendationAllowed ? recommendedPlacement : null);
  const foundationVolumes = placementY === null ? null : terrainCutFillForPlacement(footprint, placementY);

  const theme = themes.find((item) => item.id === themeId) ?? themes[1];
  const matches = useMemo(() => searchCatalog(catalog, dimension, query), [dimension, query]);
  const showingExamples = selection?.id === "village" && dimension === "Overworld";
  const example = showingExamples ? villageExamples[exampleIndex] : null;

  useEffect(() => {
    try {
      writeBridgeClearance(window.localStorage, bridgeClearance);
    } catch {
      setNotice("This browser did not keep the proposed clearance.");
    }
  }, [bridgeClearance]);

  useEffect(() => {
    try {
      writeTunnelExcavation(window.localStorage, tunnelExcavation);
    } catch {
      setNotice("This browser did not keep the proposed excavation.");
    }
  }, [tunnelExcavation]);

  useEffect(() => {
    try {
      writeSelectedTool(window.localStorage, tool);
    } catch {
      setNotice("This browser did not keep the open tool.");
    }
  }, [tool]);

  useEffect(() => {
    try {
      writePanelLayout(window.localStorage, { toolsClosed: leftClosed, searchClosed: rightClosed });
    } catch {
      setNotice("This browser did not keep the panel layout.");
    }
  }, [leftClosed, rightClosed]);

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
    try {
      writeFoundationLimit(window.localStorage, cutFillLimit);
    } catch {
      setNotice("This browser did not keep the cut plus fill limit.");
    }
  }, [cutFillLimit]);

  useEffect(() => {
    try {
      writePlacementOverride(window.localStorage, placementOverride);
    } catch {
      setNotice("This browser did not keep the applied elevation.");
    }
  }, [placementOverride]);

  useEffect(() => {
    try {
      writeSiteChoices(window.localStorage, { limit: siteLimit, avoided, preferredId, requireClassifiedSlope: requireSlope });
    } catch {
      setNotice("This browser did not keep the site choices.");
    }
  }, [siteLimit, avoided, preferredId, requireSlope]);

  useEffect(() => {
    try {
      writeSiteMoves(window.localStorage, siteMoves);
    } catch {
      setNotice("This browser did not keep the moved site.");
    }
  }, [siteMoves]);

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

  useEffect(() => {
    if (!generation) return undefined;
    const version = libraryVersion(versionLabel);
    const nextDimension = dimensionId(dimension);
    if (edition !== "Java" || !version || !nextDimension) {
      setPrediction(null);
      setGround(null);
      setExperimental(null);
      setExperimentalProgress(null);
      setLoadingSample(false);
      setNotice("This selection is unsupported by the local biome adapter.");
      return undefined;
    }
    const closeTerrain = version === "26.3" && nextDimension === "overworld";
    const framed = closeTerrain ? terrainViewFor(view.x, view.z, mapAspect, view.zoom) : null;
    const step = framed ? framed.biome.step : sampleStep(view.zoom);
    const query = framed
      ? boundedBiomeGridQuery({
        version,
        seed: generation.seed,
        dimension: nextDimension,
        originX: framed.biome.originX,
        originZ: framed.biome.originZ,
        columns: framed.biome.columns,
        rows: framed.biome.rows,
        step: framed.biome.step,
      })
      : biomeGridQuery({
        version,
        seed: generation.seed,
        dimension: nextDimension,
        x: view.x,
        z: view.z,
        zoom: view.zoom,
      });
    const controller = new AbortController();
    let stopped = false;
    setLoadingSample(true);
    if (!closeTerrain) {
      setExperimental(null);
      setExperimentalProgress(null);
      setTerrainFrame(null);
      setCoverage(null);
      setHeldColumns([]);
    } else {
      const scope = { version, dimension: nextDimension, seed: generation.seed };
      setTerrainFrame(framed?.frame ?? null);
      setCoverage(framed?.coverage ?? null);
      if (experimentalCacheScope() !== experimentalScopeKey(scope)) {
        clearExperimentalCache();
        setExperimental(null);
        setExperimentalProgress(null);
        setHeldColumns([]);
      } else {
        setHeldColumns(cachedTerrain(scope).map((entry) => ({ ...entry.column, step: entry.footprint })));
      }
    }
    const timer = window.setTimeout(() => {
      if (stopped) return;
      Promise.all([
        loadBiomeGrid(query, { version, seed: generation.seed, dimension: nextDimension, step }, controller.signal),
        nextDimension === "overworld"
          ? loadGroundGrid(query, controller.signal).catch(() => null)
          : Promise.resolve(null),
      ])
        .then(async ([grid, groundGrid]) => {
          if (stopped) return;
          setPrediction(grid);
          setGround(groundGrid);
          if (framed) {
            const scope = { version, dimension: nextDimension, seed: generation.seed };
            const biomeByCell = new Map(grid.cells.map((cell) => [`${cell.x}:${cell.z}`, cell.registryId]));
            const requests = visibleExperimentalColumns(coverageLattice(framed.coverage).map((point) => {
              const biomeX = Math.floor(point.x / framed.biome.step) * framed.biome.step;
              const biomeZ = Math.floor(point.z / framed.biome.step) * framed.biome.step;
              return {
                x: String(point.x),
                z: String(point.z),
                registryId: biomeByCell.get(`${biomeX}:${biomeZ}`) ?? "unknown",
              };
            }), view.x, view.z);
            try {
              await sampleVisibleTerrain(
                scope,
                requests,
                framed.coverage.step,
                controller.signal,
                (update) => {
                  if (stopped || controller.signal.aborted) return;
                  setExperimental(update.ready);
                  setHeldColumns(cachedTerrain(scope).map((entry) => ({ ...entry.column, step: entry.footprint })));
                  setExperimentalProgress(experimentalProgressLabel(update));
                },
              );
            } catch {
              if (stopped) return;
            }
          } else if (!stopped) {
            setExperimental(null);
            setExperimentalProgress(null);
          }
          if (!stopped) {
            setLoadingSample(false);
            setNotice("");
          }
        })
        .catch((error: unknown) => {
          if (stopped || controller.signal.aborted) return;
          setPrediction(null);
          setGround(null);
          setExperimental(null);
          setExperimentalProgress(null);
          setLoadingSample(false);
          setNotice(error instanceof Error ? error.message : "The local biome adapter is not running.");
        });
    }, 200);
    cancelLoad.current = () => {
      stopped = true;
      controller.abort();
      window.clearTimeout(timer);
      setLoadingSample(false);
      setNotice("Generation cancelled. The previous sample stays.");
    };
    return () => {
      stopped = true;
      cancelLoad.current = null;
      controller.abort();
      window.clearTimeout(timer);
      setLoadingSample(false);
    };
  }, [generation, edition, versionLabel, dimension, view.x, view.z, view.zoom, mapAspect]);

  function requestGeneration() {
    if (edition !== "Java") {
      setGeneration(null);
      setPrediction(null);
      setGround(null);
      setExperimental(null);
      setExperimentalProgress(null);
      notify("Bedrock generation is unsupported.");
      return;
    }
    const version = libraryVersion(versionLabel);
    if (!version) {
      setGeneration(null);
      setPrediction(null);
      setGround(null);
      setExperimental(null);
      setExperimentalProgress(null);
      notify("This Minecraft version is not implemented.");
      return;
    }
    const seedText = signedSeed(seed.trim());
    if (!seedText) {
      notify("A seed is a decimal string.");
      return;
    }
    setNotice("Loading predicted biomes.");
    setGeneration({ seed: seedText });
  }

  const tiles = useMemo<MapTile[] | null>(() => {
    if (!prediction) return null;
    const component = groundComponent(ground?.samples ?? null);
    if (coverage && terrainFrame && versionLabel === "26.3" && dimension === "Overworld" && edition === "Java") {
      const attached = attachGround(prediction.cells, component);
      const display = terrainTilesForCoverage({
        coverage,
        ready: experimental ?? [],
        held: heldColumns,
        fallback: attached.map((cell) => ({
          x: cell.x,
          z: cell.z,
          step: prediction.step,
          groundY: cell.groundY,
          color: cell.color,
          registryId: cell.registryId,
        })),
      });
      return display.map((tile) => ({
        column: 0,
        row: 0,
        blockX: tile.blockX,
        blockZ: tile.blockZ,
        step: tile.step,
        color: tile.color,
        registryId: tile.registryId,
        groundY: tile.groundY,
        waterY: tile.waterY,
        surface: tile.surface,
        experimental: tile.experimental,
      }));
    }
    return overlayExperimental(attachGround(prediction.cells, component), experimental).map((cell, index) => ({
      column: index % GRID_COLUMNS,
      row: Math.floor(index / GRID_COLUMNS),
      color: Number.parseInt(cell.color, 16),
      registryId: cell.registryId,
      groundY: cell.displayGroundY === null ? null : Number(cell.displayGroundY),
      waterY: cell.waterY === null ? null : Number(cell.waterY),
      surface: cell.surface,
      experimental: cell.experimental,
    }));
  }, [prediction, ground, experimental, coverage, terrainFrame, heldColumns, versionLabel, dimension, edition]);

  const centerBiome = prediction?.cells.find((cell) => {
    const x = Number(cell.x);
    const z = Number(cell.z);
    return view.x >= x && view.x < x + prediction.step && view.z >= z && view.z < z + prediction.step;
  });
  const sampleSpacing = coverage?.step ?? experimentalSampleStep(view.zoom);
  const centerExperimental = experimental?.find((column) => {
    const x = Number(column.x);
    const z = Number(column.z);
    return view.x >= x && view.x < x + sampleSpacing && view.z >= z && view.z < z + sampleSpacing;
  });

  function changeDimension(next: Dimension) {
    setDimension(next);
    const biome = catalog.find((entry) => entry.group === "Biomes" && entry.dimensions.includes(next));
    setSelection(biome ?? null);
    setExampleIndex(0);
  }

  function activateFirstMatch() {
    const first = matches[0];
    if (!first) {
      notify("No catalog match.");
      return;
    }
    chooseCatalog(first.entry);
  }

  function goToCoordinates() {
    if (!/^-?\d+$/.test(jumpX.trim()) || !/^-?\d+$/.test(jumpZ.trim())) {
      notify("Enter valid integer X and Z coordinates.");
      return;
    }
    const nextX = Number(jumpX.trim());
    const nextZ = Number(jumpZ.trim());
    if (!withinHorizontalWorld(nextX, nextZ)) {
      notify("Those coordinates are outside the horizontal world.");
      return;
    }
    if (view.x === nextX && view.z === nextZ) {
      notify(prediction ? "View is already there. Predicted biomes are approximate." : "Simulated view is already there.");
      return;
    }
    setView((current) => ({ ...current, x: nextX, z: nextZ }));
    notify(prediction ? "View moved. Predicted biomes are approximate." : "Simulated view moved. Not a generated Minecraft location.");
  }

  function changeZoom(direction: 1 | -1) {
    if (pictureStopped) return;
    const steps = edition === "Java" && versionLabel === "26.3" && dimension === "Overworld" ? [...EXPERIMENTAL_ZOOM_LADDER] : [1, 2, 4, 8];
    const index = Math.max(0, steps.indexOf(view.zoom));
    const nextIndex = Math.min(steps.length - 1, Math.max(0, index + direction));
    if (nextIndex === index) {
      const kind = prediction ? "Sample" : "Simulated";
      notify(`${kind} zoom stays at ${steps[index]}×.`);
      return;
    }
    if (!prediction) mapCameraRef.current?.zoomBy(direction === 1 ? 1.4 : 1 / 1.4);
    setView((current) => ({ ...current, zoom: steps[nextIndex] }));
  }

  function updateLayers(next: LayerSettings) {
    setLayers(next);
    try {
      writeLayers(window.localStorage, next);
    } catch {
      notify("This browser did not keep the layer settings.");
    }
  }

  function saveWorkspace() {
    const savedSeed = signedSeed(seed.trim());
    if (!savedSeed) {
      notify("A seed is a decimal string.");
      return;
    }
    try {
      writeWorkspace(window.localStorage, {
        themeId,
        seed: savedSeed,
        edition,
        versionLabel,
        dimension,
        viewX: view.x,
        viewZ: view.z,
        zoom: view.zoom,
      });
      notify("Saved in this browser. It is not synced.");
    } catch {
      notify("This browser did not keep the workspace.");
    }
  }

  function mapPoint(event: { clientX: number; clientY: number }): { x: number; z: number } {
    const rect = mapRef.current?.getBoundingClientRect();
    const centerX = rect ? rect.left + rect.width / 2 : 0;
    const centerY = rect ? rect.top + rect.height / 2 : 0;
    const blocksPerPixel = 16 / view.zoom;
    return {
      x: clampHorizontal(view.x + Math.round((event.clientX - centerX) * blocksPerPixel)),
      z: clampHorizontal(view.z + Math.round((event.clientY - centerY) * blocksPerPixel)),
    };
  }

  function showMarkerDialog() {
    const dialog = markerDialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeMarkerDialog() {
    const dialog = markerDialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    dialog.removeAttribute("open");
    setMarkerDraft(null);
  }

  function openMarkerDialog(point: { x: number; z: number }, existing?: SimulatedMarker) {
    setMarkerDraft({ x: point.x, z: point.z });
    setEditingMarkerId(existing?.id ?? null);
    setMarkerName(existing?.name ?? "Camp");
    setMarkerColor(existing?.color ?? "white");
    if (existing) setMarkerProjectId(existing.linkedProjectId ?? "");
    showMarkerDialog();
  }

  function markerBiomeLabel(x: number, z: number): string {
    if (!prediction) return "unknown";
    const cell = prediction.cells.find((item) => {
      const originX = Number(item.x);
      const originZ = Number(item.z);
      return x >= originX && x < originX + prediction.step && z >= originZ && z < originZ + prediction.step;
    });
    if (!cell) return "unknown";
    const name = cell.registryId.startsWith("minecraft:") ? cell.registryId.slice("minecraft:".length) : cell.registryId;
    const notes = [
      snowyPlainsPlacementSentence(cell),
      frozenModifierSentence(cell),
      surfaceRuleSentence(cell, prediction.versionLabel),
    ].filter((note) => note !== null);
    const base = `${name}. Predicted, approximate.`;
    return notes.length === 0 ? base : `${base} ${notes.join(" ")}`;
  }

  function markerHeightLabel(x: number, z: number): string {
    const sample = ground?.samples.find((item) => Number(item.x) === x && Number(item.z) === z);
    return sample ? `${sample.y}. Approximate.` : "unknown";
  }

  function commitMarker(event: FormEvent) {
    event.preventDefault();
    const existing = editingMarkerId ? markers.find((marker) => marker.id === editingMarkerId) : undefined;
    const point = existing ?? markerDraft;
    if (!point) return;
    const name = markerName.trim() || "Marker";
    const markerNameError = storedNameError(name);
    if (markerNameError) {
      notify(markerNameError);
      return;
    }
    const markerSeed = signedSeed(seed.trim());
    const linkedProject = projects.find((project) => project.id === markerProjectId);
    const projectLink = markerProjectId === ""
      ? {}
      : linkedProject
        ? { linkedProjectId: linkedProject.id, linkedProjectPlacementY: linkedProject.placementY ?? null }
        : { linkedProjectId: markerProjectId, linkedProjectPlacementY: existing?.linkedProjectPlacementY ?? null };
    const next = editingMarkerId
      ? replaceMarker(markers, { id: editingMarkerId, name, x: point.x, z: point.z, color: markerColor, ...projectLink, origin: "simulated" })
      : [
        ...markers,
        {
          id: crypto.randomUUID(),
          name,
          x: point.x,
          z: point.z,
          color: markerColor,
          dimension,
          ...(markerSeed ? { seed: markerSeed } : {}),
          edition,
          versionLabel,
          ...projectLink,
          origin: "simulated" as const,
        },
      ];
    setMarkers(next);
    setEditingMarkerId(null);
    setMarkerDraft(null);
    try {
      writeMarkers(window.localStorage, next);
      notify(editingMarkerId ? "Updated the simulated marker." : "Saved a simulated marker in this browser.");
      closeMarkerDialog();
    } catch {
      notify("This browser did not keep the marker.");
    }
  }

  function showRouteDialog() {
    const dialog = routeDialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeRouteDialog() {
    const dialog = routeDialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    dialog.removeAttribute("open");
    setRouteDraft(null);
  }

  function placeRoute(event: { clientX: number; clientY: number }) {
    const point = mapPoint(event);
    const pick = routePickRef.current;
    if (pick.arm === "from") {
      pick.arm = "to";
      pick.fromX = point.x;
      pick.fromZ = point.z;
      setRouteFromX(String(point.x));
      setRouteFromZ(String(point.z));
      return;
    }
    pick.arm = "from";
    setRouteToX(String(point.x));
    setRouteToZ(String(point.z));
    setRouteDraft({ fromX: pick.fromX, fromZ: pick.fromZ, toX: point.x, toZ: point.z });
    setRouteDialogKind("");
    showRouteDialog();
  }

  function commitRouteDialog(event: FormEvent) {
    event.preventDefault();
    if (!routeDraft) return;
    if (!withinHorizontalWorld(routeDraft.fromX, routeDraft.fromZ) || !withinHorizontalWorld(routeDraft.toX, routeDraft.toZ)) {
      notify("Those coordinates are outside the horizontal world.");
      return;
    }
    const routeLabel = routeName.trim() || "Route";
    const routeNameError = storedNameError(routeLabel);
    if (routeNameError) {
      notify(routeNameError);
      return;
    }
    const kind = acceptedRouteKind(routeDialogKind);
    const routeSeed = signedSeed(seed.trim());
    const draft: SimulatedRoute = {
      id: crypto.randomUUID(),
      name: routeLabel,
      fromX: routeDraft.fromX,
      fromZ: routeDraft.fromZ,
      toX: routeDraft.toX,
      toZ: routeDraft.toZ,
      ...(routeSeed ? { seed: routeSeed } : {}),
      edition,
      versionLabel,
      ...(kind ? { kind } : {}),
      dimension,
      origin: "simulated",
    };
    const next = [...routes, draft];
    setRoutes(next);
    try {
      writeRoutes(window.localStorage, next);
      notify("Saved a simulated route in this browser.");
      closeRouteDialog();
    } catch {
      notify("This browser did not keep the route.");
    }
  }

  function placeMeasure(event: { clientX: number; clientY: number; shiftKey: boolean }) {
    const point = mapPoint(event);
    const draft = measureDraftRef.current;
    if (event.shiftKey) {
      const wayBlank = draft.wayX.trim() === "" && draft.wayZ.trim() === "";
      if (wayBlank) {
        draft.wayX = String(point.x);
        draft.wayZ = String(point.z);
        setMeasureWayX(draft.wayX);
        setMeasureWayZ(draft.wayZ);
      } else {
        draft.extras = [...draft.extras, point];
        setMeasureExtras(draft.extras);
      }
      return;
    }
    if (draft.arm === "from") {
      setMeasureFromX(String(point.x));
      setMeasureFromZ(String(point.z));
      draft.wayX = "";
      draft.wayZ = "";
      draft.extras = [];
      draft.arm = "to";
      setMeasureWayX("");
      setMeasureWayZ("");
      setMeasureExtras([]);
      setMeasureArm("to");
      return;
    }
    setMeasureToX(String(point.x));
    setMeasureToZ(String(point.z));
    draft.arm = "from";
    setMeasureArm("from");
  }

  function beginPan(event: ReactPointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest("form, button, input, a, select")) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, originX: view.x, originZ: view.z };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function movePan(event: ReactPointerEvent<HTMLElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const blocksPerPixel = 16 / view.zoom;
    setView((current) => ({
      ...current,
      x: clampHorizontal(drag.originX + Math.round((drag.x - event.clientX) * blocksPerPixel)),
      z: clampHorizontal(drag.originZ + Math.round((event.clientY - drag.y) * blocksPerPixel)),
    }));
  }

  async function copyExample() {
    if (!example) return;
    const text = `${example.x}, ${formatExample(example.y)}, ${example.z}`;
    await navigator.clipboard?.writeText(text);
    notify("Copied example coordinates.");
  }

  const workspaceClass = `workspace${leftClosed ? " leftclosed" : ""}${rightClosed ? " rightclosed" : ""}`;
  const measureFrom = integerPoint(measureFromX, measureFromZ);
  const measureTo = integerPoint(measureToX, measureToZ);
  const measureWay = integerPoint(measureWayX, measureWayZ);
  const measureLine = measureFrom && measureTo
    ? [measureFrom, ...(measureWay ? [measureWay, ...measureExtras] : []), measureTo]
    : [];
  const routeFrom = integerPoint(routeFromX, routeFromZ);
  const routeTo = integerPoint(routeToX, routeToZ);
  const routeWay = integerPoint(routeWayX, routeWayZ);
  const routeLine = routeFrom && routeTo
    ? [routeFrom, ...(routeWay ? [routeWay] : []), routeTo]
    : [];
  const routeMatchesDraft = routes.some((route) => samePlan(routeLine, savedPlan(route)));
  const placingMeasure = tool === "measure" && !samePlan(measureLine, savedMeasurePoints)
    ? mapMeasurementSentence(measureLine, layers.coordinates, true)
    : null;
  const placingKind = routeDraft ? acceptedRouteKind(routeDialogKind) : acceptedRouteKind(routeKind);
  const placingRoute = tool === "infrastructure" && !routeMatchesDraft
    ? placingRouteSentence(routeLine, routeName, placingKind, layers.coordinates)
    : null;
  const placingMarker = tool === "markers" && markerDraft && !editingMarkerId
    ? placingMarkerSentence(markerName, markerColor, markerDraft, layers.coordinates)
    : null;
  const markerGround = layers.markers
    ? markerGroundSentence(
      markers.map((marker) => ({ name: repeatedName(markers, marker), x: marker.x, z: marker.z })),
      ground?.samples ?? [],
      layers.coordinates,
    )
    : null;
  const markerCellGround = layers.markers && prediction
    ? markerCellSampleSentence(
      markers.map((marker) => ({ name: repeatedName(markers, marker), x: marker.x, z: marker.z })),
      prediction.cells,
      ground?.samples ?? [],
      prediction.step,
      layers.coordinates,
    )
    : null;
  const placingMarkerGround = tool === "markers" && layers.markers && markerDraft && !editingMarkerId
    ? placingMarkerGroundSentence(markerDraft, ground?.samples ?? [], layers.coordinates)
    : null;
  const markerBiomeNote = layers.markers && prediction
    ? markerBiomeNoteSentence(
      markers.map((marker) => ({ name: repeatedName(markers, marker), x: marker.x, z: marker.z })),
      prediction.cells,
      prediction.step,
      prediction.versionLabel,
      "Saved marker biome",
      "The marker was not moved.",
    )
    : null;
  const placingMarkerBiome = prediction && tool === "markers" && layers.markers && markerDraft && !editingMarkerId
    ? markerBiomeNoteSentence(
      [{ name: markerName.trim() || "Marker", x: markerDraft.x, z: markerDraft.z }],
      prediction.cells,
      prediction.step,
      prediction.versionLabel,
      "Placing marker biome",
      "The pin is not saved.",
    )
    : null;
  const placingMarkerCell = prediction && tool === "markers" && layers.markers && markerDraft && !editingMarkerId
    ? planCellSampleSentence(
      [{ label: markerName.trim() || "Marker", x: markerDraft.x, z: markerDraft.z }],
      prediction.cells,
      ground?.samples ?? [],
      prediction.step,
      layers.coordinates,
      "Placing marker cell",
      "Not a generated location.",
      "Not this marker.",
    )
    : null;
  const measurementMapGround = planColumnGroundSentence(
    labeledPlanPoints(savedMeasurePoints, "Measurement"),
    ground?.samples ?? [],
    layers.coordinates,
    "Saved measurement ground",
    "The distance was not recalculated.",
  );
  const routeMapGround = planColumnGroundSentence(
    routes.flatMap((route) => labeledPlanPoints(savedPlan(route), repeatedName(routes, route))),
    ground?.samples ?? [],
    layers.coordinates,
    "Saved route ground",
    "The length was not recalculated.",
  );
  const placingMeasurementGround = tool === "measure" && !samePlan(measureLine, savedMeasurePoints)
    ? planColumnGroundSentence(
      labeledPlanPoints(measureLine, "Placing"),
      ground?.samples ?? [],
      layers.coordinates,
      "Placing measurement ground",
      "The distance was not recalculated.",
    )
    : null;
  const placingRouteGround = tool === "infrastructure" && !routeMatchesDraft
    ? planColumnGroundSentence(
      labeledPlanPoints(routeLine, routeName.trim() || "Route"),
      ground?.samples ?? [],
      layers.coordinates,
      "Placing route ground",
      "The length was not recalculated.",
    )
    : null;
  const planCells = prediction?.cells ?? [];
  const planStep = prediction?.step ?? 0;
  const planSamples = ground?.samples ?? [];
  const measurementCellGround = prediction
    ? planCellSampleSentence(labeledPlanPoints(savedMeasurePoints, "Measurement"), planCells, planSamples, planStep, layers.coordinates, "Saved measurement cell", "The distance was not recalculated.")
    : null;
  const routeCellGround = prediction
    ? planCellSampleSentence(routes.flatMap((route) => labeledPlanPoints(savedPlan(route), repeatedName(routes, route))), planCells, planSamples, planStep, layers.coordinates, "Saved route cell", "The length was not recalculated.")
    : null;
  const placingMeasurementCellGround = prediction && tool === "measure" && !samePlan(measureLine, savedMeasurePoints)
    ? planCellSampleSentence(labeledPlanPoints(measureLine, "Placing"), planCells, planSamples, planStep, layers.coordinates, "Placing measurement cell", "The distance was not recalculated.")
    : null;
  const placingRouteCellGround = prediction && tool === "infrastructure" && !routeMatchesDraft
    ? planCellSampleSentence(labeledPlanPoints(routeLine, routeName.trim() || "Route"), planCells, planSamples, planStep, layers.coordinates, "Placing route cell", "The length was not recalculated.")
    : null;
  const planBiome = (points: readonly { label: string; x: number; z: number }[], lead: string, untouched: string) => prediction
    ? markerBiomeNoteSentence(
      points.map((point) => ({ name: point.label, x: point.x, z: point.z })),
      prediction.cells,
      prediction.step,
      prediction.versionLabel,
      lead,
      untouched,
    )
    : null;
  const measurementBiome = planBiome(labeledPlanPoints(savedMeasurePoints, "Measurement"), "Saved measurement biome", "The distance was not recalculated.");
  const routeBiome = planBiome(routes.flatMap((route) => labeledPlanPoints(savedPlan(route), repeatedName(routes, route))), "Saved route biome", "The length was not recalculated.");
  const placingMeasurementBiome = prediction && tool === "measure" && !samePlan(measureLine, savedMeasurePoints)
    ? planBiome(labeledPlanPoints(measureLine, "Placing"), "Placing measurement biome", "The distance was not recalculated.")
    : null;
  const placingRouteBiome = prediction && tool === "infrastructure" && !routeMatchesDraft
    ? planBiome(labeledPlanPoints(routeLine, routeName.trim() || "Route"), "Placing route biome", "The length was not recalculated.")
    : null;
  const listedSiteBiome = prediction
    ? markerBiomeNoteSentence(
      visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
        const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
        return point ? [{ name: id, x: point.x, z: point.z }] : [];
      }),
      prediction.cells,
      prediction.step,
      prediction.versionLabel,
      "Listed site biome",
      "The site was not moved.",
    )
    : null;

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
        <button className="link" type="button" onClick={() => {
          const dialog = projectsDialogRef.current;
          if (!dialog) return;
          if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
          else dialog.setAttribute("open", "");
        }}><Folder {...iconProps} />My Worlds</button>
        <button className="link" type="button" onClick={() => {
          const dialog = helpDialogRef.current;
          if (!dialog) return;
          if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
          else dialog.setAttribute("open", "");
        }}><CircleHelp {...iconProps} />Help</button>
        <div className="world">
          <label>Seed <input id="seed" value={seed} onChange={(event) => setSeed(event.target.value)} inputMode="decimal" autoComplete="off" /></label>
          <label>Edition
            <select aria-label="Edition" value={edition} onChange={(event) => setEdition(event.target.value as "Java" | "Bedrock")}>
              <option>Java</option>
              <option>Bedrock</option>
            </select>
          </label>
          <label>Version
            <select aria-label="Version" title="Only these Minecraft versions have a local generator profile." value={versionLabel} onChange={(event) => setVersionLabel(event.target.value)}>
              <option>1.21.11</option>
              <option>26.3</option>
            </select>
          </label>
          <label>Dimension
            <select aria-label="Dimension" value={dimension} onChange={(event) => changeDimension(event.target.value as Dimension)}>
              <option>Overworld</option>
              <option>Nether</option>
              <option>End</option>
            </select>
          </label>
          <button className="primary" type="button" onClick={requestGeneration}><Play {...iconProps} />Generate</button>
        <button type="button" onClick={() => cancelLoad.current?.()} disabled={!loadingSample}>Cancel</button>
        </div>
        <button type="button" onClick={saveWorkspace}><Save {...iconProps} />Save</button>
        <button type="button" onClick={() => notify("Share is not connected.")}><Share2 {...iconProps} />Share</button>
        <button type="button" aria-label="Account" onClick={() => {
          const dialog = accountDialogRef.current;
          if (!dialog) return;
          if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
          else dialog.setAttribute("open", "");
        }}><CircleUserRound {...iconProps} /></button>
      </header>
      <main className={workspaceClass}>
        <section className="panel left" aria-label="Tools">
          <div className="heading">
            <span>Tools</span>
            <button className="collapse" type="button" aria-expanded={!leftClosed} aria-label={leftClosed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setLeftClosed((closed) => !closed)}>
              {leftClosed ? "»" : "«"}
            </button>
          </div>
          <div className="tools">
            {tools.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} className={tool === item.id ? "active" : undefined} type="button" aria-label={item.label} aria-pressed={tool === item.id} onClick={() => {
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
        <section
          className="map"
          ref={mapRef}
          aria-label={prediction ? "Predicted biome sample" : "Illustrative Minecraft terrain reference"}
          onPointerDown={beginPan}
          onPointerMove={movePan}
          onPointerUp={() => { dragRef.current = null; }}
          onContextMenu={(event) => {
            const target = event.target;
            if (target instanceof Element && target.closest("form, button, input, a, select, dialog")) return;
            if (tool === "markers") {
              event.preventDefault();
              openMarkerDialog(mapPoint(event));
              return;
            }
            if (tool === "measure") {
              event.preventDefault();
              placeMeasure(event);
              return;
            }
            if (tool === "infrastructure") {
              event.preventDefault();
              placeRoute(event);
            }
          }}
        >
          <MapCanvas ref={mapCameraRef} tiles={tiles} terrainFrame={terrainFrame} onStepZoom={changeZoom} onViewport={(size) => {
            const aspect = size.width / Math.max(size.height, 1);
            setMapAspect((current) => (Math.abs(current - aspect) < 0.02 ? current : aspect));
          }} onPictureLost={() => {
            setPictureStopped(true);
            setNotice(pictureStoppedNotice);
          }} />
          {tool === "markers" && layers.markers && markerDraft && !editingMarkerId ? (
            <span
              className="marker-pin draft"
              aria-label={`Placing ${markerName.trim() || "Marker"} pin`}
              style={{
                left: `calc(50% + ${((markerDraft.x - view.x) * view.zoom) / 16}px)`,
                top: `calc(50% + ${((markerDraft.z - view.z) * view.zoom) / 16}px)`,
                background: markerPinHex[markerColor],
              }}
            />
          ) : null}
          {layers.markers ? markers.map((marker) => (
            <button
              key={marker.id}
              type="button"
              className="marker-pin"
              aria-label={`${repeatedName(markers, marker)} pin`}
              style={{
                left: `calc(50% + ${((marker.x - view.x) * view.zoom) / 16}px)`,
                top: `calc(50% + ${((marker.z - view.z) * view.zoom) / 16}px)`,
                background: markerPinHex[marker.color ?? "white"],
              }}
              onClick={(event) => {
                event.stopPropagation();
                openMarkerDialog(marker, marker);
              }}
              onContextMenu={(event) => {
                event.preventDefault();
                event.stopPropagation();
                openMarkerDialog(marker, marker);
              }}
            />
          )) : null}
          {savedMeasurePoints.length >= 2 ? planSegments(savedMeasurePoints, view, "measure-saved", "measure") : null}
          {tool === "measure" && !samePlan(measureLine, savedMeasurePoints) ? planSegments(measureLine, view, "measure", "draft") : null}
          {tool === "infrastructure" && !routeMatchesDraft ? planSegments(routeLine, view, "route-draft", "draft") : null}
          {routes.map((route) => planSegments(savedPlan(route), view, route.id, route.kind))}
          <div className="map-placeholder">
            <div style={{ opacity: layers.opacity / 100 }}>
            {prediction ? (
              <>
                <strong>Predicted biomes</strong>
                <span>Approximate · Java {prediction.versionLabel} · seed {prediction.seed}</span>
                <small>{ground ? "Approximate ground from the density sample. Water and vegetation are unsupported. Not a validated surface." : "Stored-cell biomes. Ground, water, and vegetation are unsupported. Not a validated Minecraft world."}</small>
                {experimentalProgress || (experimental && experimental.length > 0) ? <small>{EXPERIMENTAL_TERRAIN_LABEL}</small> : null}
                {coverage ? <small>{`Sample spacing ${sampleSpacing} ${sampleSpacing === 1 ? "block" : "blocks"}. Elevations and distances use Minecraft blocks. Unvalidated.`}</small> : null}
                {experimentalProgress ? <small>{experimentalProgress}</small> : null}
                {centerExperimental ? <small>{`Experimental column at this view. Ground Y ${centerExperimental.groundY}. Water Y ${centerExperimental.waterY ?? "none"}. Surface ${centerExperimental.surface}. Unvalidated.`}</small> : null}
                {snowyPlainsPlacementSentence(centerBiome) ? <small>{snowyPlainsPlacementSentence(centerBiome)}</small> : null}
                {frozenModifierSentence(centerBiome) ? <small>{frozenModifierSentence(centerBiome)}</small> : null}
                {surfaceRuleSentence(centerBiome, prediction.versionLabel) ? <small>{surfaceRuleSentence(centerBiome, prediction.versionLabel)}</small> : null}
                {layers.coordinates ? <small>View X {view.x} Z {view.z}. Step {prediction.step}. {centerBiome ? centerBiome.registryId : "No cell at this view."}</small> : <small>View coordinates hidden.</small>}
              </>
            ) : (
              <>
                <strong>Illustrative Minecraft terrain reference</strong>
                <span>Demo terrain · no live seed</span>
                <small>Simulated picture. This is not a generated Minecraft world.</small>
                {layers.coordinates ? <small>Simulated view X {view.x} Z {view.z}. Zoom {view.zoom}×. The picture is the synthetic fixture, not terrain at that coordinate.</small> : <small>View coordinates hidden.</small>}
              </>
            )}
            {layers.markers && markers.length > 0 ? <small>{savedMarkersSentence(markers.map((marker) => ({ name: repeatedName(markers, marker), color: marker.color })))}</small> : null}
            {markerGround ? <small>{markerGround}</small> : null}
            {markerCellGround ? <small>{markerCellGround}</small> : null}
            {markerBiomeNote ? <small>{markerBiomeNote}</small> : null}
            {placingMarkerGround ? <small>{placingMarkerGround}</small> : null}
            {placingMarkerCell ? <small>{placingMarkerCell}</small> : null}
            {placingMarkerBiome ? <small>{placingMarkerBiome}</small> : null}
            {mapMeasurementSentence(savedMeasurePoints, layers.coordinates) ? <small>{mapMeasurementSentence(savedMeasurePoints, layers.coordinates)}</small> : null}
            {measurementMapGround ? <small>{measurementMapGround}</small> : null}
            {measurementCellGround ? <small>{measurementCellGround}</small> : null}
            {measurementBiome ? <small>{measurementBiome}</small> : null}
            {mapRoutesSentence(routes, layers.coordinates) ? <small>{mapRoutesSentence(routes, layers.coordinates)}</small> : null}
            {routeMapGround ? <small>{routeMapGround}</small> : null}
            {routeCellGround ? <small>{routeCellGround}</small> : null}
            {routeBiome ? <small>{routeBiome}</small> : null}
            {placingMeasure ? <small>{placingMeasure}</small> : null}
            {placingMeasurementGround ? <small>{placingMeasurementGround}</small> : null}
            {placingMeasurementCellGround ? <small>{placingMeasurementCellGround}</small> : null}
            {placingMeasurementBiome ? <small>{placingMeasurementBiome}</small> : null}
            {placingRoute ? <small>{placingRoute}</small> : null}
            {placingRouteGround ? <small>{placingRouteGround}</small> : null}
            {placingRouteCellGround ? <small>{placingRouteCellGround}</small> : null}
            {placingRouteBiome ? <small>{placingRouteBiome}</small> : null}
            {listedSiteBiome ? <small>{listedSiteBiome}</small> : null}
            {layers.markers && placingMarker ? <small>{placingMarker}</small> : null}
            {layers.markers ? <small>{viewMarkerSentence(markers.map((marker) => ({ ...marker, name: repeatedName(markers, marker) })), view.x, view.z)}</small> : null}
            </div>
            {tool === "build" ? <BuildPlanning siteLimit={siteLimit} setSiteLimit={setSiteLimit} siteMoves={siteMoves} onMoveSite={(id) => {
              setSiteMoves((current) => {
                const currentPoint = linkedSitePoint(id, siteLimit, current, avoided, requireSlope);
                if (!currentPoint) return current;
                return { ...current, [id]: { x: currentPoint.x + 16, z: currentPoint.z } };
              });
            }} onShowSite={(x, z) => {
              if (!withinHorizontalWorld(x, z)) {
                notify("Those coordinates are outside the horizontal world.");
                return;
              }
              if (view.x === x && view.z === z) {
                notify("Simulated view is already at that site.");
                return;
              }
              setView((current) => ({ ...current, x, z }));
              notify("Simulated view moved to the planning site. Not a generated location.");
            }} onShowPlacement={(x, z) => {
              if (!withinHorizontalWorld(x, z)) {
                notify("Those coordinates are outside the horizontal world.");
                return;
              }
              if (view.x === x && view.z === z) {
                notify("Simulated view is already at that placement.");
                return;
              }
              setView((current) => ({ ...current, x, z }));
              notify("Simulated view moved to the hand-written placement. Not a generated location.");
            }} onNotice={notify} dimension={dimension} avoided={avoided} onAvoid={(id, avoid) => {
              setAvoided((current) => acceptedAvoid(avoid ? [...current, id] : current.filter((item) => item !== id)));
            }} preferredId={preferredId} onPrefer={setPreferredId} requireSlope={requireSlope} onRequireSlope={setRequireSlope} onRestoreSites={() => setSiteMoves({})} onRestoreChoices={() => {
              setSiteLimit(null);
              setAvoided([]);
              setPreferredId(null);
              setRequireSlope(false);
              notify("Restored the site choices. The view was not moved.");
            }} /> : null}
            {tool === "measure" ? (
              <form
                className="foundation-panel"
                onSubmit={(event) => {
                  event.preventDefault();
                  const values = [measureFromX, measureFromZ, measureToX, measureToZ];
                  if (!values.every((value) => /^-?\d+$/.test(value.trim()))) {
                    notify("Enter integer measure coordinates.");
                    return;
                  }
                  const wayBlank = measureWayX.trim() === "" && measureWayZ.trim() === "";
                  const waySet = /^-?\d+$/.test(measureWayX.trim()) && /^-?\d+$/.test(measureWayZ.trim());
                  if (!wayBlank && !waySet) {
                    notify("Enter both waypoint coordinates or leave both blank.");
                    return;
                  }
                  const [fromX, fromZ, toX, toZ] = values.map((value) => Number(value.trim()));
                  const waypointX = waySet ? Number(measureWayX.trim()) : undefined;
                  const waypointZ = waySet ? Number(measureWayZ.trim()) : undefined;
                  const waypointList = waypointX !== undefined && waypointZ !== undefined
                    ? [{ x: waypointX, z: waypointZ }, ...measureExtras]
                    : [];
                  const measuredPoints = [{ x: fromX, z: fromZ }, { x: toX, z: toZ }, ...waypointList];
                  if (measuredPoints.some((point) => !withinHorizontalWorld(point.x, point.z))) {
                    notify("Those coordinates are outside the horizontal world.");
                    return;
                  }
                  const proposedBlank = measureProposedDraft.trim() === "";
                  const proposedSet = /^-?\d+$/.test(measureProposedDraft.trim());
                  if (!proposedBlank && !proposedSet) {
                    notify("Enter an integer proposed elevation or leave it blank.");
                    return;
                  }
                  const proposedY = proposedSet ? Number(measureProposedDraft.trim()) : undefined;
                  if (proposedY !== undefined && !withinVerticalWorld(proposedY, dimension)) {
                    notify("That height is outside the vertical world.");
                    return;
                  }
                  const points = [{ x: fromX, z: fromZ }, ...waypointList, { x: toX, z: toZ }];
                  const saved: SavedMeasure = { fromX, fromZ, toX, toZ };
                  const savedSeed = signedSeed(seed.trim());
                  if (savedSeed) saved.seed = savedSeed;
                  saved.edition = edition;
                  saved.versionLabel = versionLabel;
                  saved.dimension = dimension;
                  if (waypointList.length === 1) {
                    saved.waypointX = waypointList[0].x;
                    saved.waypointZ = waypointList[0].z;
                  } else if (waypointList.length >= 2) {
                    saved.waypointX = waypointList[0].x;
                    saved.waypointZ = waypointList[0].z;
                    saved.waypoints = waypointList;
                  }
                  if (proposedY !== undefined) saved.proposedY = proposedY;
                  const linkedProject = projects.find((project) => project.id === measureProjectId);
                  if (measureProjectId !== "") {
                    saved.linkedProjectId = measureProjectId;
                    saved.linkedProjectPlacementY = linkedProject
                      ? linkedProject.placementY ?? null
                      : measureSavedLink?.linkedProjectPlacementY ?? null;
                  }
                  setDistance(planLength(points));
                  setSavedMeasurePoints(savedPlan(saved));
                  setMeasureEnds({ fromX, fromZ, toX, toZ });
                  setMeasureWaypointTotal(waypointList.length);
                  setMeasureSavedWaypoint(waypointList.length > 0 ? waypointList[0] : null);
                  setMeasurePointNote(measureSamePoint(saved));
                  setMeasureSpan(chunkSpan(fromX, fromZ, toX, toZ, waypointX, waypointZ));
                  setMeasureSeed(saved.seed);
                  setMeasureEdition(saved.edition);
                  setMeasureVersion(saved.versionLabel);
                  setMeasureDimension(saved.dimension);
                  setMeasureProposed(proposedY);
                  setMeasureSavedLink(saved.linkedProjectId
                    ? { linkedProjectId: saved.linkedProjectId, linkedProjectPlacementY: saved.linkedProjectPlacementY ?? null }
                    : null);
                  try {
                    writeMeasure(window.localStorage, saved);
                  } catch {
                    notify("This browser did not keep the measurement.");
                  }
                }}
              >
                <small>Simulated distance. Not a measured Minecraft path.</small>
                <small>Right-click the map to set the start, then the end. Shift-right-click adds a waypoint.</small>
                {measureExtras.length > 0 ? <small>{`Further waypoints: ${measureExtras.map((point) => `${point.x}, ${point.z}`).join("; ")}. Simulated.`}</small> : null}
                <label>From X<input aria-label="Measure from X" value={measureFromX} onChange={(event) => setMeasureFromX(event.target.value)} /></label>
                <label>From Z<input aria-label="Measure from Z" value={measureFromZ} onChange={(event) => setMeasureFromZ(event.target.value)} /></label>
                <label>Waypoint X<input aria-label="Measure waypoint X" value={measureWayX} onChange={(event) => { measureDraftRef.current.wayX = event.target.value; setMeasureWayX(event.target.value); }} /></label>
                <label>Waypoint Z<input aria-label="Measure waypoint Z" value={measureWayZ} onChange={(event) => { measureDraftRef.current.wayZ = event.target.value; setMeasureWayZ(event.target.value); }} /></label>
                <label>To X<input aria-label="Measure to X" value={measureToX} onChange={(event) => setMeasureToX(event.target.value)} /></label>
                <label>To Z<input aria-label="Measure to Z" value={measureToZ} onChange={(event) => setMeasureToZ(event.target.value)} /></label>
                <label>Proposed Y<input aria-label="Measure proposed Y" value={measureProposedDraft} onChange={(event) => setMeasureProposedDraft(event.target.value)} /></label>
                <label>
                  Linked project
                  <select aria-label="Measure linked project" value={measureProjectId} onChange={(event) => setMeasureProjectId(event.target.value)}>
                    <option value="">None</option>
                    {projects.map((project) => <option key={project.id} value={project.id}>{repeatedName(projects, project)}</option>)}
                    {measureProjectId && !projects.some((project) => project.id === measureProjectId)
                      ? <option value={measureProjectId}>Saved project is not in the current list</option>
                      : null}
                  </select>
                </label>
                <button type="submit">Measure distance</button>
                <strong>{distance === null ? "Distance not measured" : measureWaypointCountSentence(distance, measureWaypointTotal)}</strong>
                {measureRouteEndsNote(measureEnds, routes) ? <small>{measureRouteEndsNote(measureEnds, routes)}</small> : null}
                {measureRouteWaypointNote(measureSavedWaypoint, routes) ? <small>{measureRouteWaypointNote(measureSavedWaypoint, routes)}</small> : null}
                {measureRouteEndWaypointNote(measureSavedWaypoint, routes) ? <small>{measureRouteEndWaypointNote(measureSavedWaypoint, routes)}</small> : null}
                {measureRouteWaypointEndNote(measureEnds, routes) ? <small>{measureRouteWaypointEndNote(measureEnds, routes)}</small> : null}
                {measureWaypointEndNote(measureSavedWaypoint, measureEnds) ? <small>{measureWaypointEndNote(measureSavedWaypoint, measureEnds)}</small> : null}
                {measureSameEndsLeaveNote(measureEnds, measureSavedWaypoint) ? <small>{measureSameEndsLeaveNote(measureEnds, measureSavedWaypoint)}</small> : null}
                {measureSitePointWaypointNote(measureSavedWaypoint, routes) ? <small>{measureSitePointWaypointNote(measureSavedWaypoint, routes)}</small> : null}
                {measureMarkerNote(measureEnds, markers) ? <small>{measureMarkerNote(measureEnds, markers)}</small> : null}
                {measureWaypointMarkerNote(measureSavedWaypoint, markers) ? <small>{measureWaypointMarkerNote(measureSavedWaypoint, markers)}</small> : null}
                {measureSitePointNote(measureEnds, routes) ? <small>{measureSitePointNote(measureEnds, routes)}</small> : null}
                {measurePointNote ? <small>{measurePointNote}</small> : null}
                {measureSpan ? <p>{measureSpan}</p> : null}
                <small>{measureElevationSentence(measureProposed)}</small>
                {measuredEndGroundSentence(measureFrom, measureTo, ground?.samples ?? [], layers.coordinates)
                  ? <small>{measuredEndGroundSentence(measureFrom, measureTo, ground?.samples ?? [], layers.coordinates)}</small>
                  : null}
                {measuredWaypointGroundSentence([...(measureWay ? [measureWay] : []), ...measureExtras], ground?.samples ?? [], layers.coordinates)
                  ? <small>{measuredWaypointGroundSentence([...(measureWay ? [measureWay] : []), ...measureExtras], ground?.samples ?? [], layers.coordinates)}</small>
                  : null}
                {measureProposedHeightNote(measureProposed, dimension) ? <small>{measureProposedHeightNote(measureProposed, dimension)}</small> : null}
                {measurePlacementElevationNote(measureProposed, measureSavedLink) ? <small>{measurePlacementElevationNote(measureProposed, measureSavedLink)}</small> : null}
                {measurePlacementElevationMatchNote(measureProposed, measureSavedLink) ? <small>{measurePlacementElevationMatchNote(measureProposed, measureSavedLink)}</small> : null}
                {measureProjectMarkerNote(measureSavedLink, markers) ? <small>{measureProjectMarkerNote(measureSavedLink, markers)}</small> : null}
                {measureMissingRouteProjectNote(measureSavedLink, routes) ? <small>{measureMissingRouteProjectNote(measureSavedLink, routes)}</small> : null}
                {measureMissingMarkerProjectNote(measureSavedLink, markers) ? <small>{measureMissingMarkerProjectNote(measureSavedLink, markers)}</small> : null}
                {measureMissingProjectNote(distance === null ? null : { linkedProjectId: measureSavedLink?.linkedProjectId }, projects) ? <small>{measureMissingProjectNote(distance === null ? null : { linkedProjectId: measureSavedLink?.linkedProjectId }, projects)}</small> : null}
                {distance !== null && measureMissingWorkspacePlacementNote(measureSavedLink, placementOverride) ? <small>{measureMissingWorkspacePlacementNote(measureSavedLink, placementOverride)}</small> : null}
                {distance !== null && measureEndOffListedSiteNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{measureEndOffListedSiteNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && measureEndOnListedSiteNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{measureEndOnListedSiteNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && listedSiteMissingMeasureEndNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteMissingMeasureEndNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && listedSiteLinkedMeasureEndNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteLinkedMeasureEndNote(measureEnds, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && listedSiteMissingMeasureWaypointNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteMissingMeasureWaypointNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && listedSiteLinkedMeasureWaypointNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteLinkedMeasureWaypointNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && measureWaypointOffListedSiteNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{measureWaypointOffListedSiteNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {distance !== null && measureWaypointOnListedSiteNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{measureWaypointOnListedSiteNote(measureSavedWaypoint, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                <small>This measurement stays in this browser. It is not a Minecraft path.</small>
                {measureVersionNote(measureVersion, versionLabel) ? <small>{measureVersionNote(measureVersion, versionLabel)}</small> : null}
                {measureMissingVersionNote(measureVersion, versionLabel, distance !== null) ? <small>{measureMissingVersionNote(measureVersion, versionLabel, distance !== null)}</small> : null}
                {measureEditionNote(measureEdition, edition) ? <small>{measureEditionNote(measureEdition, edition)}</small> : null}
                {measureMissingEditionNote(measureEdition, edition, distance !== null) ? <small>{measureMissingEditionNote(measureEdition, edition, distance !== null)}</small> : null}
                {measureSeedNote(measureSeed, signedSeed(seed.trim())) ? <small>{measureSeedNote(measureSeed, signedSeed(seed.trim()))}</small> : null}
                {measureMissingSeedNote(measureSeed, signedSeed(seed.trim()), distance !== null) ? <small>{measureMissingSeedNote(measureSeed, signedSeed(seed.trim()), distance !== null)}</small> : null}
                {measureDimensionNote(measureDimension, dimension) ? <small>{measureDimensionNote(measureDimension, dimension)}</small> : null}
                {measureMissingDimensionNote(measureDimension, dimension, distance !== null) ? <small>{measureMissingDimensionNote(measureDimension, dimension, distance !== null)}</small> : null}
                {measureMissingWaypointNote(measureSavedWaypoint, distance !== null) ? <small>{measureMissingWaypointNote(measureSavedWaypoint, distance !== null)}</small> : null}
                {measurePresentWaypointNote(measureSavedWaypoint, distance !== null) ? <small>{measurePresentWaypointNote(measureSavedWaypoint, distance !== null)}</small> : null}
                {measureSavedLink && measureProjectNote(measureSavedLink, projects) ? <small>{measureProjectNote(measureSavedLink, projects)}</small> : null}
                {measureSavedLink && linkedProjectDimensionNote({ ...measureSavedLink, dimension: measureDimension }, projects, "distance") ? <small>{linkedProjectDimensionNote({ ...measureSavedLink, dimension: measureDimension }, projects, "distance")}</small> : null}
                {measureSavedLink && linkedProjectSeedNote({ ...measureSavedLink, seed: measureSeed }, projects, "distance") ? <small>{linkedProjectSeedNote({ ...measureSavedLink, seed: measureSeed }, projects, "distance")}</small> : null}
                {measureSavedLink && linkedProjectEditionNote({ ...measureSavedLink, edition: measureEdition }, projects, "distance") ? <small>{linkedProjectEditionNote({ ...measureSavedLink, edition: measureEdition }, projects, "distance")}</small> : null}
                {measureSavedLink && linkedProjectVersionNote({ ...measureSavedLink, versionLabel: measureVersion }, projects, "distance") ? <small>{linkedProjectVersionNote({ ...measureSavedLink, versionLabel: measureVersion }, projects, "distance")}</small> : null}
                {distance !== null ? <button type="button" onClick={() => {
                  const current = readMeasure(window.localStorage);
                  if (!current) return;
                  void navigator.clipboard?.writeText(measureMetadata(current));
                  notify("Copied measurement metadata. It has no terrain.");
                }}>Copy measurement metadata</button> : null}
                {distance !== null ? <button type="button" onClick={() => {
                  clearMeasure(window.localStorage);
                  setDistance(null);
                  setSavedMeasurePoints([]);
                  setMeasureEnds(null);
                  setMeasureWaypointTotal(0);
                  measureDraftRef.current.wayX = "";
                  measureDraftRef.current.wayZ = "";
                  measureDraftRef.current.extras = [];
                  measureDraftRef.current.arm = "from";
                  setMeasureExtras([]);
                  setMeasureArm("from");
                  setMeasureSavedWaypoint(null);
                  setMeasurePointNote(null);
                  setMeasureSpan(null);
                  setMeasureSeed(undefined);
                  setMeasureEdition(undefined);
                  setMeasureVersion(undefined);
                  setMeasureDimension(undefined);
                  setMeasureProposed(undefined);
                  setMeasureProjectId("");
                  setMeasureSavedLink(null);
                  notify("Cleared the saved measurement. It was not a Minecraft path.");
                }}>Clear measurement</button> : null}
                {measureProposed === undefined ? <small>{elevationDistinction}</small> : null}
                <small>Synthetic scenic fixture. Not a world view.</small>
                <strong>Flat ground: {scenicView(clearScenicColumns).state}. Obstacle {scenicView(clearScenicColumns).obstacle}.</strong>
                <strong>Raised middle: {scenicView(obstructedScenicColumns).state}. Obstacle {scenicView(obstructedScenicColumns).obstacle}.</strong>
                <strong>Marked obstacle: {scenicView(approximateScenicColumns).state}. Obstacle {scenicView(approximateScenicColumns).obstacle}.</strong>
              </form>
            ) : null}
            {tool === "infrastructure" ? (
              <form
                className="foundation-panel"
                onSubmit={(event) => {
                  event.preventDefault();
                  const ends = [routeFromX, routeFromZ, routeToX, routeToZ];
                  if (!ends.every((value) => /^-?\d+$/.test(value.trim()))) {
                    notify("Enter integer route coordinates.");
                    return;
                  }
                  const wayBlank = routeWayX.trim() === "" && routeWayZ.trim() === "";
                  const waySet = /^-?\d+$/.test(routeWayX.trim()) && /^-?\d+$/.test(routeWayZ.trim());
                  if (!wayBlank && !waySet) {
                    notify("Enter both waypoint coordinates or leave both blank.");
                    return;
                  }
                  const routePoints = [
                    { x: Number(routeFromX.trim()), z: Number(routeFromZ.trim()) },
                    { x: Number(routeToX.trim()), z: Number(routeToZ.trim()) },
                  ];
                  if (waySet) routePoints.push({ x: Number(routeWayX.trim()), z: Number(routeWayZ.trim()) });
                  if (routePoints.some((point) => !withinHorizontalWorld(point.x, point.z))) {
                    notify("Those coordinates are outside the horizontal world.");
                    return;
                  }
                  const proposedBlank = routeProposedY.trim() === "";
                  const proposedSet = /^-?\d+$/.test(routeProposedY.trim());
                  if (!proposedBlank && !proposedSet) {
                    notify("Enter an integer proposed elevation or leave it blank.");
                    return;
                  }
                  const proposedY = proposedSet ? Number(routeProposedY.trim()) : undefined;
                  if (proposedY !== undefined && !withinVerticalWorld(proposedY, dimension)) {
                    notify("That height is outside the vertical world.");
                    return;
                  }
                  const routeLabel = routeName.trim() || "Route";
                  const routeNameError = storedNameError(routeLabel);
                  if (routeNameError) {
                    notify(routeNameError);
                    return;
                  }
                  const linkedPoint = routeLink === "ground-66" || routeLink === "ground-64"
                    ? linkedSitePoint(routeLink, siteLimit, siteMoves, avoided, requireSlope)
                    : null;
                  const existingRoute = editingRouteId ? routes.find((item) => item.id === editingRouteId) : undefined;
                  const linkedProject = projects.find((project) => project.id === routeProjectId);
                  const projectLink = routeProjectId === ""
                    ? {}
                    : linkedProject
                      ? { linkedProjectId: linkedProject.id, linkedProjectPlacementY: linkedProject.placementY ?? null }
                      : { linkedProjectId: routeProjectId, linkedProjectPlacementY: existingRoute?.linkedProjectPlacementY ?? null };
                  const routeSeed = signedSeed(seed.trim());
                  const kind = acceptedRouteKind(routeKind);
                  const draft: SimulatedRoute = {
                    id: editingRouteId ?? crypto.randomUUID(),
                    name: routeLabel,
                    fromX: Number(routeFromX.trim()),
                    fromZ: Number(routeFromZ.trim()),
                    toX: Number(routeToX.trim()),
                    toZ: Number(routeToZ.trim()),
                    ...(waySet ? { waypointX: Number(routeWayX.trim()), waypointZ: Number(routeWayZ.trim()) } : {}),
                    ...(routeLink === "ground-66" || routeLink === "ground-64"
                      ? { linkedSiteId: routeLink, ...(linkedPoint ? { linkedSiteX: linkedPoint.x, linkedSiteZ: linkedPoint.z } : {}) }
                      : {}),
                    ...projectLink,
                    ...(routeSeed ? { seed: routeSeed } : {}),
                    edition,
                    versionLabel,
                    ...(kind ? { kind } : {}),
                    ...(proposedY === undefined ? {} : { proposedY }),
                    dimension,
                    origin: "simulated",
                  };
                  const next = editingRouteId ? replaceRoute(routes, draft) : [...routes, draft];
                  setRoutes(next);
                  setEditingRouteId(null);
                  try {
                    writeRoutes(window.localStorage, next);
                    notify(editingRouteId ? "Updated the simulated route." : "Saved a simulated route in this browser.");
                  } catch {
                    notify("This browser did not keep the route.");
                  }
                }}
              >
                <small>Simulated span. Not a built route.</small>
                <strong>From 0, 0 to the simulated view: {horizontalDistance(0, 0, view.x, view.z)}</strong>
                <small>{bridgeSpanSentence(undefined, bridgeClearance === null ? undefined : bridgeClearance)}</small>
                <label>
                  Proposed clearance
                  <input
                    aria-label="Proposed clearance"
                    inputMode="numeric"
                    value={bridgeClearanceDraft}
                    onChange={(event) => setBridgeClearanceDraft(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (bridgeClearanceDraft.trim() === "") {
                      setBridgeClearance(null);
                      return;
                    }
                    if (!/^\d+$/.test(bridgeClearanceDraft.trim())) {
                      notify("Enter a whole proposed clearance or leave it blank.");
                      return;
                    }
                    setBridgeClearance(Number(bridgeClearanceDraft.trim()));
                  }}
                >
                  Apply clearance
                </button>
                <small>{bridgeGapSentence()}</small>
                <small>{tunnelLengthSentence(undefined, tunnelExcavation === null ? undefined : tunnelExcavation)}</small>
                <label>
                  Proposed excavation
                  <input
                    aria-label="Proposed excavation"
                    inputMode="numeric"
                    value={tunnelExcavationDraft}
                    onChange={(event) => setTunnelExcavationDraft(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (tunnelExcavationDraft.trim() === "") {
                      setTunnelExcavation(null);
                      return;
                    }
                    if (!/^\d+$/.test(tunnelExcavationDraft.trim())) {
                      notify("Enter a whole proposed excavation or leave it blank.");
                      return;
                    }
                    setTunnelExcavation(Number(tunnelExcavationDraft.trim()));
                  }}
                >
                  Apply excavation
                </button>
                <small>{railFixtureSentence()}</small>
                <small>Manual route. Horizontal length only. Elevation is unknown.</small>
                <small>Right-click the map to set the route start, then the end.</small>
                <small>{elevationDistinction}</small>
                {measuredEndGroundSentence(routeFrom, routeTo, ground?.samples ?? [], layers.coordinates, "The length was not recalculated.")
                  ? <small>{measuredEndGroundSentence(routeFrom, routeTo, ground?.samples ?? [], layers.coordinates, "The length was not recalculated.")}</small>
                  : null}
                {measuredWaypointGroundSentence(routeWay ? [routeWay] : [], ground?.samples ?? [], layers.coordinates, "The length was not recalculated.")
                  ? <small>{measuredWaypointGroundSentence(routeWay ? [routeWay] : [], ground?.samples ?? [], layers.coordinates, "The length was not recalculated.")}</small>
                  : null}
                <label>Name<input aria-label="Route name" value={routeName} onChange={(event) => setRouteName(event.target.value)} /></label>
                <label>From X<input aria-label="Route from X" value={routeFromX} onChange={(event) => setRouteFromX(event.target.value)} /></label>
                <label>From Z<input aria-label="Route from Z" value={routeFromZ} onChange={(event) => setRouteFromZ(event.target.value)} /></label>
                <label>Waypoint X<input aria-label="Route waypoint X" value={routeWayX} onChange={(event) => setRouteWayX(event.target.value)} /></label>
                <label>Waypoint Z<input aria-label="Route waypoint Z" value={routeWayZ} onChange={(event) => setRouteWayZ(event.target.value)} /></label>
                <label>To X<input aria-label="Route to X" value={routeToX} onChange={(event) => setRouteToX(event.target.value)} /></label>
                <label>To Z<input aria-label="Route to Z" value={routeToZ} onChange={(event) => setRouteToZ(event.target.value)} /></label>
                <label>Proposed Y<input aria-label="Route proposed Y" value={routeProposedY} onChange={(event) => setRouteProposedY(event.target.value)} /></label>
                <label>
                  Kind
                  <select aria-label="Route kind" value={routeKind} onChange={(event) => setRouteKind(event.target.value)}>
                    <option value="">None</option>
                    <option value="road">road</option>
                    <option value="bridge">bridge</option>
                    <option value="tunnel">tunnel</option>
                  </select>
                </label>
                <label>
                  Linked site
                  <select aria-label="Linked site" value={routeLink} onChange={(event) => setRouteLink(event.target.value)}>
                    <option value="">None</option>
                    <option value="ground-66">ground-66</option>
                    <option value="ground-64">ground-64</option>
                  </select>
                </label>
                <label>
                  Linked project
                  <select aria-label="Linked project" value={routeProjectId} onChange={(event) => setRouteProjectId(event.target.value)}>
                    <option value="">None</option>
                    {projects.map((project) => <option key={project.id} value={project.id}>{repeatedName(projects, project)}</option>)}
                    {routeProjectId && !projects.some((project) => project.id === routeProjectId)
                      ? <option value={routeProjectId}>Saved project is not in the current list</option>
                      : null}
                  </select>
                </label>
                <button type="submit">{editingRouteId ? "Update route" : "Save route"}</button>
                {routes.map((route) => {
                  const siteNote = linkedSiteNote(route.linkedSiteId, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope));
                  const siteChunk = linkedSiteChunk(route.linkedSiteId, siteLimit, siteMoves, avoided, requireSlope);
                  const siteMove = linkedSiteMoveNote(route, linkedSitePoint(route.linkedSiteId, siteLimit, siteMoves, avoided, requireSlope));
                  const projectNote = linkedProjectNote(route, projects);
                  return (
                  <div key={route.id}>
                    <p>{routeSummary(route, routes)}</p>
                    {routeKindSentence(route.kind) ? <p>{routeKindSentence(route.kind)}</p> : null}
                    {routeVersionNote(route.versionLabel, versionLabel) ? <p>{routeVersionNote(route.versionLabel, versionLabel)}</p> : null}
                    {routeEditionNote(route.edition, edition) ? <p>{routeEditionNote(route.edition, edition)}</p> : null}
                    {routeSeedNote(route.seed, signedSeed(seed.trim())) ? <p>{routeSeedNote(route.seed, signedSeed(seed.trim()))}</p> : null}
                    {routeDimensionNote(route.dimension, dimension) ? <p>{routeDimensionNote(route.dimension, dimension)}</p> : null}
                    {routeProposedHeightNote(route.proposedY, dimension) ? <p>{routeProposedHeightNote(route.proposedY, dimension)}</p> : null}
                    <p>{chunkSpan(route.fromX, route.fromZ, route.toX, route.toZ, route.waypointX, route.waypointZ)}</p>
                    {siteNote ? <p>{siteNote}</p> : null}
                    {missingLinkedSitePointNote(route, routes) ? <p>{missingLinkedSitePointNote(route, routes)}</p> : null}
                    {routeSitePointEndNote(route) ? <p>{routeSitePointEndNote(route)}</p> : null}
                    {routeSitePointWaypointNote(route) ? <p>{routeSitePointWaypointNote(route)}</p> : null}
                    {routeWaypointEndNote(route) ? <p>{routeWaypointEndNote(route)}</p> : null}
                    {routeSameEndsLeaveNote(route) ? <p>{routeSameEndsLeaveNote(route)}</p> : null}
                    {routePlacementElevationNote(route) ? <p>{routePlacementElevationNote(route)}</p> : null}
                    {routePlacementElevationMatchNote(route) ? <p>{routePlacementElevationMatchNote(route)}</p> : null}
                    {routeProjectMarkerNote(route, markers) ? <p>{routeProjectMarkerNote(route, markers)}</p> : null}
                    {routeMissingMarkerProjectNote(route, markers) ? <p>{routeMissingMarkerProjectNote(route, markers)}</p> : null}
                    {routeMeasureProjectNote(route, measureSavedLink) ? <p>{routeMeasureProjectNote(route, measureSavedLink)}</p> : null}
                    {routeMissingMeasureProjectNote(route, measureSavedLink) ? <p>{routeMissingMeasureProjectNote(route, measureSavedLink)}</p> : null}
                    {missingLinkedSiteNote(route, routes) ? <p>{missingLinkedSiteNote(route, routes)}</p> : null}
                    {missingRouteElevationNote(route, routes) ? <p>{missingRouteElevationNote(route, routes)}</p> : null}
                    {missingRouteWaypointNote(route, routes) ? <p>{missingRouteWaypointNote(route, routes)}</p> : null}
                    {missingRouteKindNote(route, routes) ? <p>{missingRouteKindNote(route, routes)}</p> : null}
                    {missingRouteDimensionNote(route, routes) ? <p>{missingRouteDimensionNote(route, routes)}</p> : null}
                    {missingRouteSeedNote(route, routes) ? <p>{missingRouteSeedNote(route, routes)}</p> : null}
                    {missingRouteVersionNote(route, routes) ? <p>{missingRouteVersionNote(route, routes)}</p> : null}
                    {missingRouteEditionNote(route, routes) ? <p>{missingRouteEditionNote(route, routes)}</p> : null}
                    {missingRouteProjectPlacementNote(route, routes) ? <p>{missingRouteProjectPlacementNote(route, routes)}</p> : null}
                    {missingLinkedProjectNote(route, routes) ? <p>{missingLinkedProjectNote(route, routes)}</p> : null}
                    {siteMove ? <p>{siteMove}</p> : null}
                    {siteChunk ? <p>{siteChunk}</p> : null}
                    {projectNote ? <p>{projectNote}</p> : null}
                    {linkedProjectDimensionNote(route, projects, "ends") ? <p>{linkedProjectDimensionNote(route, projects, "ends")}</p> : null}
                    {linkedProjectSeedNote(route, projects, "ends") ? <p>{linkedProjectSeedNote(route, projects, "ends")}</p> : null}
                    {linkedProjectEditionNote(route, projects, "ends") ? <p>{linkedProjectEditionNote(route, projects, "ends")}</p> : null}
                    {linkedProjectVersionNote(route, projects, "ends") ? <p>{linkedProjectVersionNote(route, projects, "ends")}</p> : null}
                    <button type="button" onClick={() => {
                      setEditingRouteId(route.id);
                      setRouteName(route.name);
                      setRouteFromX(String(route.fromX));
                      setRouteFromZ(String(route.fromZ));
                      setRouteToX(String(route.toX));
                      setRouteToZ(String(route.toZ));
                      setRouteWayX(route.waypointX === undefined ? "" : String(route.waypointX));
                      setRouteWayZ(route.waypointZ === undefined ? "" : String(route.waypointZ));
                      setRouteLink(route.linkedSiteId ?? "");
                      setRouteProjectId(route.linkedProjectId ?? "");
                      setRouteProposedY(route.proposedY === undefined ? "" : String(route.proposedY));
                      setRouteKind(route.kind ?? "");
                    }}>{routeActionName(routes, route, "Edit")}</button>
                    <button type="button" onClick={() => {
                      void navigator.clipboard?.writeText(routeMetadata(route));
                      notify("Copied route metadata. It has no terrain.");
                    }}>{routeActionName(routes, route, "Copy")} metadata</button>
                    <button type="button" onClick={() => {
                      const next = routes.filter((item) => item.id !== route.id);
                      if (editingRouteId === route.id) {
                        setEditingRouteId(null);
                        setRouteLink("");
                        setRouteProjectId("");
                        setRouteKind("");
                      }
                      setRoutes(next);
                      writeRoutes(window.localStorage, next);
                    }}>{routeActionName(routes, route, "Delete")}</button>
                  </div>
                  );
                })}
                {routes.length > 0 ? <button type="button" onClick={() => {
                  clearRoutes(window.localStorage);
                  setRoutes([]);
                  setEditingRouteId(null);
                  setRouteProjectId("");
                  notify("Cleared the saved routes. They were not built routes.");
                }}>Clear saved routes</button> : null}
                {shortestLengthSentence(routes) ? (
                  <p>{shortestLengthSentence(routes)}</p>
                ) : (
                  <p>Construction effort and scenic value are unknown.</p>
                )}
                {lengthTradeoff(routes, measureSavedLink, markers) ? <p>{lengthTradeoff(routes, measureSavedLink, markers)}</p> : null}
                {routeMissingLocalProjectNote(routes, projects) ? <p>{routeMissingLocalProjectNote(routes, projects)}</p> : null}
                {routeMissingListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope)) ? <p>{routeMissingListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope))}</p> : null}
                {routeMissingListedSitePointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope)) ? <p>{routeMissingListedSitePointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope))}</p> : null}
                {routeUnlistedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope)) ? <p>{routeUnlistedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope))}</p> : null}
                {routeMovedListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ id, x: point.x, z: point.z }] : [];
                })) ? <p>{routeMovedListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ id, x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeMatchedListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ id, x: point.x, z: point.z }] : [];
                })) ? <p>{routeMatchedListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ id, x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeEndOffListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{routeEndOffListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeEndOnListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{routeEndOnListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeWaypointOffListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{routeWaypointOffListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeWaypointOnListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{routeWaypointOnListedSiteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {listedSiteMissingRouteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope)) ? <p>{listedSiteMissingRouteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope))}</p> : null}
                {listedSiteLinkedRouteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope)) ? <p>{listedSiteLinkedRouteNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope))}</p> : null}
                {listedSiteMissingRouteEndNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{listedSiteMissingRouteEndNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {listedSiteLinkedRouteEndNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{listedSiteLinkedRouteEndNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {listedSiteMissingRouteWaypointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{listedSiteMissingRouteWaypointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {listedSiteLinkedRouteWaypointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <p>{listedSiteLinkedRouteWaypointNote(routes, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</p> : null}
                {routeMissingWaypointNote(routes) ? <p>{routeMissingWaypointNote(routes)}</p> : null}
                {routePresentWaypointNote(routes) ? <p>{routePresentWaypointNote(routes)}</p> : null}
                {routeMissingKindNote(routes) ? <p>{routeMissingKindNote(routes)}</p> : null}
                {routePresentKindNote(routes) ? <p>{routePresentKindNote(routes)}</p> : null}
                {routeMissingElevationNote(routes) ? <p>{routeMissingElevationNote(routes)}</p> : null}
                {routeMissingWorkspaceEditionNote(routes, edition) ? <p>{routeMissingWorkspaceEditionNote(routes, edition)}</p> : null}
                {routeMissingWorkspaceVersionNote(routes, versionLabel) ? <p>{routeMissingWorkspaceVersionNote(routes, versionLabel)}</p> : null}
                {routeMissingWorkspaceDimensionNote(routes, dimension) ? <p>{routeMissingWorkspaceDimensionNote(routes, dimension)}</p> : null}
                {routeMissingWorkspaceSeedNote(routes, signedSeed(seed.trim())) ? <p>{routeMissingWorkspaceSeedNote(routes, signedSeed(seed.trim()))}</p> : null}
                {routeMissingWorkspacePlacementNote(routes, placementOverride) ? <p>{routeMissingWorkspacePlacementNote(routes, placementOverride)}</p> : null}
              </form>
            ) : null}
            {tool === "terraforming" ? <Terraforming /> : null}
            {tool === "layers" ? (
              <form className="foundation-panel" onSubmit={(event) => event.preventDefault()}>
                <small>Interface layers. Not a graphics preset and not a world overlay.</small>
                <label>
                  <input
                    type="checkbox"
                    aria-label="Show view coordinates"
                    checked={layers.coordinates}
                    onChange={(event) => updateLayers({ ...layers, coordinates: event.target.checked })}
                  />
                  Show view coordinates
                </label>
                <label>
                  <input
                    type="checkbox"
                    aria-label="Show saved markers"
                    checked={layers.markers}
                    onChange={(event) => updateLayers({ ...layers, markers: event.target.checked })}
                  />
                  Show saved markers
                </label>
                <label>
                  Overlay opacity
                  <select
                    aria-label="Overlay opacity"
                    value={String(layers.opacity)}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      if (value === 50 || value === 75 || value === 100) updateLayers({ ...layers, opacity: value });
                    }}
                  >
                    <option value="100">100%</option>
                    <option value="75">75%</option>
                    <option value="50">50%</option>
                  </select>
                </label>
              </form>
            ) : null}
            {tool === "markers" ? (
              <div className="foundation-panel marker-dock">
                <small>Right-click the map to drop a marker.</small>
                <label>
                  Linked project
                  <select aria-label="Marker linked project" value={markerProjectId} onChange={(event) => setMarkerProjectId(event.target.value)}>
                    <option value="">None</option>
                    {projects.map((project) => <option key={project.id} value={project.id}>{repeatedName(projects, project)}</option>)}
                    {markerProjectId && !projects.some((project) => project.id === markerProjectId)
                      ? <option value={markerProjectId}>Saved project is not in the current list</option>
                      : null}
                  </select>
                </label>
                {markerCoordinateDifference(markers) ? <small>{markerCoordinateDifference(markers)}</small> : null}
                {markerRouteEndDifference(markers, routes) ? <small>{markerRouteEndDifference(markers, routes)}</small> : null}
                {markerMissingLocalProjectNote(markers, projects) ? <small>{markerMissingLocalProjectNote(markers, projects)}</small> : null}
                {markerMissingWorkspaceSeedNote(markers, signedSeed(seed.trim())) ? <small>{markerMissingWorkspaceSeedNote(markers, signedSeed(seed.trim()))}</small> : null}
                {markerMissingWorkspaceVersionNote(markers, versionLabel) ? <small>{markerMissingWorkspaceVersionNote(markers, versionLabel)}</small> : null}
                {markerMissingWorkspaceEditionNote(markers, edition) ? <small>{markerMissingWorkspaceEditionNote(markers, edition)}</small> : null}
                {markerMissingWorkspaceDimensionNote(markers, dimension) ? <small>{markerMissingWorkspaceDimensionNote(markers, dimension)}</small> : null}
                {markerMissingWorkspacePlacementNote(markers, placementOverride) ? <small>{markerMissingWorkspacePlacementNote(markers, placementOverride)}</small> : null}
                {markerOffListedSiteNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{markerOffListedSiteNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {markerOnListedSiteNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{markerOnListedSiteNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {listedSiteMissingMarkerNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteMissingMarkerNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {listedSiteLinkedMarkerNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                })) ? <small>{listedSiteLinkedMarkerNote(markers, visibleSiteIds(siteLimit, siteMoves, avoided, requireSlope).flatMap((id) => {
                  const point = linkedSitePoint(id, siteLimit, siteMoves, avoided, requireSlope);
                  return point ? [{ x: point.x, z: point.z }] : [];
                }))}</small> : null}
                {markerWaypointDifference(markers, routes) ? <small>{markerWaypointDifference(markers, routes)}</small> : null}
                {markerSitePointDifference(markers, routes) ? <small>{markerSitePointDifference(markers, routes)}</small> : null}
                {markerMeasureProjectDifference(markers, measureSavedLink) ? <small>{markerMeasureProjectDifference(markers, measureSavedLink)}</small> : null}
                {markerRouteProjectDifference(markers, routes) ? <small>{markerRouteProjectDifference(markers, routes)}</small> : null}
                {markerDimensionDifference(markers) ? <small>{markerDimensionDifference(markers)}</small> : null}
                {markerProjectPlacementDifference(markers) ? <small>{markerProjectPlacementDifference(markers)}</small> : null}
                {markerVersionDifference(markers) ? <small>{markerVersionDifference(markers)}</small> : null}
                {markerEditionDifference(markers) ? <small>{markerEditionDifference(markers)}</small> : null}
                {markerSeedDifference(markers) ? <small>{markerSeedDifference(markers)}</small> : null}
                {markers.map((marker) => (
                  <div key={marker.id}>
                    <button
                      type="button"
                      onClick={() => openMarkerDialog(marker, marker)}
                    >
                      {repeatedName(markers, marker)} {marker.x}, {marker.z}
                    </button>
                    <small>{chunkLabel(marker.x, marker.z)}</small>
                    {markerDimensionNote(marker.dimension, dimension) ? <small>{markerDimensionNote(marker.dimension, dimension)}</small> : null}
                    {markerVersionNote(marker.versionLabel, versionLabel) ? <small>{markerVersionNote(marker.versionLabel, versionLabel)}</small> : null}
                    {markerEditionNote(marker.edition, edition) ? <small>{markerEditionNote(marker.edition, edition)}</small> : null}
                    {markerSeedNote(marker.seed, signedSeed(seed.trim())) ? <small>{markerSeedNote(marker.seed, signedSeed(seed.trim()))}</small> : null}
                    {markerProjectNote(marker, projects) ? <small>{markerProjectNote(marker, projects)}</small> : null}
                    {markerRouteProjectNote(marker, routes) ? <small>{markerRouteProjectNote(marker, routes)}</small> : null}
                    {markerMissingRouteProjectNote(marker, routes) ? <small>{markerMissingRouteProjectNote(marker, routes)}</small> : null}
                    {markerMeasureProjectNote(marker, measureSavedLink) ? <small>{markerMeasureProjectNote(marker, measureSavedLink)}</small> : null}
                    {markerMissingMeasureProjectNote(marker, measureSavedLink) ? <small>{markerMissingMeasureProjectNote(marker, measureSavedLink)}</small> : null}
                    {missingMarkerDimensionNote(marker, markers) ? <small>{missingMarkerDimensionNote(marker, markers)}</small> : null}
                    {missingMarkerSeedNote(marker, markers) ? <small>{missingMarkerSeedNote(marker, markers)}</small> : null}
                    {missingMarkerVersionNote(marker, markers) ? <small>{missingMarkerVersionNote(marker, markers)}</small> : null}
                    {missingMarkerEditionNote(marker, markers) ? <small>{missingMarkerEditionNote(marker, markers)}</small> : null}
                    {missingMarkerPlacementNote(marker, markers) ? <small>{missingMarkerPlacementNote(marker, markers)}</small> : null}
                    {markerRouteEndNote(marker, markers, routes) ? <small>{markerRouteEndNote(marker, markers, routes)}</small> : null}
                    {markerWaypointNote(marker, markers, routes) ? <small>{markerWaypointNote(marker, markers, routes)}</small> : null}
                    {markerSitePointNote(marker, markers, routes) ? <small>{markerSitePointNote(marker, markers, routes)}</small> : null}
                    {missingMarkerProjectNote(marker, markers) ? <small>{missingMarkerProjectNote(marker, markers)}</small> : null}
                    {linkedProjectDimensionNote(marker, projects, "marker") ? <small>{linkedProjectDimensionNote(marker, projects, "marker")}</small> : null}
                    {linkedProjectSeedNote(marker, projects, "marker") ? <small>{linkedProjectSeedNote(marker, projects, "marker")}</small> : null}
                    {linkedProjectEditionNote(marker, projects, "marker") ? <small>{linkedProjectEditionNote(marker, projects, "marker")}</small> : null}
                    {linkedProjectVersionNote(marker, projects, "marker") ? <small>{linkedProjectVersionNote(marker, projects, "marker")}</small> : null}
                    <button
                      type="button"
                      onClick={() => {
                        if (!withinHorizontalWorld(marker.x, marker.z)) {
                          notify("Those coordinates are outside the horizontal world.");
                          return;
                        }
                        if (view.x === marker.x && view.z === marker.z) {
                          notify("Simulated view is already at the marker.");
                          return;
                        }
                        setView((current) => ({ ...current, x: marker.x, z: marker.z }));
                        notify("Simulated view moved to the marker. Not a generated location.");
                      }}
                    >
                      Show {repeatedName(markers, marker)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(markerMetadata(marker));
                        notify("Copied marker metadata. It has no terrain.");
                      }}
                    >
                      Copy {repeatedName(markers, marker)} metadata
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = markers.filter((item) => item.id !== marker.id);
                        if (editingMarkerId === marker.id) setEditingMarkerId(null);
                        setMarkers(next);
                        writeMarkers(window.localStorage, next);
                      }}
                    >
                      Delete {repeatedName(markers, marker)}
                    </button>
                  </div>
                ))}
                {markers.length > 0 ? <button type="button" onClick={() => {
                  clearMarkers(window.localStorage);
                  setMarkers([]);
                  setEditingMarkerId(null);
                  setMarkerDraft(null);
                  closeMarkerDialog();
                  notify("Cleared the saved markers. They were not generated locations.");
                }}>Clear saved markers</button> : null}
              </div>
            ) : null}
            {tool === "foundation" ? (
              <form
                className="foundation-panel"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!/^-?\d+$/.test(placementDraft.trim())) {
                    notify("Enter an integer first-placement Y.");
                    return;
                  }
                  const nextPlacementY = Number(placementDraft.trim());
                  if (!withinVerticalWorld(nextPlacementY, "Overworld")) {
                    notify("That height is outside the vertical world.");
                    return;
                  }
                  setPlacementOverride(nextPlacementY);
                }}
              >
                <small>Synthetic fixture. Fifty solid columns. Not a generated Minecraft world.</small>
                <small>{surfaceClassFixture.map((kind) => groundSeparation(kind).label).join(" ")} Not a world profile.</small>
                <small>{mixedColumnSentence()}</small>
                <small>{interferenceSentence(surfaceInterference(Array.from({ length: footprint.length }, () => "ground" as const)), "The fifty columns are ground.")}</small>
                <small>{interferenceSentence(surfaceInterference(surfaceClassFixture), "That labelled sample is not the footprint.")}</small>
                <small>Hand-written collision. {collisionSentence(placementCollision(collisionFixture))}</small>
                <small>Span minimum {terrainSpan(footprint).minimum}, maximum {terrainSpan(footprint).maximum}, variation {terrainSpan(footprint).variation}. Not a biome classification.</small>
                <small>{footprintSentence(specificationFootprintSize)}</small>
                <small>Recommendation objective: smallest cut plus fill, reported separately. {recommendation.tie ? "Tied; the lower ground is used." : "No tie on this fixture."}</small>
                {recommendationAllowed ? null : <p>No valid match on this fixture.</p>}
                <div><span>Applied placement Y</span><strong>{placementY === null ? "none" : placementY}</strong></div>
                <div><span>Supporting ground Y</span><strong>{placementY === null ? "none" : supportingGroundY(placementY)}</strong></div>
                <div><span>Cut</span><strong>{foundationVolumes === null ? "none" : foundationVolumes.cut}</strong></div>
                <div><span>Fill</span><strong>{foundationVolumes === null ? "none" : foundationVolumes.fill}</strong></div>
                <p>{placementOverride !== null ? "Manual override." : recommendationAllowed ? "Using the recommendation." : "The recommendation exceeds the cut plus fill limit."}</p>
                <label>
                  Maximum cut plus fill
                  <input
                    aria-label="Maximum cut plus fill"
                    inputMode="numeric"
                    value={cutFillLimitDraft}
                    onChange={(event) => setCutFillLimitDraft(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (cutFillLimitDraft.trim() === "") {
                      setCutFillLimit(null);
                      return;
                    }
                    if (!/^\d+$/.test(cutFillLimitDraft.trim())) {
                      notify("Enter a whole number for the cut plus fill limit.");
                      return;
                    }
                    setCutFillLimit(Number(cutFillLimitDraft.trim()));
                  }}
                >
                  Apply limit
                </button>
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
          {catalogIcon("compass") ? (
            <img className="compass-mark" src={catalogIcon("compass") ?? ""} alt="Compass" />
          ) : (
            <div className="compass-mark" aria-label="Compass">N</div>
          )}
          <div className="map-controls">
            <div className="zoom">
              <button type="button" aria-label="Zoom in" onClick={() => changeZoom(1)}><Plus {...iconProps} /></button>
              <button type="button" aria-label="Zoom out" onClick={() => changeZoom(-1)}><Minus {...iconProps} /></button>
            </div>
            <button type="button" aria-label="Go to spawn" onClick={() => {
              if (view.x === 0 && view.z === 0) {
                notify(prediction ? "View is already at 0, 0. Predicted biomes are approximate." : "Simulated view is already at 0, 0.");
                return;
              }
              setView((current) => ({ ...current, x: 0, z: 0 }));
              notify(prediction ? "View returned to 0, 0. Predicted biomes are approximate." : "Simulated view returned to 0, 0. Not a generated location.");
            }}><Crosshair {...iconProps} /></button>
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
            <button className="collapse" type="button" aria-expanded={!rightClosed} aria-label={rightClosed ? "Expand search" : "Collapse search"} onClick={() => setRightClosed((closed) => !closed)}>
              <PanelRightClose {...iconProps} />
            </button>
          </div>
          <div className="search-wrap" ref={searchRef}>
            <p>Catalog groups. Hiding a group removes it from search. It does not remove a saved result.</p>
            {catalogGroups.map((group) => (
              <label key={group}>
                <input
                  type="checkbox"
                  aria-label={`Show ${group}`}
                  checked={!hiddenGroups.includes(group)}
                  onChange={() => {
                    const next = hiddenGroups.includes(group)
                      ? hiddenGroups.filter((item) => item !== group)
                      : [...hiddenGroups, group];
                    setHiddenGroups(next);
                    try {
                      writeHiddenGroups(window.localStorage, next);
                    } catch {
                      notify("This browser did not keep the catalog groups.");
                    }
                  }}
                />
                {group}
              </label>
            ))}
            <button className="search-box" type="button" aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
              <Search {...iconProps} />
              <CatalogGlyph id={selection?.id ?? ""} />
              <span>{selection?.name ?? "Catalog"}</span>
              <ChevronDown {...iconProps} />
            </button>
            {searchOpen ? (
              <div className="dropdown">
                <input id={searchFieldId} autoFocus placeholder="Name or describe…" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => {
                  if (event.key === "Enter") activateFirstMatch();
                }} />
                {(() => {
                  const visible = matches.filter((hit) => !hiddenGroups.includes(hit.entry.group));
                  if (visible.length === 0) return <p>No matching catalog entries in this dimension.</p>;
                  return catalogGroups.filter((group) => !hiddenGroups.includes(group)).map((group) => {
                    const rows = visible.filter((hit) => hit.entry.group === group);
                    if (rows.length === 0) return null;
                    return (
                      <div key={group}>
                        <h3>{group}</h3>
                        {rows.map((hit) => (
                          <button key={hit.entry.id} type="button" onClick={() => chooseCatalog(hit.entry)}>
                            <CatalogGlyph id={hit.entry.id} />
                            {hit.entry.name}
                            <small>{hit.matchReason}</small>
                          </button>
                        ))}
                      </div>
                    );
                  });
                })()}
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
                <CatalogGlyph id={item.id} />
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
              <CatalogGlyph id={example?.id ?? selection?.id ?? ""} />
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
            <button className="action marker" type="button" disabled={!example} onClick={() => {
              if (!example) return;
              const exampleSeed = signedSeed(seed.trim());
              const next = [
                ...markers,
                { id: crypto.randomUUID(), name: example.name, x: example.x, z: example.z, dimension, edition, versionLabel, ...(exampleSeed ? { seed: exampleSeed } : {}), origin: "simulated" as const },
              ];
              setMarkers(next);
              try {
                writeMarkers(window.localStorage, next);
                notify("Saved a simulated marker in this browser.");
              } catch {
                notify("This browser did not keep the marker.");
              }
            }}><MapPinPlus {...iconProps} />Add marker</button>
          </div>
        </section>
      </main>
      <footer className="status">
        <span>{example ? `X: ${example.x}　Y: ${formatExample(example.y)}　Z: ${example.z}` : "Coordinates not resolved"}</span>
        <span>{prediction ? `Predicted biome: ${centerBiome?.registryId ?? "outside the sample"} · approximate` : `Biome: ${example?.biome ?? "—"}`}</span>
        {prediction ? <span>{viewGroundSentence(ground, layers.coordinates, view.x, view.z)}</span> : null}
        {prediction && cellSampleGroundSentence(centerBiome, ground?.samples ?? [], view.x, view.z, layers.coordinates)
          ? <span>{cellSampleGroundSentence(centerBiome, ground?.samples ?? [], view.x, view.z, layers.coordinates)}</span>
          : null}
        {prediction && cellExtentGroundSentence(centerBiome, ground?.samples ?? [], view.x, view.z)
          ? <span>{cellExtentGroundSentence(centerBiome, ground?.samples ?? [], view.x, view.z)}</span>
          : null}
        <span>{layers.coordinates ? (prediction ? `Predicted view X: ${view.x} Z: ${view.z}` : `Simulated view X: ${view.x} Z: ${view.z}`) : "View coordinates hidden."}</span>
        <button type="button" onClick={() => {
          const savedSeed = signedSeed(seed.trim());
          void navigator.clipboard?.writeText(viewMetadata({
            x: view.x,
            z: view.z,
            seed: savedSeed ?? "",
            dimension,
          }));
          notify("Copied the view. It has no terrain.");
        }}>Copy view</button>
        {layers.coordinates ? <span>{chunkLabel(view.x, view.z)}</span> : null}
        <span>{prediction ? `Sample zoom: ${view.zoom}×` : `Simulated zoom: ${view.zoom}×`}</span>
        <span>Scale: illustrative</span>
        <span>{prediction ? "Predicted biomes · approximate" : "Demo terrain · no live seed"}</span>
      </footer>
      {statusText ? <div className="notice panel" role="status">{statusText}</div> : null}
      <dialog ref={dialogRef} className="panel" aria-labelledby="appearance-title" onCancel={() => dialogRef.current?.close()}>
        <h2 id="appearance-title">Workspace settings</h2>
        <p>Appearance</p>
        {themes.map((item) => (
          <button key={item.id} type="button" onClick={() => chooseTheme(item.id)}>{item.label}</button>
        ))}
        <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
      </dialog>
      <dialog ref={accountDialogRef} className="panel" aria-labelledby="account-title" onCancel={() => accountDialogRef.current?.close()}>
        <h2 id="account-title">Local account</h2>
        <p>Local test only. Public registration is not open. Guests can keep using the app.</p>
        {account ? (
          <>
            <p>{account.displayName} · {account.email} · age {account.age}</p>
            <p>Fictional local identity. Not a public account.</p>
            <button type="button" onClick={() => {
              deleteLocalAccount(window.localStorage);
              setAccount(null);
            }}>Delete local account</button>
          </>
        ) : (
          <form onSubmit={(event) => {
            event.preventDefault();
            if (!/^-?\d+$/.test(accountAge.trim())) {
              notify("Enter an age from 0 to 120.");
              return;
            }
            const input = {
              displayName: accountName,
              email: accountEmail.trim(),
              age: Number(accountAge.trim()),
              parentalConsent,
            };
            const error = accountError(input);
            if (error) {
              notify(error);
              return;
            }
            const created = createLocalAccount(window.localStorage, input, crypto.randomUUID());
            setAccount(created);
            setOutbox(readOutbox(window.localStorage));
          }}>
            <label>Display name<input aria-label="Display name" value={accountName} onChange={(event) => setAccountName(event.target.value)} /></label>
            <label>Email<input aria-label="Email" value={accountEmail} onChange={(event) => setAccountEmail(event.target.value)} /></label>
            <label>Age<input aria-label="Age" value={accountAge} onChange={(event) => setAccountAge(event.target.value)} /></label>
            <label><input type="checkbox" checked={parentalConsent} onChange={(event) => setParentalConsent(event.target.checked)} /> Fictional parental consent is recorded</label>
            <button type="submit">Create local account</button>
          </form>
        )}
        <h3>Local outbox</h3>
        <p>The outbox stays in this browser after the account is deleted. Nothing is sent.</p>
        {outbox.length === 0 ? <p>No local message.</p> : outbox.map((message) => {
          const named = outbox.map((item) => ({ id: item.id, name: item.subject }));
          return (
          <div key={message.id}>
            <p>{message.to}: {message.subject}. {message.body}</p>
            <button type="button" onClick={() => {
              setOutbox(removeLocalMessage(window.localStorage, message.id));
              notify("Removed a local message. Nothing was sent.");
            }}>Remove {repeatedName(named, { id: message.id, name: message.subject })}</button>
          </div>
          );
        })}
        <button type="button" onClick={() => accountDialogRef.current?.close()}>Close</button>
      </dialog>
      <dialog ref={projectsDialogRef} className="panel" aria-labelledby="projects-title" onCancel={() => projectsDialogRef.current?.close()}>
        <h2 id="projects-title">Local projects</h2>
        <p>Saved in this browser. A project is a name, a seed, and any synthetic placement override. It is not a Minecraft world.</p>
        <form onSubmit={(event) => {
          event.preventDefault();
          const existing = editingProjectId ? projects.find((project) => project.id === editingProjectId) : undefined;
          if (editingProjectId && !existing) {
            setEditingProjectId(null);
            return;
          }
          const error = projectError({ name: projectName, seed: existing?.seed ?? seed });
          if (error) {
            notify(error);
            return;
          }
          try {
            const next = existing
              ? renameProject(window.localStorage, existing.id, projectName)
              : saveProject(window.localStorage, {
                id: crypto.randomUUID(),
                name: projectName,
                seed,
                dimension,
                edition,
                versionLabel,
                placementY: placementOverride,
              });
            setProjects(next);
            setEditingProjectId(null);
            if (existing) notify("Updated the local project.");
          } catch (caught) {
            notify(caught instanceof Error ? caught.message : "This browser did not keep the project.");
          }
        }}>
          <label>Name<input aria-label="Project name" value={projectName} onChange={(event) => setProjectName(event.target.value)} /></label>
          <button type="submit">{editingProjectId ? "Update project" : "Save local project"}</button>
          {projectDimensionDifference(projects) ? <p>{projectDimensionDifference(projects)}</p> : null}
          {projectPlacementDifference(projects) ? <p>{projectPlacementDifference(projects)}</p> : null}
          {projectMarkerLinkDifference(projects, markers) ? <p>{projectMarkerLinkDifference(projects, markers)}</p> : null}
          {projectMeasureLinkDifference(projects, measureSavedLink) ? <p>{projectMeasureLinkDifference(projects, measureSavedLink)}</p> : null}
          {projectRouteLinkDifference(projects, routes) ? <p>{projectRouteLinkDifference(projects, routes)}</p> : null}
          {projectVersionDifference(projects) ? <p>{projectVersionDifference(projects)}</p> : null}
          {projectEditionDifference(projects) ? <p>{projectEditionDifference(projects)}</p> : null}
          {projectMissingWorkspaceEditionNote(projects, edition) ? <p>{projectMissingWorkspaceEditionNote(projects, edition)}</p> : null}
          {projectMissingWorkspaceVersionNote(projects, versionLabel) ? <p>{projectMissingWorkspaceVersionNote(projects, versionLabel)}</p> : null}
          {projectMissingWorkspacePlacementNote(projects, placementOverride) ? <p>{projectMissingWorkspacePlacementNote(projects, placementOverride)}</p> : null}
          {projectSeedDifference(projects) ? <p>{projectSeedDifference(projects)}</p> : null}
        </form>
        {projects.length === 0 ? <p>No local project.</p> : projects.map((project) => (
          <div key={project.id}>
            <button type="button" onClick={() => {
              setSeed(project.seed);
              changeDimension(project.dimension);
              if (project.edition) setEdition(project.edition);
              if (project.versionLabel) setVersionLabel(project.versionLabel);
              setPlacementOverride(project.placementY ?? null);
              setPlacementDraft(String(project.placementY ?? recommendedPlacement));
              notify(project.placementY == null
                ? "Opened a local project. The map is still the synthetic fixture."
                : "Opened a local project. The saved placement is the synthetic fixture override.");
            }}>{repeatedName(projects, project)}</button>
            <p>{project.dimension} · seed {project.seed} · simulated{project.placementY == null ? "" : ` · placement Y ${project.placementY}`}{project.seed === seed.trim() ? "" : " · saved seed differs from the current seed"}</p>
            {projectDimensionNote(project.dimension, dimension) ? <p>{projectDimensionNote(project.dimension, dimension)}</p> : null}
            {projectEditionNote(project.edition, edition) ? <p>{projectEditionNote(project.edition, edition)}</p> : null}
            {projectMarkerNote(project, markers) ? <p>{projectMarkerNote(project, markers)}</p> : null}
            {projectMissingMarkerNote(project, markers) ? <p>{projectMissingMarkerNote(project, markers)}</p> : null}
            {projectMeasureNote(project, measureSavedLink) ? <p>{projectMeasureNote(project, measureSavedLink)}</p> : null}
            {projectMissingMeasureNote(project, measureSavedLink) ? <p>{projectMissingMeasureNote(project, measureSavedLink)}</p> : null}
            {projectRouteNote(project, routes) ? <p>{projectRouteNote(project, routes)}</p> : null}
            {projectMissingRouteNote(project, routes) ? <p>{projectMissingRouteNote(project, routes)}</p> : null}
            {missingProjectPlacementNote(project, projects) ? <p>{missingProjectPlacementNote(project, projects)}</p> : null}
            {missingProjectVersionNote(project, projects) ? <p>{missingProjectVersionNote(project, projects)}</p> : null}
            {missingProjectEditionNote(project, projects) ? <p>{missingProjectEditionNote(project, projects)}</p> : null}
            {projectVersionNote(project.versionLabel, versionLabel) ? <p>{projectVersionNote(project.versionLabel, versionLabel)}</p> : null}
            <button type="button" onClick={() => {
              setEditingProjectId(project.id);
              setProjectName(project.name);
            }}>Rename {repeatedName(projects, project)}</button>
            <button type="button" onClick={() => {
              void navigator.clipboard?.writeText(projectMetadata(project));
              notify("Copied project metadata. It has no terrain.");
            }}>Copy {repeatedName(projects, project)} metadata</button>
            <button type="button" onClick={() => {
              if (editingProjectId === project.id) setEditingProjectId(null);
              setProjects(deleteProject(window.localStorage, project.id));
            }}>Delete {repeatedName(projects, project)}</button>
            <button type="button" onClick={() => {
              try {
                setProjects(replaceProjectPlacement(window.localStorage, project.id, placementOverride));
                notify("Replaced the project placement. A linked route was not edited.");
              } catch (caught) {
                notify(caught instanceof Error ? caught.message : "This browser did not keep the project.");
              }
            }}>Replace {repeatedName(projects, project)} placement</button>
          </div>
        ))}
        <button type="button" onClick={() => projectsDialogRef.current?.close()}>Close</button>
      </dialog>
      <dialog ref={routeDialogRef} className="panel" aria-labelledby="route-dialog-title" onCancel={() => closeRouteDialog()}>
        <h2 id="route-dialog-title">Route</h2>
        <p>Simulated route. Not a built route.</p>
        <form onSubmit={commitRouteDialog}>
          <p>From {routeDraft ? `${routeDraft.fromX}, ${routeDraft.fromZ}` : "unknown"}</p>
          <p>To {routeDraft ? `${routeDraft.toX}, ${routeDraft.toZ}` : "unknown"}</p>
          <label>
            Kind
            <select aria-label="Route dialog kind" value={routeDialogKind} onChange={(event) => setRouteDialogKind(event.target.value)}>
              <option value="">None</option>
              <option value="road">road</option>
              <option value="bridge">bridge</option>
              <option value="tunnel">tunnel</option>
            </select>
          </label>
          <button type="submit">Save this route</button>
          <button type="button" onClick={() => closeRouteDialog()}>Cancel</button>
        </form>
      </dialog>
      <dialog ref={markerDialogRef} className="panel" aria-labelledby="marker-title" onCancel={() => closeMarkerDialog()}>
        <h2 id="marker-title">Marker</h2>
        <p>Simulated marker. Not a generated location.</p>
        <form onSubmit={commitMarker}>
          <label>Name<input aria-label="Marker name" value={markerName} onChange={(event) => setMarkerName(event.target.value)} /></label>
          <label>
            Colour
            <select aria-label="Marker colour" value={markerColor} onChange={(event) => {
              const next = markerColors.find((color) => color === event.target.value);
              if (next) setMarkerColor(next);
            }}>
              {markerColors.map((color) => <option key={color} value={color}>{markerColorLabel(color)}</option>)}
            </select>
          </label>
          <p>X {markerDraft?.x ?? "unknown"}</p>
          <p>Y {markerDraft ? markerHeightLabel(markerDraft.x, markerDraft.z) : "unknown"}</p>
          <p>Z {markerDraft?.z ?? "unknown"}</p>
          <p>Biome {markerDraft ? markerBiomeLabel(markerDraft.x, markerDraft.z) : "unknown"}</p>
          <button type="submit">{editingMarkerId ? "Update marker" : "Save marker here"}</button>
          <button type="button" onClick={() => closeMarkerDialog()}>Cancel</button>
        </form>
      </dialog>
      <dialog ref={helpDialogRef} className="panel" aria-labelledby="help-title" onCancel={() => helpDialogRef.current?.close()}>
        <h2 id="help-title">Local testing</h2>
        <p>The map picture is a synthetic height fixture. It is not a generated Minecraft world.</p>
        <p>A collapsed tools sidebar and a collapsed search stay collapsed in this browser.</p>
        <p>A collapsed tools sidebar keeps each tool name.</p>
        <p>The open tool stays in this browser.</p>
        <p>The open tool stays pressed.</p>
        <p>Generate asks the local adapter for approximate stored-cell biomes. Overworld ground is a separate approximate density sample. Water and vegetation stay unsupported.</p>
        <p>The status names approximate ground Y when that sample covers the view column. A column outside the sample stays unknown. Hiding view coordinates hides the number. It is not a validated surface.</p>
        <p>A density sample can name ground Y at a measured end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The distance stays horizontal.</p>
        <p>A density sample can name ground Y at a route end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The length stays horizontal.</p>
        <p>A density sample can name ground Y at a marker when that sample covers the marker column. The pin being placed uses the same rule. Hiding view coordinates hides the number, and hiding marker names hides the map sentence. The marker stays where it was saved.</p>
        <p>A density sample can name ground Y at a waypoint when that sample covers the waypoint column. A column outside the sample stays unnamed. Hiding view coordinates hides the number. The distance and the length stay horizontal.</p>
        <p>The map names approximate ground at a saved measurement or a saved route when the sample covers that column. A column outside the sample stays off that sentence. Hiding view coordinates hides the number. The saved line is not recalculated.</p>
        <p>The map names approximate ground on the line being placed when the sample covers that column. A column outside the sample stays off that sentence. The line stays horizontal.</p>
        <p>When the view sits inside a sampled cell but not on the sampled column, the status names that cell sample and says it is not this column. Hiding view coordinates hides those numbers.</p>
        <p>When the view is the sampled column, the picture still uses that sample for every column in the cell. The status does not give those other columns a ground Y.</p>
        <p>A saved marker inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it, and hiding view coordinates hides the numbers. The marker stays.</p>
        <p>A saved measurement or route point inside a sampled cell but not on the sampled column is named with that cell sample. The line being placed uses the same rule. Hiding view coordinates hides the numbers. The distance and the length stay horizontal.</p>
        <p>The pin being placed inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it. The pin is not saved until the marker is.</p>
        <p>The density sample does not place snow or ice.</p>
        <p>The density sample does not place snowy trees.</p>
        <p>A snowy plains cell names freeze_top_layer and trees_snowy as placements that were not run. Any other biome leaves those names off the map.</p>
        <p>A snowy plains cell also names the missing temperature modifier. A frozen ocean cell names the frozen modifier and that the density sample does not return ice. Any other biome leaves that note off the map.</p>
        <p>The marker dialog adds that cell note to the pin's biome. A plains pin stays predicted and approximate. The pin is not saved until the marker is.</p>
        <p>A saved marker in one of those cells is named on the map with that note. The pin being placed is named the same way. Hiding saved markers hides both. The saved marker stays where it is.</p>
        <p>A saved measurement or route point in one of those cells is named with that note. The line being placed uses the same note. The distance and the length stay horizontal.</p>
        <p>A listed site inside one of those cells is named with that note. A site outside the cell stays off the sentence. The site is not moved.</p>
        <p>If the map picture stops, saved work stays in this browser. Reload the page to draw it again. Zoom and pan wait for that reload. The zoom step stays until that reload. The status keeps that notice until the reload. The picture is not a generated world.</p>
        <p>A beach or river cell names whether the selected version's surface rule covers that biome. The sampler stays unchanged. Any other biome leaves that note off the map.</p>
        <p>Catalog matches have no world coordinate. Markers, projects, and accounts stay in this browser.</p>
        <p>Choosing Markers lets a right-click drop a marker and open its name, colour, and coordinates. The marker stays in this browser.</p>
        <p>The pin appears before the marker is saved. The map names that pin and its colour. Cancelling removes the pin.</p>
        <p>The map names a saved marker's colour. Hiding marker names hides that sentence.</p>
        <p>Choosing Measure lets a right-click set the start and the next right-click set the end. Shift-right-click adds another waypoint. The distance stays horizontal.</p>
        <p>Choosing Infrastructure lets a right-click set the start and the next right-click set the end. The dialog asks for a road, a bridge, or a tunnel. The length stays horizontal.</p>
        <p>The measure line and the route line follow the chosen horizontal points. They are not a path through the world.</p>
        <p>A saved road, bridge, or tunnel keeps that kind on its line. The line being placed is dashed. The length stays horizontal.</p>
        <p>A saved measurement keeps a solid line. The line being placed stays dashed. The distance stays horizontal.</p>
        <p>A saved measurement and a saved route stay on the map when another tool is open. The line being placed stays in its tool.</p>
        <p>The map names a saved measurement and a saved route. Hiding view coordinates hides those numbers. The lines stay horizontal.</p>
        <p>The map names a saved route waypoint. Hiding view coordinates still says that a waypoint is saved. The length stays horizontal.</p>
        <p>The map names a saved measurement waypoint. Hiding view coordinates still says how many waypoints are saved. The distance stays horizontal.</p>
        <p>The map names the measurement or route being placed. The route uses the name in the field. While its dialog is open, the map uses the kind chosen there. That name stays in its tool. The line stays horizontal.</p>
        <p>A saved route and a measurement use horizontal length. Either can include one waypoint. Elevation is unknown. The chunk label follows the view and is not a generated chunk.</p>
        <p>A measurement, a route, a marker, and a planning site name the chunk that contains those coordinates. Hiding view coordinates hides the view chunk.</p>
        <p>The view can move to a saved marker without moving the marker. A route names a linked site's chunk only while that site is listed.</p>
        <p>The view says when it is at a saved marker. Hiding marker names hides that sentence. A visible planning site can move the view, and that control goes away when the site leaves the list.</p>
        <p>Moving a linked planning site flags the route and keeps the saved ends.</p>
        <p>Unknown air in the hand-written basement stays unknown until it is explicitly counted. The footprint is not flattened.</p>
        <p>The hand-written layer shows its mirror. That mirror is not a schematic file.</p>
        <p>The quarter-turn control turns the hand-written layer. Zero leaves that layer as written.</p>
        <p>The hand-written placement uses integer coordinates. Reset restores quarter turns, the mirror, and that placement. The unknown-air choice, the half, and the waterlogged value stay.</p>
        <p>A hand-written half and waterlogged value stay through a mirror and a quarter turn. They are not block states from a file.</p>
        <p>A hand-written placement height stays inside the current dimension.</p>
        <p>A quarter turn lists each hand-written cell at its placement. It is not a file transform.</p>
        <p>A saved route can name a proposed elevation. Ground elevation stays unknown.</p>
        <p>A hand-written bridge can name a proposed clearance. It is not a measured clearance.</p>
        <p>A hand-written tunnel can name a proposed excavation. It is not a measured excavation.</p>
        <p>A saved measurement can name a proposed elevation. Ground elevation stays unknown.</p>
        <p>A saved measurement whose proposed elevation differs from its linked project placement says so. The distance is not recalculated.</p>
        <p>A saved measurement whose proposed elevation matches its linked project placement says so. The distance is not recalculated.</p>
        <p>A saved measurement whose linked project is also linked from a marker says so. The distance is not recalculated.</p>
        <p>A saved measurement whose linked project is not linked from a saved route says so. The distance is not recalculated.</p>
        <p>A saved measurement whose linked project is not linked from a saved marker says so. The distance is not recalculated.</p>
        <p>A saved measurement with no linked project says so when a local project exists. The distance is not recalculated.</p>
        <p>A saved measurement with no project placement says so when an elevation is applied. The distance is not recalculated.</p>
        <p>A saved measurement with an end off a listed site says so when a site is listed. The distance is not recalculated.</p>
        <p>A saved measurement with an end at a listed site says so when a site is listed. The distance is not recalculated.</p>
        <p>A listed site that no measured end uses says so when a measurement is saved. The distance is not recalculated.</p>
        <p>A listed site that a measured end uses says so when a measurement is saved. The distance is not recalculated.</p>
        <p>A listed site that no measured waypoint uses says so when a measurement is saved. The distance is not recalculated.</p>
        <p>A listed site that a measured waypoint uses says so when a measurement is saved. The distance is not recalculated.</p>
        <p>A saved measurement with a waypoint off a listed site says so when a site is listed. The distance is not recalculated.</p>
        <p>A saved measurement with a waypoint at a listed site says so when a site is listed. The distance is not recalculated.</p>
        <p>A cut plus fill limit stays in this browser. Clearing it shows the recommendation again.</p>
        <p>A saved hand-written transform stays in this browser. The schematic file is missing, so that transform is not a preview.</p>
        <p>A malformed hand-written transform is discarded. The schematic file is still missing.</p>
        <p>A suggested placement can be used or replaced with other integer coordinates. It is not a schematic file.</p>
        <p>The terraforming readout can show the original fixture or a virtual change. The map is not changed.</p>
        <p>A virtual earthwork readout stays in this browser. The map is not changed.</p>
        <p>Avoiding a planning site removes it from the list. A linked route stays and says the site is not listed.</p>
        <p>Preferring ground-64 puts that site first. The preference is not a suitability percentage.</p>
        <p>An empty site list says why. It does not clear the limit or an avoid choice.</p>
        <p>A site limit, an avoid choice, and a preference stay in this browser.</p>
        <p>Requiring a classified slope removes the fixture sites because the slope is unknown.</p>
        <p>Moving a planning site stays in this browser until the fixture positions are restored.</p>
        <p>The hand-written facing turns with the layer and flips east and west when mirrored. It is not a block state from a file.</p>
        <p>A completed measurement stays in this browser. It is not a Minecraft path.</p>
        <p>The hand-written search says whether its defined area is covered. It is not a world search.</p>
        <p>A search mode, a clearance label, and covered cells stay in this browser. They are not a world search.</p>
        <p>A saved measurement names when the version differs. The distance is not recalculated.</p>
        <p>A saved measurement with no version says so when the workspace has a version. The distance is not recalculated.</p>
        <p>A saved measurement names when the edition differs. The distance is not recalculated.</p>
        <p>A saved measurement with no edition says so when the workspace has an edition. The distance is not recalculated.</p>
        <p>A saved measurement names when the seed differs. The distance is not recalculated.</p>
        <p>A saved measurement with no seed says so when the workspace has a seed. The distance is not recalculated.</p>
        <p>A saved measurement names when the dimension differs. The distance is not recalculated.</p>
        <p>A saved measurement with no dimension says so when the workspace has a dimension. The distance is not recalculated.</p>
        <p>A saved measurement with no waypoint says so. The distance is not recalculated.</p>
        <p>A saved measurement with a waypoint says so. The distance is not recalculated.</p>
        <p>A saved measurement can be cleared from this browser. It is not a Minecraft path.</p>
        <p>Copying a measurement copies its ends, waypoint, seed, dimension, edition, version, a proposed elevation when one is saved, and a linked project when one is saved. It does not copy terrain.</p>
        <p>A saved measurement can name a local project. A later placement change flags that measurement and leaves the saved distance.</p>
        <p>An applied elevation stays in this browser. Restoring the recommendation clears it.</p>
        <p>A saved marker names when the dimension differs. The coordinates are not moved.</p>
        <p>A saved marker names when the version differs. The coordinates are not moved.</p>
        <p>A saved marker names when the edition differs. The coordinates are not moved.</p>
        <p>A saved marker names when the seed differs. The coordinates are not moved.</p>
        <p>Copying a marker copies its name, coordinates, dimension, seed, edition, version, and a linked project when one is saved. It does not copy terrain.</p>
        <p>A saved marker can name a local project. A later placement change flags that marker and leaves its coordinates.</p>
        <p>A saved marker whose linked project is also linked from a route says so. The marker is not moved.</p>
        <p>A saved marker whose linked project is not linked from a saved route says so. The marker is not moved.</p>
        <p>A saved marker whose linked project is also linked from the measurement says so. The marker is not moved.</p>
        <p>A saved marker whose linked project is not the measurement project says so. The marker is not moved.</p>
        <p>Saved markers whose linked projects are not all the measurement project say so. The markers stay.</p>
        <p>Saved markers whose linked projects are not all linked from a route say so. The markers stay.</p>
        <p>A saved marker with no dimension says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no dimension say so when the workspace has a dimension. The markers are not moved.</p>
        <p>A saved marker with no seed says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no seed say so when the workspace has a seed. The markers are not moved.</p>
        <p>A saved marker with no version says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no version say so when the workspace has a version. The markers are not moved.</p>
        <p>A saved marker with no edition says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no edition say so when the workspace has an edition. The markers are not moved.</p>
        <p>A saved marker linked to a project with no placement says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no project placement say so when an elevation is applied. The markers are not moved.</p>
        <p>Saved markers that are not at a listed site say so when a site is listed. The markers are not moved.</p>
        <p>Saved markers that are at a listed site say so when a site is listed. The markers are not moved.</p>
        <p>A listed site that no saved marker uses says so when a marker is saved. The markers are not moved.</p>
        <p>A listed site that a saved marker uses says so when a marker is saved. The markers are not moved.</p>
        <p>A saved marker at a saved route end is named. The marker is not moved.</p>
        <p>A saved marker at a saved waypoint is named. The marker is not moved.</p>
        <p>A saved marker at a saved site point is named. The marker is not moved.</p>
        <p>A saved marker with no linked project says so when another saved marker has one. The marker was not moved.</p>
        <p>Saved markers with no linked project say so when a local project exists. The markers are not moved.</p>
        <p>Saved markers that are not all at the same coordinates say so. The markers were not moved.</p>
        <p>Saved markers that are not all at a route end say so. The markers stay.</p>
        <p>Saved markers that are not all at a waypoint say so. The markers stay.</p>
        <p>Saved markers that are not all at a site point say so. The markers stay.</p>
        <p>Saved markers that were not all saved for the same dimension say so. The markers were not moved.</p>
        <p>Saved markers whose linked projects were saved with different placements say so. The markers were not moved.</p>
        <p>Saved markers that were not all saved for the same version say so. The markers were not moved.</p>
        <p>Saved markers that were not all saved for the same edition say so. The markers were not moved.</p>
        <p>Saved markers that were not all saved for the same seed say so. The markers were not moved.</p>
        <p>Saved projects that were not all saved for the same dimension say so. The projects were not changed.</p>
        <p>Saved projects saved with different placements say so. The projects were not changed.</p>
        <p>Saved projects that are not all linked from a marker say so. The projects stay.</p>
        <p>Saved projects that are not all linked from the measurement say so. The projects stay.</p>
        <p>A saved project that is the measurement project says so. The project is not changed.</p>
        <p>A saved project that is not the measurement project says so. The project is not changed.</p>
        <p>A saved project that is linked from a route says so. The project is not changed.</p>
        <p>A saved project that is not linked from a saved route says so. The project is not changed.</p>
        <p>A saved project that is linked from a marker says so. The project is not changed.</p>
        <p>A saved project that is not linked from a saved marker says so. The project is not changed.</p>
        <p>Saved projects that are not all linked from a route say so. The projects stay.</p>
        <p>Saved projects that were not all saved for the same version say so. The projects were not changed.</p>
        <p>A saved project with no placement says so when another saved project has one. The project was not changed.</p>
        <p>Saved projects with no placement say so when an elevation is applied. The projects are not changed.</p>
        <p>A saved project with no version says so when another saved project has one. The project was not changed.</p>
        <p>Saved projects with no version say so when the workspace has a version. The projects are not changed.</p>
        <p>A saved project with no edition says so when another saved project has one. The project was not changed.</p>
        <p>Saved projects with no edition say so when the workspace has an edition. The projects are not changed.</p>
        <p>Saved projects that were not all saved for the same edition say so. The projects were not changed.</p>
        <p>Saved projects that were not all saved for the same seed say so. The projects were not changed.</p>
        <p>A linked project in another dimension is named. The saved route, measurement, and marker stay.</p>
        <p>A linked project saved for another seed is named. The saved route, measurement, and marker stay.</p>
        <p>A linked project saved for another edition is named. The saved route, measurement, and marker stay.</p>
        <p>A linked project saved for another version is named. The saved route, measurement, and marker stay.</p>
        <p>Saved routes that do not all use the same ends say so. The lengths stay horizontal.</p>
        <p>Saved routes with different seeds say so. The lengths stay horizontal.</p>
        <p>Saved routes with different dimensions say so. The lengths stay horizontal.</p>
        <p>Saved routes with different editions say so. The lengths stay horizontal.</p>
        <p>Saved routes with different versions say so. The lengths stay horizontal.</p>
        <p>Saved routes with different kinds say so. A kind is not a built route, and the length stays horizontal.</p>
        <p>When more than one saved route shares the shortest horizontal length, each of those routes is named. That tie is not a preference.</p>
        <p>Saved routes that do not all include a waypoint say so. Different waypoints say so. The lengths stay horizontal.</p>
        <p>Saved routes whose waypoints are not all on an end say so. The lengths stay horizontal.</p>
        <p>Saved routes that do not all name a proposed elevation say so. Different proposed elevations say so. Ground elevation stays unknown, and the lengths stay horizontal.</p>
        <p>Deleting a local account leaves the outbox in this browser. Nothing is sent.</p>
        <p>A local outbox message can be removed from this browser. Nothing is sent.</p>
        <p>A repeated outbox subject is numbered on its remove control. The saved subject stays. Nothing is sent.</p>
        <p>The two listed sites say how far apart they are and whether cut and fill differ.</p>
        <p>A saved route names when the version differs. The length is not recalculated.</p>
        <p>A saved route names when the edition differs. The length is not recalculated.</p>
        <p>A saved route names when the seed differs. The length is not recalculated.</p>
        <p>Two hand-written regions keep a fixed offset, including a negative coordinate. That offset is not read from a schematic file.</p>
        <p>A hand-written bridge names its horizontal span. Clearance stays unknown. It is not a built route.</p>
        <p>A hand-written tunnel names its horizontal length. Excavation stays unknown. It is not a built route.</p>
        <p>A hand-written rail accepts a straight step and one turn. A diagonal step is not a connection. It is not a placed rail.</p>
        <p>Two saved routes say which is longer by horizontal length. That difference is not a construction cost.</p>
        <p>Two saved routes of the same horizontal length say so. That is not a construction cost.</p>
        <p>A repeated route name is numbered on its controls. The saved name stays.</p>
        <p>A repeated route name is numbered on its length summary. The saved name stays.</p>
        <p>A repeated route name is numbered in the length comparison. The saved name stays.</p>
        <p>A saved route that includes one waypoint says so on its length summary. The length stays horizontal.</p>
        <p>A saved route that uses the measured ends is named. The distance is not recalculated.</p>
        <p>A saved route that uses the measured waypoint is named. The distance is not recalculated.</p>
        <p>A saved route with an end at the measured waypoint is named. The distance is not recalculated.</p>
        <p>A saved route with a waypoint at a measured end is named. The distance is not recalculated.</p>
        <p>A saved site point at the measured waypoint is named. The site point is not moved.</p>
        <p>A saved marker at a measured end is named. The marker is not moved.</p>
        <p>A saved marker at the measured waypoint is named. The marker is not moved.</p>
        <p>A saved site point at a measured end is named. The site point is not moved.</p>
        <p>A saved measurement that includes one waypoint says so beside its distance. The distance stays horizontal.</p>
        <p>A saved waypoint at a measured end is named. The distance is not recalculated.</p>
        <p>A saved measurement whose ends are the same point and whose waypoint leaves that point says so. The distance is not recalculated.</p>
        <p>Saved routes with different saved site points say so. The lengths stay horizontal.</p>
        <p>Saved routes whose site points are not all on an end say so. The lengths stay horizontal.</p>
        <p>Saved routes whose site points are not all at the waypoint say so. The lengths stay horizontal.</p>
        <p>A saved site point at a route end is named. The site point is not moved.</p>
        <p>A saved site point at a waypoint is named. The site point is not moved.</p>
        <p>A saved waypoint at a route end is named. The length is not recalculated.</p>
        <p>A saved route whose ends are the same point and whose waypoint leaves that point says so. The length is not recalculated.</p>
        <p>A saved route whose proposed elevation differs from its linked project placement says so. The route is not changed.</p>
        <p>A saved route whose proposed elevation matches its linked project placement says so. The route is not changed.</p>
        <p>A saved route whose linked project is also linked from a marker says so. The route is not changed.</p>
        <p>A saved route whose linked project is not linked from a saved marker says so. The route is not changed.</p>
        <p>A saved route whose linked project is also linked from the measurement says so. The route is not changed.</p>
        <p>A saved route whose linked project is not the measurement project says so. The route is not changed.</p>
        <p>Saved routes whose linked projects are not all the measurement project say so. The lengths stay horizontal.</p>
        <p>Saved routes whose linked projects are not all linked from a marker say so. The lengths stay horizontal.</p>
        <p>Saved routes whose proposed elevations are not all the same as their linked project placements say so. The lengths stay horizontal.</p>
        <p>Saved routes linked to different sites say so. The lengths stay horizontal.</p>
        <p>A saved route with a linked site and no saved point says so when another saved route has a point. The ends stay.</p>
        <p>A saved route with no linked site says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no linked site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes with no site point say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes that name an unlisted site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes whose site point differs from the listed site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes whose site point matches the listed site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes with an end off a listed site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes with an end at a listed site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes with a waypoint off a listed site say so when a site is listed. The routes are not changed.</p>
        <p>Saved routes with a waypoint at a listed site say so when a site is listed. The routes are not changed.</p>
        <p>A listed site that no saved route names says so when a route is saved. The routes are not changed.</p>
        <p>A listed site that a saved route names says so when a route is saved. The routes are not changed.</p>
        <p>A listed site that no saved route end uses says so when a route is saved. The routes are not changed.</p>
        <p>A listed site that a saved route end uses says so when a route is saved. The routes are not changed.</p>
        <p>A listed site that no saved waypoint uses says so when a route is saved. The routes are not changed.</p>
        <p>A listed site that a saved waypoint uses says so when a route is saved. The routes are not changed.</p>
        <p>Saved routes with no waypoint say so when a route is saved. The routes are not changed.</p>
        <p>Saved routes with a waypoint say so when a route is saved. The routes are not changed.</p>
        <p>Saved routes with no kind say so when a route is saved. The routes are not changed.</p>
        <p>Saved routes with a kind say so when a route is saved. The routes are not changed.</p>
        <p>Saved routes with no proposed elevation say so when a route is saved. The routes are not changed.</p>
        <p>A saved route with no proposed elevation says so when another saved route has one. The length stays horizontal.</p>
        <p>A saved route with no waypoint says so when another saved route has one. The ends stay.</p>
        <p>A saved route with no kind says so when another saved route has one. The ends stay.</p>
        <p>A saved route with no dimension says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no dimension say so when the workspace has a dimension. The routes are not changed.</p>
        <p>A saved route with no seed says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no seed say so when the workspace has a seed. The routes are not changed.</p>
        <p>A saved route with no version says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no version say so when the workspace has a version. The routes are not changed.</p>
        <p>A saved route with no edition says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no edition say so when the workspace has an edition. The routes are not changed.</p>
        <p>A saved route linked to a project with no placement says so when another saved route has one. The ends stay.</p>
        <p>Saved routes with no project placement say so when an elevation is applied. The routes are not changed.</p>
        <p>A saved route with no linked project says so when another saved route has one. The ends stay. The projects are not changed.</p>
        <p>Saved routes with no linked project say so when a local project exists. The routes are not changed.</p>
        <p>Saved routes whose linked projects were saved with different placements say so. The lengths stay horizontal. The projects are not changed.</p>
        <p>Saved routes linked to different projects say so. The lengths stay horizontal. The projects are not changed.</p>
        <p>A repeated marker name is numbered on its controls. The saved name stays.</p>
        <p>A repeated project name is numbered on its controls. The saved name stays.</p>
        <p>More than two saved routes name how many were compared. When every length matches, all of them are counted.</p>
        <p>Fewer than two saved routes still leave construction effort and scenic value unknown.</p>
        <p>An account uses a fictional @example.com address. Its message stays in the local outbox.</p>
        <p>One labelled column can be water and vegetation together. Neither label becomes ground.</p>
        <p>Unknown surface is counted apart from water, trees, and structures.</p>
        <p>Copying a local project copies its name, seed, dimension, placement, edition, and version. It does not copy terrain.</p>
        <p>A local project names when its edition differs. Opening it does not generate a world.</p>
        <p>A local project names when its version differs. Opening it does not generate a world.</p>
        <p>The hand-written layer states its cell count and a limit. A larger layer is not loaded. It is not a schematic file.</p>
        <p>A stored name can be at most 80 characters. A longer name is not saved.</p>
        <p>The hand-written hinge starts on the left. A mirror flips it, and a quarter turn does not. It is not a block state from a file.</p>
        <p>A display name uses that same 80-character limit. A longer name does not create an account.</p>
        <p>A saved route can name a road, a bridge, or a tunnel. That label does not change the length.</p>
        <p>A saved route names when the dimension differs. The length is not recalculated.</p>
        <p>Copying a route copies its name, ends, kind, seed, dimension, edition, version, a waypoint when one is saved, a proposed elevation when one is saved, a linked project when one is saved, and a linked site when one is saved. It does not copy terrain.</p>
        <p>A saved route can name a local project. A later placement change flags that route and leaves the saved ends.</p>
        <p>A fictional address can be at most 80 characters. A longer address does not create an account.</p>
        <p>A local project names when its dimension differs. The project is not changed.</p>
        <p>A local outbox message can be at most 80 characters. A longer message is not kept.</p>
        <p>Saving the workspace keeps the edition and version choice. Bedrock still does not generate a world.</p>
        <p>Saving the workspace keeps a decimal seed. Another seed is not saved.</p>
        <p>Saved routes can be cleared from this browser. They are not built routes.</p>
        <p>Saved markers can be cleared from this browser. They are not generated locations.</p>
        <p>Site choices can be restored. The view is not moved, and it is not a world search.</p>
        <p>Go and placement stay inside the horizontal world. A coordinate past that edge is not used.</p>
        <p>Copying the view copies its coordinates, seed, and dimension. It does not copy terrain.</p>
        <p>A saved marker, route, measurement, or moved site outside the horizontal world is not kept.</p>
        <p>A saved seed that is not a decimal string is not used. The rest of the workspace stays.</p>
        <p>A measurement with the same ends says so. The distance stays.</p>
        <p>A project seed must be a decimal string inside the seed range. Another seed is not saved.</p>
        <p>Zoom stops at 1× and 8×. It does not keep going.</p>
        <p>Go to spawn stays put when the view is already at 0, 0.</p>
        <p>Enter chooses the first catalog match. No match leaves the selection unchanged.</p>
        <p>A hand-written gap does not count air as required fill. Unknown stays unknown.</p>
        <p>Public sharing and outbound mail are not connected.</p>
        <button type="button" onClick={() => helpDialogRef.current?.close()}>Close</button>
      </dialog>
    </>
  );
}
