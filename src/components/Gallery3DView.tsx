import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  BookOpen,
  Sun,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import { PILLARS, type MuseumEvent } from '../types/event';

interface Gallery3DViewProps {
  events: MuseumEvent[];
  memoryLevel: number;
  revealedIds: Set<string>;
  accessibleMode: boolean;
  memoryCost: number;
  onSelectDoor: (event: MuseumEvent) => void;
  onTriggerVision: () => void;
}

interface DoorRig {
  event: MuseumEvent;
  side: 'left' | 'right';
  zPos: number;
  leftPivot: THREE.Group;
  rightPivot: THREE.Group;
  frameMat: THREE.MeshStandardMaterial;
  alcoveMat: THREE.MeshBasicMaterial;
  seamMat: THREE.MeshBasicMaterial;
  hitMeshes: THREE.Object3D[];
}

const DOOR_SPACING = 8.2;
const START_Z = 7.5;

function createPlaqueTexture(
  yearText: string,
  subtitle: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Fond parchemin chaud
    const grad = ctx.createLinearGradient(0, 0, 0, 160);
    grad.addColorStop(0, '#FBF4E3');
    grad.addColorStop(1, '#EAD6B1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 160);

    // Double bordure dorée
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 144);
    ctx.strokeStyle = 'rgba(130, 88, 34, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, 476, 124);

    // Année gravée
    ctx.fillStyle = '#3B2311';
    ctx.font = 'bold 56px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(yearText, 256, 66);

    // Aile / sous-titre
    ctx.fillStyle = '#7A4F1E';
    ctx.font = '600 22px system-ui, sans-serif';
    ctx.fillText(subtitle.slice(0, 34), 256, 120);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PILLAR_HEX: Record<string, string> = {
  politique_economie: '#C48A3A',
  sciences_ia: '#467289',
  fac_resistance: '#8E4B3B',
  ecologie_lowtech: '#4F7347',
};

export const Gallery3DView: React.FC<Gallery3DViewProps> = ({
  events,
  memoryLevel,
  revealedIds,
  accessibleMode,
  memoryCost,
  onSelectDoor,
  onTriggerVision,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0); // 0 à 100 le long de la galerie
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);

  // Refs synchronisées avec la boucle 3D sans recréer le renderer WebGL
  const progressRef = useRef(0);
  const revealedRef = useRef<Set<string>>(revealedIds);
  const memoryRef = useRef(memoryLevel);
  const accessibleRef = useRef(accessibleMode);
  const onSelectRef = useRef(onSelectDoor);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    revealedRef.current = revealedIds;
  }, [revealedIds]);

  useEffect(() => {
    memoryRef.current = memoryLevel;
  }, [memoryLevel]);

  useEffect(() => {
    accessibleRef.current = accessibleMode;
  }, [accessibleMode]);

  useEffect(() => {
    onSelectRef.current = onSelectDoor;
  }, [onSelectDoor]);

  // Longueur totale du chemin 3D
  const totalDepth = Math.max(24, events.length * DOOR_SPACING + 8);
  const minCameraZ = START_Z - totalDepth;

  // Porte la plus proche de la position actuelle du curseur
  const nearestDoorInfo = useMemo(() => {
    if (events.length === 0) return null;
    const camZ = START_Z - (progress / 100) * totalDepth;
    let bestIndex = 0;
    let bestDist = Infinity;

    events.forEach((_, idx) => {
      const doorZ = -(idx * DOOR_SPACING + 2);
      // On privilégie la porte légèrement devant le visiteur
      const dist = Math.abs(doorZ - (camZ - 4.2));
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = idx;
      }
    });

    return {
      event: events[bestIndex],
      index: bestIndex,
      side: (bestIndex % 2 === 0 ? 'left' : 'right') as 'left' | 'right',
    };
  }, [events, progress, totalDepth]);

  const hoveredEvent = useMemo(
    () => events.find((e) => e.id === hoveredEventId) ?? null,
    [events, hoveredEventId]
  );

  // Scène Three.js complète
  useEffect(() => {
    const container = mountRef.current;
    if (!container || events.length === 0) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6ecd8);
    const fog = new THREE.FogExp2(0xf6ecd8, 0.015);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 160);
    camera.position.set(0, 2.55, START_Z);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Lumières chaudes solaires (symbole du savoir)
    const hemiLight = new THREE.HemisphereLight(0xfff7e2, 0xc7a373, 1.35);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe19c, 1.3);
    sunLight.position.set(8, 22, 12);
    scene.add(sunLight);

    const warmFill = new THREE.DirectionalLight(0xf6cf85, 0.55);
    warmFill.position.set(-10, 12, -20);
    scene.add(warmFill);

    // Dimensions de la Grande Galerie
    const hallLength = totalDepth + 28;
    const hallCenterZ = START_Z - hallLength / 2 + 8;

    // Sol en pierre calcaire beige
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xefe3cb,
      roughness: 0.72,
      metalness: 0.04,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, hallLength), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, hallCenterZ);
    scene.add(floor);

    // Chemin central en marbre doré
    const walkwayMat = new THREE.MeshStandardMaterial({
      color: 0xe6cfa4,
      roughness: 0.42,
      metalness: 0.12,
    });
    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.05, hallLength),
      walkwayMat
    );
    walkway.position.set(0, 0.025, hallCenterZ);
    scene.add(walkway);

    // Bordures de bronze le long du chemin
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xb88132,
      roughness: 0.35,
      metalness: 0.45,
    });
    [-2.25, 2.25].forEach((x) => {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.07, hallLength),
        trimMat
      );
      strip.position.set(x, 0.035, hallCenterZ);
      scene.add(strip);
    });

    // Murs latéraux de la nef (beige travertin chaud)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xeadbc0,
      roughness: 0.85,
      metalness: 0.02,
    });
    [-7.4, 7.4].forEach((x) => {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 10.5, hallLength),
        wallMat
      );
      wall.position.set(x, 5.25, hallCenterZ);
      scene.add(wall);
    });

    // Plafond à verrière lumineuse
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xf4e8d1,
      roughness: 0.9,
    });
    [-5.2, 5.2].forEach((x) => {
      const sideCeil = new THREE.Mesh(
        new THREE.BoxGeometry(4.8, 0.4, hallLength),
        ceilingMat
      );
      sideCeil.position.set(x, 10.2, hallCenterZ);
      scene.add(sideCeil);
    });

    // Verrière centrale éclatante de soleil
    const skylightMat = new THREE.MeshBasicMaterial({
      color: 0xfff5d4,
    });
    const skylight = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, hallLength),
      skylightMat
    );
    skylight.rotation.x = Math.PI / 2;
    skylight.position.set(0, 10.4, hallCenterZ);
    scene.add(skylight);

    // Colonnes grecques / Louvre + faisceaux de lumière solaire le long de la nef
    const colMat = new THREE.MeshStandardMaterial({
      color: 0xf6eedb,
      roughness: 0.65,
      metalness: 0.05,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xdec497,
      roughness: 0.55,
      metalness: 0.12,
    });
    const colGeo = new THREE.CylinderGeometry(0.42, 0.48, 8.8, 16);
    const baseGeo = new THREE.BoxGeometry(1.3, 0.55, 1.3);
    const capGeo = new THREE.BoxGeometry(1.35, 0.45, 1.35);

    const beamGeo = new THREE.ConeGeometry(2.8, 11.5, 20, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xf9d578,
      transparent: true,
      opacity: 0.095,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const beams: THREE.Mesh[] = [];
    const numBays = events.length + 2;
    for (let i = 0; i < numBays; i++) {
      const zCol = 4 - i * DOOR_SPACING;

      [-5.9, 5.9].forEach((xCol) => {
        const shaft = new THREE.Mesh(colGeo, colMat);
        shaft.position.set(xCol, 4.95, zCol);
        scene.add(shaft);

        const base = new THREE.Mesh(baseGeo, capMat);
        base.position.set(xCol, 0.275, zCol);
        scene.add(base);

        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(xCol, 9.55, zCol);
        scene.add(cap);
      });

      // Traverse supérieure d'arcade
      const archBeam = new THREE.Mesh(
        new THREE.BoxGeometry(14.5, 0.45, 0.65),
        capMat
      );
      archBeam.position.set(0, 9.95, zCol);
      scene.add(archBeam);

      // Faisceau solaire oblique tous les 2 travées
      if (i % 2 === 0) {
        const lightShaft = new THREE.Mesh(beamGeo, beamMat);
        lightShaft.position.set(i % 4 === 0 ? -0.9 : 0.9, 5.2, zCol - 2.5);
        lightShaft.rotation.z = i % 4 === 0 ? -0.22 : 0.22;
        scene.add(lightShaft);
        beams.push(lightShaft);
      }
    }

    // Construction des 17 PORTES 3D de part et d'autre du chemin
    const doorRigs: DoorRig[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const plaqueTextures: THREE.CanvasTexture[] = [];

    const woodDoorMat = new THREE.MeshStandardMaterial({
      color: 0x9b6e42,
      roughness: 0.55,
      metalness: 0.14,
    });
    const brassKnobMat = new THREE.MeshStandardMaterial({
      color: 0xeac062,
      roughness: 0.25,
      metalness: 0.78,
    });

    events.forEach((evt, idx) => {
      const side: 'left' | 'right' = idx % 2 === 0 ? 'left' : 'right';
      const zPos = -(idx * DOOR_SPACING + 2);
      const xPos = side === 'left' ? -6.75 : 6.75;

      const doorGroup = new THREE.Group();
      doorGroup.position.set(xPos, 0, zPos);
      doorGroup.rotation.y = side === 'left' ? Math.PI / 2 : -Math.PI / 2;
      scene.add(doorGroup);

      // Encadrement de pierre sculptée
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0xdcc296,
        roughness: 0.55,
        metalness: 0.12,
        emissive: new THREE.Color(0x000000),
      });

      const pillarLeft = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 5.2, 0.55),
        frameMat
      );
      pillarLeft.position.set(-1.62, 2.6, 0);
      doorGroup.add(pillarLeft);

      const pillarRight = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 5.2, 0.55),
        frameMat
      );
      pillarRight.position.set(1.62, 2.6, 0);
      doorGroup.add(pillarRight);

      const lintel = new THREE.Mesh(
        new THREE.BoxGeometry(3.85, 0.55, 0.65),
        frameMat
      );
      lintel.position.set(0, 5.35, 0.04);
      doorGroup.add(lintel);

      // Plaque d'année gravée au-dessus de la porte
      const plaqueTex = createPlaqueTexture(
        String(evt.year),
        PILLARS[evt.pillar].galleryWing,
        PILLAR_HEX[evt.pillar] ?? '#C48A3A'
      );
      plaqueTextures.push(plaqueTex);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.0, 0.94),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, 6.22, 0.16);
      doorGroup.add(plaqueMesh);

      // Alcôve dorée lumineuse derrière les battants
      const alcoveMat = new THREE.MeshBasicMaterial({
        color: 0xfbe5a4,
      });
      const alcove = new THREE.Mesh(
        new THREE.PlaneGeometry(2.85, 5.05),
        alcoveMat
      );
      alcove.position.set(0, 2.55, -0.18);
      doorGroup.add(alcove);

      // Rai de lumière entre les deux battants fermés
      const seamMat = new THREE.MeshBasicMaterial({
        color: 0xfff3c4,
        transparent: true,
        opacity: 0.9,
      });
      const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 4.8), seamMat);
      seam.position.set(0, 2.5, 0.14);
      doorGroup.add(seam);

      // Battant GAUCHE (charnière à x = -1.38)
      const leftPivot = new THREE.Group();
      leftPivot.position.set(-1.38, 0, 0.04);
      doorGroup.add(leftPivot);

      const leftLeaf = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 4.95, 0.14),
        woodDoorMat
      );
      leftLeaf.position.set(0.68, 2.48, 0);
      leftLeaf.userData = { eventId: evt.id };
      leftPivot.add(leftLeaf);

      const leftRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.032, 10, 20),
        brassKnobMat
      );
      leftRing.position.set(1.12, 2.25, 0.09);
      leftPivot.add(leftRing);

      // Battant DROIT (charnière à x = +1.38)
      const rightPivot = new THREE.Group();
      rightPivot.position.set(1.38, 0, 0.04);
      doorGroup.add(rightPivot);

      const rightLeaf = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 4.95, 0.14),
        woodDoorMat
      );
      rightLeaf.position.set(-0.68, 2.48, 0);
      rightLeaf.userData = { eventId: evt.id };
      rightPivot.add(rightLeaf);

      const rightRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.032, 10, 20),
        brassKnobMat
      );
      rightRing.position.set(-1.12, 2.25, 0.09);
      rightPivot.add(rightRing);

      // Zone cliquable agrandie (porte + alcôve + plaque)
      alcove.userData = { eventId: evt.id };
      plaqueMesh.userData = { eventId: evt.id };
      const hitMeshes = [leftLeaf, rightLeaf, alcove, plaqueMesh];
      clickableMeshes.push(...hitMeshes);

      // Médaillon doré incrusté dans le sol devant chaque porte
      const marker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.04, 24),
        trimMat
      );
      marker.position.set(0, 0.055, zPos);
      scene.add(marker);

      doorRigs.push({
        event: evt,
        side,
        zPos,
        leftPivot,
        rightPivot,
        frameMat,
        alcoveMat,
        seamMat,
        hitMeshes,
      });
    });

    // Portail solaire de la Rotonde 2046 au bout du chemin
    const endZ = minCameraZ - 7;
    const rotundaSun = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 48),
      new THREE.MeshBasicMaterial({ color: 0xfce194 })
    );
    rotundaSun.position.set(0, 4.8, endZ);
    scene.add(rotundaSun);

    const rotundaRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.5, 0.28, 16, 48),
      trimMat
    );
    rotundaRing.position.set(0, 4.8, endZ + 0.1);
    scene.add(rotundaRing);

    // Poussières dorées du savoir flottant dans toute la galerie
    const moteCount = 340;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 13;
      motePositions[i * 3 + 1] = 0.6 + Math.random() * 8.8;
      motePositions[i * 3 + 2] = START_Z - Math.random() * totalDepth;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xf3be4b,
      size: 0.11,
      transparent: true,
      opacity: 0.72,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Raycasting & léger regard panoramique au mouvement de la souris
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    let mouseX = 0;
    let mouseY = 0;
    let currentHoveredId: string | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      mouseX = pointer.x;
      mouseY = pointer.y;
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const hitId =
        hits.length > 0 ? (hits[0].object.userData.eventId as string | undefined) ?? null : null;

      if (hitId !== currentHoveredId) {
        currentHoveredId = hitId;
        setHoveredEventId(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (moved > 8) return; // Ignorer un drag involontaire

      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.eventId as string | undefined;
        if (hitId) {
          const found = events.find((ev) => ev.id === hitId);
          if (found) onSelectRef.current(found);
        }
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY * 0.022;
      setProgress((prev) => Math.max(0, Math.min(100, prev + delta)));
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('wheel', handleWheel, { passive: false });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Boucle d'animation 60 FPS
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Position fluide le long de l'allée selon le curseur
      const targetZ = START_Z - (progressRef.current / 100) * totalDepth;
      camera.position.z += (targetZ - camera.position.z) * 0.09;

      const targetX = accessibleRef.current ? 0 : mouseX * 0.65;
      const targetY = accessibleRef.current ? 2.55 : 2.55 + mouseY * 0.25;
      camera.position.x += (targetX - camera.position.x) * 0.06;
      camera.position.y += (targetY - camera.position.y) * 0.06;
      camera.lookAt(
        camera.position.x * 0.35,
        2.5,
        camera.position.z - 12
      );

      // Le brouillard doré s'épaissit à mesure que la mémoire baisse
      const targetFog = accessibleRef.current
        ? 0.011
        : 0.013 + ((100 - memoryRef.current) / 100) * 0.026;
      fog.density += (targetFog - fog.density) * 0.05;

      // Ouverture physique des deux battants 3D de chaque porte révélée + highlight survol
      doorRigs.forEach((rig) => {
        const isOpen = revealedRef.current.has(rig.event.id);
        const isHover = currentHoveredId === rig.event.id;

        const targetLeftAngle = isOpen ? -1.62 : isHover ? -0.14 : 0;
        const targetRightAngle = isOpen ? 1.62 : isHover ? 0.14 : 0;

        rig.leftPivot.rotation.y +=
          (targetLeftAngle - rig.leftPivot.rotation.y) * 0.08;
        rig.rightPivot.rotation.y +=
          (targetRightAngle - rig.rightPivot.rotation.y) * 0.08;

        rig.seamMat.opacity = isOpen ? 0 : isHover ? 1 : 0.72;
        rig.frameMat.emissive.setHex(isHover ? 0x5c3c0e : isOpen ? 0x2a1a05 : 0x000000);
        rig.alcoveMat.color.setHex(isOpen ? 0xfff0be : 0xf6d88b);
      });

      // Animation douce des faisceaux solaires et poussières dorées
      if (!accessibleRef.current) {
        beams.forEach((b, i) => {
          const mat = b.material as THREE.MeshBasicMaterial;
          mat.opacity = 0.07 + Math.sin(elapsed * 0.9 + i) * 0.03;
        });
        motes.position.y = Math.sin(elapsed * 0.4) * 0.25;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('wheel', handleWheel);
      plaqueTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [events, totalDepth, minCameraZ]);

  // Raccourcis clavier (flèches Haut/Bas ou W/S) pour avancer/reculer dans la galerie
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        setProgress((p) => Math.min(100, p + 3.2));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        setProgress((p) => Math.max(0, p - 3.2));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const stepToDoor = (direction: -1 | 1) => {
    if (!nearestDoorInfo || events.length <= 1) return;
    const targetIdx = Math.max(
      0,
      Math.min(events.length - 1, nearestDoorInfo.index + direction)
    );
    const targetDoorZ = -(targetIdx * DOOR_SPACING + 2);
    const desiredCamZ = targetDoorZ + 4.8;
    const pct = ((START_Z - desiredCamZ) / totalDepth) * 100;
    setProgress(Math.max(0, Math.min(100, pct)));
  };

  const isNearRotunda = progress >= 92;

  return (
    <section className="relative mx-auto max-w-6xl px-3 pb-8 pt-4 sm:px-4">
      {/* Fenêtre immersive de la Grande Galerie 3D */}
      <div className="relative h-[68vh] min-h-[480px] w-full overflow-hidden rounded-[2rem] border-2 border-[#CFA96E] bg-[#F5EAD3] shadow-2xl shadow-[#755326]/20">
        <div ref={mountRef} className="h-full w-full" />

        {/* Infobulle au survol direct d'une porte 3D */}
        {hoveredEvent && (
          <div className="pointer-events-none absolute left-1/2 top-5 z-20 -translate-x-1/2 rounded-full border border-[#C69546] bg-[#FFFDF7]/95 px-5 py-2 text-center shadow-lg backdrop-blur-sm">
            <span className="font-mythic text-xs font-bold tracking-[0.18em] text-[#8E5718]">
              {memoryLevel > 45 ? hoveredEvent.year : hoveredEvent.approximate_label}
            </span>
            <span className="mx-2 text-[#C8A165]">✦</span>
            <span className="text-xs font-semibold text-[#332011]">
              {revealedIds.has(hoveredEvent.id)
                ? hoveredEvent.title_full
                : 'Cliquer pour pousser la porte'}
            </span>
          </div>
        )}

        {/* Carte contextuelle de la porte la plus proche (ou accès Rotonde en fin de chemin) */}
        <div className="pointer-events-none absolute inset-x-4 bottom-28 z-20 flex justify-center sm:bottom-24">
          {isNearRotunda ? (
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-2xl border-2 border-[#CFA158] bg-[#FFFDF7]/94 px-5 py-3 shadow-xl backdrop-blur-md">
              <Sun className="h-5 w-5 text-[#C88E32]" />
              <div className="text-left">
                <p className="font-mythic text-xs font-bold uppercase tracking-[0.16em] text-[#865217]">
                  Bout de la Grande Galerie
                </p>
                <p className="font-poetic text-base font-semibold text-[#352212]">
                  La Rotonde solaire de 2046 vous attend
                </p>
              </div>
              <button
                type="button"
                onClick={onTriggerVision}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#4B3019] px-4 py-2 text-xs font-semibold text-[#FBF5E6] transition hover:bg-[#664123]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F2C668]" />
                Entrer dans la Rotonde
              </button>
            </div>
          ) : (
            nearestDoorInfo && (
              <div className="pointer-events-auto flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#CFA96D]/90 bg-[#FFFDF7]/92 px-4 py-2.5 shadow-xl shadow-[#6D4B21]/15 backdrop-blur-md">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#8A561A]">
                    <span className="font-mythic tracking-wider">
                      {memoryLevel > 45
                        ? nearestDoorInfo.event.year
                        : nearestDoorInfo.event.approximate_label}
                    </span>
                    <span className="rounded-full bg-[#F5E6C4] px-2 py-0.5 text-[10px] text-[#6E4718]">
                      {nearestDoorInfo.side === 'left'
                        ? '← Porte à gauche'
                        : 'Porte à droite →'}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[#321F10] sm:text-sm">
                    {revealedIds.has(nearestDoorInfo.event.id)
                      ? nearestDoorInfo.event.title_full
                      : `« ${nearestDoorInfo.event.summary_fragment} »`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDoor(nearestDoorInfo.event)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#4B3019] px-4 py-2 text-xs font-semibold text-[#FBF5E6] shadow-sm transition hover:bg-[#664123]"
                >
                  {revealedIds.has(nearestDoorInfo.event.id) ? (
                    <>
                      <BookOpen className="h-3.5 w-3.5 text-[#F2C668]" />
                      Relire l’archive
                    </>
                  ) : (
                    <>
                      <DoorOpen className="h-3.5 w-3.5 text-[#F2C668]" />
                      Pousser (−{memoryCost}%)
                    </>
                  )}
                </button>
              </div>
            )
          )}
        </div>

        {/* BARRE DE NAVIGATION PAR CURSEUR (AVANCER DANS LE CHEMIN 3D) */}
        <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-[#D1B07C] bg-[#FBF6EA]/95 px-4 py-3 shadow-lg backdrop-blur-md sm:inset-x-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepToDoor(-1)}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFAF80] bg-[#FAF0DC] text-[#5B3B1B] transition hover:bg-[#EFE0BE]"
              title="Porte précédente"
              aria-label="Reculer vers la porte précédente"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex-1">
              <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-[#7A5428]">
                <span className="font-mythic tracking-wider">2006</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6B4B2A]">
                  <MoveHorizontal className="h-3.5 w-3.5 text-[#C28624]" />
                  Glissez le curseur pour avancer dans la galerie 3D
                </span>
                <span className="font-mythic tracking-wider">2046</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={0.2}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Curseur d'avancée dans la Grande Galerie 3D"
                className="gallery-slider w-full cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => stepToDoor(1)}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFAF80] bg-[#FAF0DC] text-[#5B3B1B] transition hover:bg-[#EFE0BE]"
              title="Porte suivante"
              aria-label="Avancer vers la porte suivante"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
