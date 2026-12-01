import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import type { Project } from '../types';
import { defaultRealProjects } from '../services/projectsService';
import {
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Compass,
  ArrowLeft,
  ZoomIn,
  MapPin,
  CheckCircle2,
  Layers,
  X,
  Eye,
} from 'lucide-react';

interface ThreeCircularGalleryProps {
  onOpenProject?: (project: Project) => void;
  projects?: Project[];
  title?: string;
  subtitle?: string;
  sectionNumber?: string;
  totalPortfolioCount?: number;
}

// ---------------------------------------------------------------------------
// PROCEDURAL ARCHITECTURAL TEXTURES (PLASTER PANELS, HONED STONE FLOOR, PLACARDS)
// ---------------------------------------------------------------------------

/**
 * Generates warm architectural plaster wall texture with subtle vertical panel joints,
 * matching the sculpted curved museum walls in the reference photography.
 */
function createPlasterWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base warm museum ivory
  ctx.fillStyle = '#F5F1E9';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical architectural shadow-gap seams & tonal variation
  for (let i = 0; i < 4; i++) {
    const x = i * 128;
    const grad = ctx.createLinearGradient(x, 0, x + 128, 0);
    grad.addColorStop(0, '#EDE7DC');
    grad.addColorStop(0.03, '#F6F2EA');
    grad.addColorStop(0.5, '#F5F1E9');
    grad.addColorStop(0.97, '#F3EEE5');
    grad.addColorStop(1, '#E6DFD2');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 128, 512);

    ctx.fillStyle = 'rgba(114, 86, 63, 0.14)';
    ctx.fillRect(x, 0, 2, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(14, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates honed architectural slate-grey stone floor texture so the floor catches
 * light naturally with realistic stone sheen rather than rendering flat black.
 */
function createHonedStoneFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#625E59';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle stone veining & tile joints
  for (let i = 0; i < 180; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const w = 30 + (i % 65);
    const h = 4 + (i % 14);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 241, 233, 0.04)' : 'rgba(32, 27, 24, 0.06)';
    ctx.fillRect(x, y, w, h);
  }

  // Faint radial slab lines
  ctx.strokeStyle = 'rgba(35, 30, 27, 0.18)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 20);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates solid outer sculptural canopy wall (inner curved face + thick top coping + rear face)
 * arching gracefully inward at the top to form the overhanging museum canopy lip.
 */
function createOuterCanopyWallGeo(
  rBase: number,
  rTopOffset: number,
  wallThickness: number,
  height: number,
  curveStartHeight: number,
  thetaStart: number,
  thetaLength: number,
  segmentsTheta: number,
  segmentsY: number
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const ringPointsCount = segmentsY * 2 + 2;

  for (let i = 0; i <= segmentsTheta; i++) {
    const u = i / segmentsTheta;
    const theta = thetaStart + u * thetaLength;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    // Front face (bottom -> top)
    for (let j = 0; j <= segmentsY; j++) {
      const v = j / segmentsY;
      const y = v * height;
      let r = rBase;
      if (y > curveStartHeight) {
        const t = (y - curveStartHeight) / (height - curveStartHeight);
        r = rBase - rTopOffset * (1 - Math.cos(t * Math.PI * 0.5));
      }
      positions.push(r * sinT, y, r * cosT);
      uvs.push(u, v);
    }

    // Rear / top-coping face (top -> bottom along outer thick profile)
    for (let j = segmentsY; j >= 0; j--) {
      const v = j / segmentsY;
      const y = v * height;
      let r = rBase + wallThickness;
      if (y > curveStartHeight) {
        const t = (y - curveStartHeight) / (height - curveStartHeight);
        r = rBase + wallThickness - rTopOffset * (1 - Math.cos(t * Math.PI * 0.5));
      }
      positions.push(r * sinT, y, r * cosT);
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < segmentsTheta; i++) {
    const colA = i * ringPointsCount;
    const colB = (i + 1) * ringPointsCount;
    for (let k = 0; k < ringPointsCount - 1; k++) {
      const a = colA + k;
      const b = colA + k + 1;
      const c = colB + k + 1;
      const d = colB + k;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates solid inner sculpted trumpet/tulip wall (outer-facing curved face + thick top coping + inner core).
 */
function createInnerFlaredWallGeo(
  rBase: number,
  rTopOffset: number,
  wallThickness: number,
  height: number,
  curveStartHeight: number,
  thetaStart: number,
  thetaLength: number,
  segmentsTheta: number,
  segmentsY: number
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const ringPointsCount = segmentsY * 2 + 2;

  for (let i = 0; i <= segmentsTheta; i++) {
    const u = i / segmentsTheta;
    const theta = thetaStart + u * thetaLength;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    // Outer-facing corridor wall (bottom -> top)
    for (let j = 0; j <= segmentsY; j++) {
      const v = j / segmentsY;
      const y = v * height;
      let r = rBase;
      if (y > curveStartHeight) {
        const t = (y - curveStartHeight) / (height - curveStartHeight);
        r = rBase + rTopOffset * (1 - Math.cos(t * Math.PI * 0.5));
      }
      positions.push(r * sinT, y, r * cosT);
      uvs.push(u, v);
    }

    // Top coping & core return (top -> bottom)
    for (let j = segmentsY; j >= 0; j--) {
      const v = j / segmentsY;
      const y = v * height;
      let r = Math.max(2, rBase - wallThickness);
      if (y > curveStartHeight) {
        const t = (y - curveStartHeight) / (height - curveStartHeight);
        r = Math.max(2, rBase - wallThickness + rTopOffset * (1 - Math.cos(t * Math.PI * 0.5)));
      }
      positions.push(r * sinT, y, r * cosT);
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < segmentsTheta; i++) {
    const colA = i * ringPointsCount;
    const colB = (i + 1) * ringPointsCount;
    for (let k = 0; k < ringPointsCount - 1; k++) {
      const a = colA + k;
      const b = colA + k + 1;
      const c = colB + k + 1;
      const d = colB + k;
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates curved annular floor ring with matching (r sinθ, z = r cosθ) parameterization.
 */
function createCurvedRingGeo(
  rInner: number,
  rOuter: number,
  yHeight: number,
  thetaStart: number,
  thetaLength: number,
  segments: number,
  faceDown = false
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const theta = thetaStart + u * thetaLength;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    positions.push(rInner * sinT, yHeight, rInner * cosT);
    uvs.push(0, u);

    positions.push(rOuter * sinT, yHeight, rOuter * cosT);
    uvs.push(1, u);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2 + 1;
    const d = (i + 1) * 2;

    if (faceDown) {
      indices.push(a, d, b);
      indices.push(b, d, c);
    } else {
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an architectural museum placard texture for each project.
 */
function createMuseumPlacardTexture(project: Project, stationNumber: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FCFAF7';
  ctx.fillRect(0, 0, 1024, 1440);

  ctx.strokeStyle = '#E2D8C8';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 976, 1392);

  ctx.fillStyle = '#A68B62';
  ctx.fillRect(88, 100, 848, 8);

  ctx.font = 'bold 32px "Source Sans 3", sans-serif';
  ctx.fillStyle = '#72563F';
  ctx.fillText(`EXHIBITION ${stationNumber} • KK INTERIORS`, 88, 185);

  ctx.font = '26px "Source Sans 3", sans-serif';
  ctx.fillStyle = '#A68B62';
  ctx.fillText('ARCHITECTURAL STUDIO • NASHIK', 88, 240);

  // Project Title
  ctx.font = '56px "Lora", Georgia, serif';
  ctx.fillStyle = '#29231F';
  const words = project.title.split(' ');
  let line = '';
  let y = 380;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 840 && n > 0) {
      ctx.fillText(line.trim(), 88, y);
      line = words[n] + ' ';
      y += 74;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 88, y);

  y += 65;
  ctx.fillStyle = '#E2D8C8';
  ctx.fillRect(88, y, 848, 3);

  y += 70;
  ctx.font = 'bold 28px "Source Sans 3", sans-serif';
  ctx.fillStyle = '#72563F';
  ctx.fillText(`DISCIPLINE: ${(project.category || 'Residential').toUpperCase()}`, 88, y);

  y += 54;
  ctx.fillText(`LOCATION: ${(project.location || 'Maharashtra').toUpperCase()}`, 88, y);

  if (project.area) {
    y += 54;
    ctx.fillText(`AREA: ${project.area.toUpperCase()}`, 88, y);
  }

  // Tagline wrapping
  y += 75;
  ctx.font = 'italic 33px "Lora", Georgia, serif';
  ctx.fillStyle = '#4E4138';
  const tagline = project.tagline || project.shortOverview || '';
  const tWords = tagline.split(' ');
  let tLine = '';
  let tRows = 0;
  for (let n = 0; n < tWords.length; n++) {
    const testLine = tLine + tWords[n] + ' ';
    if (ctx.measureText(testLine).width > 840 && n > 0) {
      ctx.fillText(tLine.trim(), 88, y);
      tLine = tWords[n] + ' ';
      y += 48;
      tRows++;
      if (tRows >= 3) break;
    } else {
      tLine = testLine;
    }
  }
  if (tRows < 3 && tLine.trim()) {
    ctx.fillText(tLine.trim(), 88, y);
  }

  // Footer CTA button
  ctx.fillStyle = '#72563F';
  ctx.fillRect(88, 1245, 848, 94);
  ctx.font = 'bold 30px sans-serif';
  ctx.fillStyle = '#F5F1E9';
  ctx.textAlign = 'center';
  ctx.fillText('CLICK FRAME TO INSPECT DOSSIER →', 512, 1303);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  return texture;
}

export const ThreeCircularGalleryPrototype: React.FC<ThreeCircularGalleryProps> = ({
  title = 'Circular Museum Rotunda Exhibition',
  subtitle = 'Curved museum promenade displaying authentic residential and commercial spaces on sculpted gallery walls.',
  sectionNumber = '01',
  projects: propProjects,
  totalPortfolioCount,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Always run in Full Archive mode — no public prototype option!
  // Only mount projects with verified project photography on the 3D museum walls
  // (GP Infra is handled honestly as an Archival Record in the portfolio archive below).
  const allProjects = useMemo(() => {
    return propProjects && propProjects.length > 0 ? propProjects : defaultRealProjects;
  }, [propProjects]);

  const exhibitedProjects = useMemo(() => {
    return allProjects.filter((p) => !p.isArchivalRecord && p.id !== 'project-gp-infra');
  }, [allProjects]);

  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const activeProjectsList = useMemo(() => {
    if (categoryFilter === 'All') return exhibitedProjects;
    return exhibitedProjects.filter((p) => p.category === categoryFilter);
  }, [categoryFilter, exhibitedProjects]);

  // Active inspected project for in-place dossier overlay
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null);
  const [isOpeningDossier, setIsOpeningDossier] = useState<boolean>(false);
  const [activeGalleryPhotoIndex, setActiveGalleryPhotoIndex] = useState<number>(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Camera & progress state
  const [walkthroughPercent, setWalkthroughPercent] = useState<number>(0);
  const [activeStationIndex, setActiveStationIndex] = useState<number>(0);
  const [hoveredProjectTitle, setHoveredProjectTitle] = useState<string | null>(null);

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartProgressRef = useRef<number>(0);

  // Circular geometry constants (Full 360 closed loop for seamless continuous architecture)
  const R_INNER = 13.0;
  const R_OUTER = 21.0;
  const R_CAM = 17.0;
  const EYE_HEIGHT = 1.75;
  const START_CAM_THETA = 0.08;
  const END_CAM_THETA = 5.55; // Spans ~315° of the full 360° closed ring cleanly

  // Project frame positions spaced evenly along the curved promenade
  const frameConfigs = useMemo(() => {
    const count = activeProjectsList.length;
    const firstFrameTheta = 0.65;
    const lastFrameTheta = count === 1 ? 0.65 : 5.75;

    return activeProjectsList.map((proj, idx) => {
      const isOuter = idx % 2 === 0;
      const theta =
        count <= 1
          ? firstFrameTheta
          : firstFrameTheta + (idx / (count - 1)) * (lastFrameTheta - firstFrameTheta);

      return { project: proj, isOuter, theta, stationIdx: idx + 1 };
    });
  }, [activeProjectsList]);

  // Target scroll progress [0..1] for each station so camera stands ~0.34 rad before frame
  const stationTargetProgress = useMemo(() => {
    const TOTAL_RANGE = END_CAM_THETA - START_CAM_THETA;
    const list = [0.0]; // Station 0: Rotunda Threshold

    frameConfigs.forEach((cfg) => {
      const camTheta = Math.max(START_CAM_THETA, cfg.theta - 0.34);
      const prog = (camTheta - START_CAM_THETA) / TOTAL_RANGE;
      list.push(Math.max(0, Math.min(1, prog)));
    });

    return list;
  }, [frameConfigs]);

  // Helper: map any progress ratio to nearest station
  const computeNearestStation = useCallback(
    (ratio: number) => {
      let bestStation = 0;
      let minDist = Infinity;
      stationTargetProgress.forEach((target, idx) => {
        const d = Math.abs(ratio - target);
        if (d < minDist) {
          minDist = d;
          bestStation = idx;
        }
      });
      return bestStation;
    },
    [stationTargetProgress]
  );

  // Reset to threshold when switching category filter
  useEffect(() => {
    targetProgressRef.current = 0;
    currentProgressRef.current = 0;
    setWalkthroughPercent(0);
    setActiveStationIndex(0);
  }, [categoryFilter]);

  // =========================================================================
  // THREE.JS REAL-TIME 3D ARCHITECTURAL SCENE INITIALIZATION
  // =========================================================================
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || Math.max(460, window.innerHeight - 160);

    // 1. SCENE & ATMOSPHERE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xECE6DA);
    scene.fog = new THREE.FogExp2(0xECE6DA, 0.014);

    // 2. CAMERA
    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 140);

    const initTheta = START_CAM_THETA + currentProgressRef.current * (END_CAM_THETA - START_CAM_THETA);
    camera.position.set(R_CAM * Math.sin(initTheta), EYE_HEIGHT, R_CAM * Math.cos(initTheta));
    camera.lookAt(R_CAM * Math.sin(initTheta + 0.3), EYE_HEIGHT, R_CAM * Math.cos(initTheta + 0.3));

    // 3. WEBGL RENDERER
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = false;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 4. ARCHITECTURAL GALLERY LIGHTING (Warm, Even, Shadow-Free Gallery Bounce)
    const hemiLight = new THREE.HemisphereLight(0xFFFDF8, 0x9C9286, 1.55);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xFFF8EE, 1.05);
    scene.add(ambientLight);

    const fillDirLight1 = new THREE.DirectionalLight(0xFFF5E6, 0.85);
    fillDirLight1.position.set(16, 22, 16);
    scene.add(fillDirLight1);

    const fillDirLight2 = new THREE.DirectionalLight(0xFFF9F0, 0.65);
    fillDirLight2.position.set(-18, 20, -14);
    scene.add(fillDirLight2);

    // 5. ARCHITECTURAL MATERIALS
    const plasterTexture = createPlasterWallTexture();
    const stoneFloorTexture = createHonedStoneFloorTexture();

    const wallMaterial = new THREE.MeshStandardMaterial({
      color: 0xF7F3EB,
      map: plasterTexture,
      roughness: 0.84,
      metalness: 0.02,
      emissive: 0x2E2A24,
      emissiveIntensity: 0.14,
      side: THREE.DoubleSide,
    });

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x7A746D,
      map: stoneFloorTexture,
      roughness: 0.44,
      metalness: 0.08,
      emissive: 0x25221E,
      emissiveIntensity: 0.35,
      side: THREE.DoubleSide,
    });

    const atriumCeilingMaterial = new THREE.MeshStandardMaterial({
      color: 0xDDD6C9,
      roughness: 0.88,
      metalness: 0.0,
      emissive: 0x453E36,
      emissiveIntensity: 0.38,
      side: THREE.DoubleSide,
    });

    const parapetWallMaterial = new THREE.MeshStandardMaterial({
      color: 0xD2CBBF,
      roughness: 0.86,
      emissive: 0x38322C,
      emissiveIntensity: 0.25,
      side: THREE.DoubleSide,
    });

    const ledCoveMaterial = new THREE.MeshBasicMaterial({
      color: 0xFFFFFF,
    });

    const floorGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0xFFF8EB,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x241E1A,
      roughness: 0.42,
      metalness: 0.08,
    });

    const brassTrimMaterial = new THREE.MeshStandardMaterial({
      color: 0xA68B62,
      roughness: 0.35,
      metalness: 0.45,
    });

    const matMaterial = new THREE.MeshStandardMaterial({
      color: 0xFAF7F2,
      roughness: 0.9,
      emissive: 0x2B2824,
      emissiveIntensity: 0.15,
    });

    // 6. SEAMLESS 360° CLOSED ARCHITECTURAL ROTUNDA GEOMETRY
    const LOOP_THETA_START = 0;
    const LOOP_THETA_TOTAL = Math.PI * 2;
    const LOOP_SEGMENTS = 192;

    // A. SCULPTURAL OUTER CANOPY WALL (Closed 360° with solid wall thickness & top coping)
    const outerWallGeo = createOuterCanopyWallGeo(
      R_OUTER,
      1.85,
      0.45,
      5.5,
      3.1,
      LOOP_THETA_START,
      LOOP_THETA_TOTAL,
      LOOP_SEGMENTS,
      28
    );
    scene.add(new THREE.Mesh(outerWallGeo, wallMaterial));

    // B. SCULPTURAL INNER FLARED TULIP WALL (Closed 360° with solid thickness & top coping)
    const innerWallGeo = createInnerFlaredWallGeo(
      R_INNER,
      1.45,
      0.55,
      5.15,
      2.9,
      LOOP_THETA_START,
      LOOP_THETA_TOTAL,
      LOOP_SEGMENTS,
      28
    );
    scene.add(new THREE.Mesh(innerWallGeo, wallMaterial));

    // C. CONTINUOUS HONED STONE FLOOR (Extended cleanly under both wall bases — zero black holes)
    const floorGeo = createCurvedRingGeo(
      R_INNER - 0.6,
      R_OUTER + 0.6,
      0,
      LOOP_THETA_START,
      LOOP_THETA_TOTAL,
      LOOP_SEGMENTS,
      false
    );
    scene.add(new THREE.Mesh(floorGeo, floorMaterial));

    // D. CONTINUOUS UPPER MUSEUM ATRIUM ENCLOSURE & CEILING (Closes top completely — zero voids)
    const atriumCeilingGeo = createCurvedRingGeo(
      R_INNER - 1.2,
      R_OUTER + 1.2,
      7.35,
      LOOP_THETA_START,
      LOOP_THETA_TOTAL,
      LOOP_SEGMENTS,
      true
    );
    scene.add(new THREE.Mesh(atriumCeilingGeo, atriumCeilingMaterial));

    // Upper outer atrium parapet wall (seals outer wall top gap to atrium ceiling)
    const upperOuterParapetGeo = new THREE.CylinderGeometry(
      R_OUTER + 0.35,
      R_OUTER + 0.35,
      2.2,
      LOOP_SEGMENTS,
      1,
      true
    );
    const upperOuterParapet = new THREE.Mesh(upperOuterParapetGeo, parapetWallMaterial);
    upperOuterParapet.position.y = 6.35;
    scene.add(upperOuterParapet);

    // Upper inner core atrium drum (seals inner column top gap to atrium ceiling)
    const upperInnerParapetGeo = new THREE.CylinderGeometry(
      R_INNER - 0.3,
      R_INNER - 0.3,
      2.4,
      LOOP_SEGMENTS,
      1,
      true
    );
    const upperInnerParapet = new THREE.Mesh(upperInnerParapetGeo, parapetWallMaterial);
    upperInnerParapet.position.y = 6.25;
    scene.add(upperInnerParapet);

    // E. CONTINUOUS GLOWING BASEBOARD LED COVES & SOFT FLOOR REFLECTION WASHES
    const innerLedPoints: THREE.Vector3[] = [];
    const outerLedPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= LOOP_SEGMENTS; i++) {
      const th = (i / LOOP_SEGMENTS) * LOOP_THETA_TOTAL;
      innerLedPoints.push(
        new THREE.Vector3((R_INNER + 0.04) * Math.sin(th), 0.045, (R_INNER + 0.04) * Math.cos(th))
      );
      outerLedPoints.push(
        new THREE.Vector3((R_OUTER - 0.04) * Math.sin(th), 0.045, (R_OUTER - 0.04) * Math.cos(th))
      );
    }

    const innerLedGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(innerLedPoints, true),
      LOOP_SEGMENTS,
      0.04,
      8,
      true
    );
    scene.add(new THREE.Mesh(innerLedGeo, ledCoveMaterial));

    const outerLedGeo = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(outerLedPoints, true),
      LOOP_SEGMENTS,
      0.04,
      8,
      true
    );
    scene.add(new THREE.Mesh(outerLedGeo, ledCoveMaterial));

    // Floor glow wash skirts right beside inner & outer base LEDs
    const innerFloorGlow = new THREE.Mesh(
      createCurvedRingGeo(R_INNER, R_INNER + 0.72, 0.008, 0, LOOP_THETA_TOTAL, LOOP_SEGMENTS, false),
      floorGlowMaterial
    );
    scene.add(innerFloorGlow);

    const outerFloorGlow = new THREE.Mesh(
      createCurvedRingGeo(R_OUTER - 0.72, R_OUTER, 0.008, 0, LOOP_THETA_TOTAL, LOOP_SEGMENTS, false),
      floorGlowMaterial
    );
    scene.add(outerFloorGlow);

    // F. SUSPENDED HALO DISC DRUM LUMINAIRES & TRACK BEAMS (14 evenly spaced around the 360° atrium)
    const haloDiscsCount = 14;
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x241F1C, roughness: 0.65 });
    const discBodyMat = new THREE.MeshStandardMaterial({
      color: 0xF7F4EE,
      roughness: 0.35,
      emissive: 0x4A443C,
      emissiveIntensity: 0.3,
    });
    const glowDiffuserMat = new THREE.MeshBasicMaterial({ color: 0xFFFDF8 });

    for (let i = 0; i < haloDiscsCount; i++) {
      const theta = (i / haloDiscsCount) * LOOP_THETA_TOTAL;
      const hx = R_CAM * Math.sin(theta);
      const hz = R_CAM * Math.cos(theta);

      // Subtle dark suspension crossbar spanning radial atrium opening
      const barGeo = new THREE.BoxGeometry(0.06, 0.06, 7.6);
      const barMesh = new THREE.Mesh(barGeo, beamMat);
      barMesh.position.set(hx, 6.05, hz);
      barMesh.rotation.y = theta;
      scene.add(barMesh);

      const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.85, 8);
      const rodMesh = new THREE.Mesh(rodGeo, beamMat);
      rodMesh.position.set(hx, 5.65, hz);
      scene.add(rodMesh);

      const discGeo = new THREE.CylinderGeometry(0.92, 0.92, 0.18, 32);
      const discMesh = new THREE.Mesh(discGeo, discBodyMat);
      discMesh.position.set(hx, 5.2, hz);
      scene.add(discMesh);

      const glowDiscGeo = new THREE.CircleGeometry(0.89, 32);
      const glowDiscMesh = new THREE.Mesh(glowDiscGeo, glowDiffuserMat);
      glowDiscMesh.rotation.x = Math.PI / 2;
      glowDiscMesh.position.set(hx, 5.105, hz);
      scene.add(glowDiscMesh);

      // Calibrated physical point lights for Three.js r187
      const pointLight = new THREE.PointLight(0xFFF6E8, 22, 18, 1.35);
      pointLight.position.set(hx, 4.95, hz);
      scene.add(pointLight);
    }

    // 7. WALL-MOUNTED ARCHITECTURAL FRAMES & MUSEUM PLACARDS
    const textureLoader = new THREE.TextureLoader();
    const interactableObjects: THREE.Object3D[] = [];

    frameConfigs.forEach((cfg) => {
      // Position flush against curved wall surface (accounting for curvature sagitta so edges touch wall cleanly)
      const wallRadius = cfg.isOuter ? R_OUTER - 0.09 : R_INNER + 0.12;
      const px = wallRadius * Math.sin(cfg.theta);
      const pz = wallRadius * Math.cos(cfg.theta);
      const py = 2.08;

      const tangentAngle = cfg.theta + (cfg.isOuter ? Math.PI : 0);

      const frameGroup = new THREE.Group();
      frameGroup.position.set(px, py, pz);
      frameGroup.rotation.y = tangentAngle;

      // Deep espresso shadow-box frame extending back cleanly into wall curve
      const outerFrameGeo = new THREE.BoxGeometry(2.54, 1.72, 0.14);
      const outerFrameMesh = new THREE.Mesh(outerFrameGeo, frameMaterial);
      outerFrameMesh.position.z = -0.02;
      frameGroup.add(outerFrameMesh);

      // Fine warm bronze inner fillet border
      const bronzeFilletGeo = new THREE.BoxGeometry(2.38, 1.56, 0.02);
      const bronzeFilletMesh = new THREE.Mesh(bronzeFilletGeo, brassTrimMaterial);
      bronzeFilletMesh.position.z = 0.048;
      frameGroup.add(bronzeFilletMesh);

      // Passe-Partout Architectural Matte
      const matGeo = new THREE.PlaneGeometry(2.32, 1.50);
      const matMesh = new THREE.Mesh(matGeo, matMaterial);
      matMesh.position.z = 0.060;
      frameGroup.add(matMesh);

      // Verified Artwork Photograph Plane
      const texture = textureLoader.load(cfg.project.heroImage);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      const artMaterial = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.42,
        metalness: 0.02,
        emissiveMap: texture,
        emissive: new THREE.Color(0xFFFFFF),
        emissiveIntensity: 0.16,
      });

      const artGeo = new THREE.PlaneGeometry(2.04, 1.28);
      const artMesh = new THREE.Mesh(artGeo, artMaterial);
      artMesh.position.z = 0.064;
      frameGroup.add(artMesh);

      // Wall-mounted Museum Placard (positioned beside-right of frame at readable eye level)
      const stationNum = cfg.stationIdx.toString().padStart(2, '0');
      const placardTexture = createMuseumPlacardTexture(cfg.project, stationNum);
      const placardMat = new THREE.MeshStandardMaterial({
        map: placardTexture,
        roughness: 0.62,
        emissiveMap: placardTexture,
        emissive: new THREE.Color(0xFFFFFF),
        emissiveIntensity: 0.18,
      });
      const placardGeo = new THREE.BoxGeometry(0.46, 0.65, 0.03);
      const placardMesh = new THREE.Mesh(placardGeo, placardMat);
      placardMesh.position.set(1.56, -0.45, -0.02);
      frameGroup.add(placardMesh);

      artMesh.userData = { project: cfg.project, stationIdx: cfg.stationIdx };
      outerFrameMesh.userData = { project: cfg.project, stationIdx: cfg.stationIdx };
      placardMesh.userData = { project: cfg.project, stationIdx: cfg.stationIdx };

      scene.add(frameGroup);
      interactableObjects.push(artMesh, outerFrameMesh, placardMesh);
    });

    // 8. RAYCASTER, MOUSE DRAG & TOUCH SUPPORT
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const syncProgressState = (prog: number) => {
      setWalkthroughPercent(Math.round(prog * 100));
      setActiveStationIndex(computeNearestStation(prog));
      try {
        sessionStorage.setItem('kk_gallery_progress', prog.toString());
      } catch {
        // ignore
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (isDraggingRef.current) return;
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactableObjects, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit.userData && hit.userData.project) {
          container.style.cursor = 'pointer';
          setHoveredProjectTitle(hit.userData.project.title);
          return;
        }
      }
      container.style.cursor = 'grab';
      setHoveredProjectTitle(null);
    };

    const handleClick = (e: MouseEvent) => {
      if (Math.abs(e.clientX - dragStartXRef.current) > 10) return;

      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactableObjects, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit.userData && hit.userData.project) {
          handleOpenDossier(hit.userData.project);
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      dragStartXRef.current = e.clientX;
      dragStartProgressRef.current = targetProgressRef.current;
      container.style.cursor = 'grabbing';
    };

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = dragStartXRef.current - e.clientX;
      const newProgress = Math.max(0, Math.min(1, dragStartProgressRef.current + deltaX * 0.002));
      targetProgressRef.current = newProgress;
      syncProgressState(newProgress);
    };

    const handleMouseUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      container.style.cursor = 'grab';
    };

    // Touch drag support for 390px mobile / 768px tablet
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      isDraggingRef.current = true;
      dragStartXRef.current = e.touches[0].clientX;
      dragStartProgressRef.current = targetProgressRef.current;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || e.touches.length !== 1) return;
      const deltaX = dragStartXRef.current - e.touches[0].clientX;
      const newProgress = Math.max(0, Math.min(1, dragStartProgressRef.current + deltaX * 0.0028));
      targetProgressRef.current = newProgress;
      syncProgressState(newProgress);
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('click', handleClick);
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // 9. ANIMATION LOOP WITH CENTERED STATION FRAMING
    const animate = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += diff * 0.085;

      const progress = currentProgressRef.current;
      const camTheta = START_CAM_THETA + progress * (END_CAM_THETA - START_CAM_THETA);

      const cx = R_CAM * Math.sin(camTheta);
      const cz = R_CAM * Math.cos(camTheta);
      camera.position.set(cx, EYE_HEIGHT, cz);

      const lx_tangent = R_CAM * Math.sin(camTheta + 0.34);
      const lz_tangent = R_CAM * Math.cos(camTheta + 0.34);

      let targetLx = lx_tangent;
      let targetLy = EYE_HEIGHT;
      let targetLz = lz_tangent;

      // Smoothly gaze toward the active framed commission ahead of camera
      const activeFrame = frameConfigs.find(
        (fc) => fc.theta >= camTheta + 0.06 && fc.theta <= camTheta + 0.56
      );
      if (activeFrame) {
        const wallR = activeFrame.isOuter ? R_OUTER - 0.1 : R_INNER + 0.12;
        const frameX = wallR * Math.sin(activeFrame.theta);
        const frameZ = wallR * Math.cos(activeFrame.theta);
        const frameY = 2.05;

        const dist = Math.abs(activeFrame.theta - camTheta - 0.34);
        const weight = Math.max(0, 0.78 * (1 - dist / 0.32));

        targetLx = lx_tangent * (1 - weight) + frameX * weight;
        targetLy = EYE_HEIGHT * (1 - weight) + frameY * weight;
        targetLz = lz_tangent * (1 - weight) + frameZ * weight;
      }

      camera.lookAt(targetLx, targetLy, targetLz);

      renderer.render(scene, camera);
      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!mountRef.current) return;
      const nw = mountRef.current.clientWidth || window.innerWidth;
      const nh = mountRef.current.clientHeight || Math.max(460, window.innerHeight - 160);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('click', handleClick);
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [frameConfigs, computeNearestStation]);

  // Page scroll drives walkthrough along the 3D corridor
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || inspectedProject) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolledIn = -rect.top;
      const ratio = Math.max(0, Math.min(1, scrolledIn / totalScrollable));

      targetProgressRef.current = ratio;
      setWalkthroughPercent(Math.round(ratio * 100));
      setActiveStationIndex(computeNearestStation(ratio));

      try {
        sessionStorage.setItem('kk_gallery_progress', ratio.toString());
      } catch {
        // ignore
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [inspectedProject, computeNearestStation]);

  const jumpToProgress = useCallback(
    (targetRatio: number) => {
      const clamped = Math.max(0, Math.min(1, targetRatio));
      targetProgressRef.current = clamped;
      setWalkthroughPercent(Math.round(clamped * 100));
      setActiveStationIndex(computeNearestStation(clamped));

      try {
        sessionStorage.setItem('kk_gallery_progress', clamped.toString());
      } catch {
        // ignore
      }

      if (containerRef.current) {
        const containerTop = containerRef.current.getBoundingClientRect().top + window.scrollY;
        const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: containerTop + clamped * totalScrollable,
          behavior: 'smooth',
        });
      }
    },
    [computeNearestStation]
  );

  const stepStation = useCallback(
    (dir: -1 | 1) => {
      const maxStation = stationTargetProgress.length - 1;
      const nextStation = Math.max(0, Math.min(maxStation, activeStationIndex + dir));
      jumpToProgress(stationTargetProgress[nextStation] ?? 0);
    },
    [activeStationIndex, stationTargetProgress, jumpToProgress]
  );

  const handleOpenDossier = (project: Project) => {
    try {
      sessionStorage.setItem('kk_gallery_progress', currentProgressRef.current.toString());
    } catch {
      // ignore
    }

    setInspectedProject(project);
    setIsOpeningDossier(true);
    setActiveGalleryPhotoIndex(0);

    try {
      window.history.pushState({ modalOpen: true }, '', `/projects/${project.slug}`);
    } catch {
      // ignore
    }
  };

  const handleCloseDossier = () => {
    setIsOpeningDossier(false);
    setTimeout(() => {
      setInspectedProject(null);
      setLightboxImage(null);
    }, 300);

    try {
      if (window.location.pathname.startsWith('/projects/')) {
        window.history.pushState({}, '', '/portfolio');
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (inspectedProject) {
        if (e.key === 'Escape') handleCloseDossier();
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        stepStation(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        stepStation(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedProject, stepStation]);

  const activeProject =
    activeStationIndex > 0 ? activeProjectsList[activeStationIndex - 1] || null : null;

  const totalCountDisplay = totalPortfolioCount ?? allProjects.length;

  return (
    <section
      id="circular-gallery"
      ref={containerRef}
      className="relative bg-[#F5F1E9] text-[#29231F] min-h-[420vh]"
    >
      <span id="gallery" className="sr-only" aria-hidden="true" />
      <span id="projects" className="sr-only" aria-hidden="true" />

      {/* STICKY FULL-VIEWPORT 3D MUSEUM CONTAINER (Aligned cleanly below fixed header) */}
      <div className="sticky top-[72px] sm:top-[76px] h-[calc(100vh-72px)] sm:h-[calc(100vh-76px)] w-full flex flex-col justify-between overflow-hidden select-none bg-[#ECE6DA]">
        {/* CLEAN VISITOR HEADER BAR (No prototype / dev switches) */}
        <div className="relative z-30 w-full px-4 sm:px-10 lg:px-16 py-3 border-b border-[#E8DFD1] flex flex-col md:flex-row md:items-center justify-between gap-2.5 bg-[#F5F1E9]/95 backdrop-blur-md">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center space-x-2 text-[10px] tracking-[0.22em] uppercase font-sans text-[#72563F] font-bold">
              <span className="w-4 h-px bg-[#72563F] shrink-0" />
              <span className="truncate">
                Section {sectionNumber} &bull; {totalCountDisplay} Portfolio Commissions ({exhibitedProjects.length} Exhibited in 3D + 1 Archival Record)
              </span>
            </div>
            <h1 className="font-serif text-lg sm:text-2xl font-light text-[#29231F] leading-tight truncate">
              {title}
            </h1>
            <p className="text-[11px] font-sans text-[#29231F]/75 font-light max-w-2xl hidden lg:block">
              {subtitle}
            </p>
          </div>

          {/* Clean Discipline Filter & Project Selector */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center bg-[#FAF8F5] p-0.5 rounded-xs border border-[#E8DFD1]">
              {(['All', 'Residential', 'Commercial'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 text-[10px] font-sans uppercase tracking-wider rounded-xs transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#72563F] text-[#F5F1E9] font-semibold'
                      : 'text-[#29231F]/75 hover:text-[#29231F]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              aria-label="Jump to gallery commission"
              value={activeStationIndex}
              onChange={(e) => jumpToProgress(stationTargetProgress[Number(e.target.value)] ?? 0)}
              className="px-2.5 py-1 text-[11px] font-sans bg-white border border-[#E8DFD1] rounded-xs text-[#29231F] focus:outline-none focus:border-[#72563F] max-w-[200px]"
            >
              <option value={0}>Rotunda Threshold</option>
              {activeProjectsList.map((proj, idx) => (
                <option key={proj.id} value={idx + 1}>
                  {(idx + 1).toString().padStart(2, '0')}. {proj.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* WEBGL THREE.JS CANVAS CONTAINER */}
        <div className="relative flex-1 w-full overflow-hidden">
          <div
            ref={mountRef}
            className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          />

          {/* Subtle Hover Indicator */}
          {hoveredProjectTitle && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#29231F]/90 text-[#F5F1E9] text-xs font-sans shadow-lg pointer-events-none z-20 flex items-center space-x-2 border border-[#E8DFD1]/30">
              <Eye className="w-3.5 h-3.5 text-[#A68B62]" />
              <span>Click Frame to Inspect: {hoveredProjectTitle}</span>
            </div>
          )}

          {/* Previous / Next Gallery Arrows */}
          <div className="absolute inset-y-0 inset-x-3 sm:inset-x-6 flex items-center justify-between pointer-events-none z-20">
            <button
              type="button"
              onClick={() => stepStation(-1)}
              disabled={activeStationIndex <= 0}
              className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-[#F5F1E9]/95 text-[#29231F] border border-[#E8DFD1] shadow-md hover:bg-[#72563F] hover:text-[#F5F1E9] disabled:opacity-40 transition-all"
              aria-label="Previous Exhibition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepStation(1)}
              disabled={activeStationIndex >= activeProjectsList.length}
              className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-[#F5F1E9]/95 text-[#29231F] border border-[#E8DFD1] shadow-md hover:bg-[#72563F] hover:text-[#F5F1E9] disabled:opacity-40 transition-all"
              aria-label="Next Exhibition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* SLEEK BOTTOM EXHIBITION DOCK (Outside canvas frame zone — zero overlap with 3D paintings) */}
        <div className="relative z-30 w-full px-4 sm:px-10 lg:px-16 py-2.5 border-t border-[#E8DFD1] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs font-sans bg-[#F5F1E9]/95 backdrop-blur-md">
          <div className="flex items-center space-x-3 min-w-0 max-w-full sm:max-w-[55%]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#72563F] font-bold shrink-0">
              {activeStationIndex === 0
                ? 'Corridor Entrance'
                : `${activeStationIndex.toString().padStart(2, '0')} / ${activeProjectsList.length
                    .toString()
                    .padStart(2, '0')}`}
            </span>
            <span className="text-[#A68B62]">&bull;</span>
            <span className="font-serif text-sm sm:text-base text-[#29231F] truncate">
              {activeProject
                ? `${activeProject.title} — ${activeProject.location}`
                : 'Scroll or drag to walk the curved museum promenade'}
            </span>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            {activeProject && (
              <button
                type="button"
                onClick={() => handleOpenDossier(activeProject)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-[11px] uppercase tracking-wider font-semibold rounded-xs transition-colors"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Inspect Dossier</span>
              </button>
            )}

            <div className="flex items-center space-x-1.5 font-mono text-[11px] text-[#72563F] font-semibold">
              <Compass className="w-3.5 h-3.5 text-[#A68B62]" />
              <span>{walkthroughPercent}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* IN-PLACE PROJECT EXHIBITION DOSSIER MODAL (Preserves gallery position on close) */}
      {inspectedProject && (
        <div
          className={`fixed inset-0 z-50 overflow-y-auto bg-[#29231F]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 transition-opacity duration-300 ${
            isOpeningDossier ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-5xl bg-[#F5F1E9] text-[#29231F] rounded-xs border border-[#E8DFD1] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="sticky top-0 z-30 bg-[#F5F1E9]/95 backdrop-blur-md px-6 sm:px-10 py-4 border-b border-[#E8DFD1] flex items-center justify-between">
              <span className="inline-flex items-center space-x-1.5 font-mono text-xs uppercase tracking-[0.22em] text-[#72563F] font-bold">
                <span>Project Dossier &bull; {inspectedProject.category}</span>
              </span>

              <button
                type="button"
                onClick={handleCloseDossier}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xs bg-[#29231F] text-[#F5F1E9] text-xs font-sans uppercase tracking-wider font-semibold hover:bg-[#72563F] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Gallery (Esc)</span>
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-10 space-y-8">
              <div className="space-y-3 border-b border-[#E8DFD1] pb-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#72563F]">
                  <span className="bg-[#FAF8F5] px-2.5 py-1 rounded-xs border border-[#E8DFD1] font-semibold">
                    {inspectedProject.category}
                  </span>
                  {inspectedProject.area && (
                    <span className="bg-[#FAF8F5] px-2.5 py-1 rounded-xs border border-[#E8DFD1]">
                      Area: {inspectedProject.area}
                    </span>
                  )}
                  {inspectedProject.year && (
                    <span className="bg-[#FAF8F5] px-2.5 py-1 rounded-xs border border-[#E8DFD1]">
                      Year: {inspectedProject.year}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-tight">
                  {inspectedProject.title}
                </h2>

                <p className="text-sm sm:text-base font-sans text-[#72563F] font-medium flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#A68B62] shrink-0" />
                  <span>{inspectedProject.location}</span>
                </p>

                {inspectedProject.missingInformationNote && (
                  <div className="p-3.5 bg-[#FAF8F5] border border-[#A68B62]/40 rounded-xs text-xs sm:text-sm text-[#72563F]">
                    <strong className="block font-mono text-[10px] tracking-wider uppercase text-[#A68B62] mb-0.5">
                      Archival Commission Record &bull; Studio Confirmation Notice
                    </strong>
                    <p className="text-[#29231F]/90 font-sans font-light leading-relaxed">
                      {inspectedProject.missingInformationNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Photo Display */}
              <div className="relative bg-[#29231F] p-2.5 border border-[#29231F] rounded-[2px] shadow-md overflow-hidden">
                <div className="bg-[#FAF8F5] p-2.5 border border-[#A68B62]/40">
                  <div className="relative aspect-[16/10] max-h-[480px] w-full overflow-hidden bg-[#E8DFD1]/40">
                    <img
                      src={
                        inspectedProject.galleryImages &&
                        inspectedProject.galleryImages[activeGalleryPhotoIndex]
                          ? inspectedProject.galleryImages[activeGalleryPhotoIndex].url
                          : inspectedProject.heroImage
                      }
                      alt={
                        inspectedProject.galleryImages &&
                        inspectedProject.galleryImages[activeGalleryPhotoIndex]
                          ? inspectedProject.galleryImages[activeGalleryPhotoIndex].caption
                          : inspectedProject.title
                      }
                      className="w-full h-full object-contain"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage(
                          inspectedProject.galleryImages &&
                            inspectedProject.galleryImages[activeGalleryPhotoIndex]
                            ? inspectedProject.galleryImages[activeGalleryPhotoIndex].url
                            : inspectedProject.heroImage
                        )
                      }
                      className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#29231F]/90 text-[#F5F1E9] rounded-xs hover:bg-[#72563F] text-xs font-sans flex items-center space-x-1.5"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Enlarge</span>
                    </button>
                  </div>
                  {inspectedProject.galleryImages &&
                    inspectedProject.galleryImages[activeGalleryPhotoIndex]?.caption && (
                      <p className="mt-2 text-xs font-sans text-[#72563F] text-center">
                        {inspectedProject.galleryImages[activeGalleryPhotoIndex].caption}
                      </p>
                    )}
                </div>
              </div>

              {/* Filmstrip */}
              {inspectedProject.galleryImages && inspectedProject.galleryImages.length > 1 && (
                <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                  {inspectedProject.galleryImages.map((img, photoIdx) => (
                    <button
                      key={photoIdx}
                      type="button"
                      onClick={() => setActiveGalleryPhotoIndex(photoIdx)}
                      className={`relative shrink-0 w-24 h-16 rounded-xs overflow-hidden border-2 transition-all ${
                        photoIdx === activeGalleryPhotoIndex
                          ? 'border-[#72563F] ring-2 ring-[#72563F]/40'
                          : 'border-[#E8DFD1] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Narrative & Specifications */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-[#E8DFD1]">
                <div className="md:col-span-7 space-y-4">
                  {inspectedProject.tagline && (
                    <blockquote className="border-l-2 border-[#72563F] pl-4 font-serif text-lg italic text-[#72563F]">
                      &ldquo;{inspectedProject.tagline}&rdquo;
                    </blockquote>
                  )}
                  <p className="font-sans text-sm sm:text-base text-[#29231F]/90 font-light leading-relaxed">
                    {inspectedProject.description}
                  </p>
                  {inspectedProject.concept && (
                    <p className="font-sans text-sm text-[#29231F]/85 font-light leading-relaxed bg-[#FAF8F5] p-4 rounded-xs border border-[#E8DFD1]">
                      <span className="font-semibold block font-mono text-xs uppercase text-[#72563F] mb-1">
                        Design Direction
                      </span>
                      {inspectedProject.concept}
                    </p>
                  )}
                </div>

                <div className="md:col-span-5 space-y-6">
                  {inspectedProject.keyFeatures && inspectedProject.keyFeatures.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#72563F] font-bold flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A68B62]" />
                        <span>Key Design Elements</span>
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#29231F]/85">
                        {inspectedProject.keyFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#72563F] mt-1.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {inspectedProject.materials && inspectedProject.materials.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#72563F] font-bold flex items-center space-x-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#A68B62]" />
                        <span>Observed Materials</span>
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {inspectedProject.materials.map((mat, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2.5 py-1 bg-white text-xs font-sans text-[#29231F] border border-[#E8DFD1] rounded-xs"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN LIGHTBOX */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Full scale plate"
            className="max-w-full max-h-[92vh] object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
};
