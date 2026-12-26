import { ChevronDown, ChevronUp, Layers, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  setupStudioEnvironment,
} from '../three/gpuGuard';
import {
  createContactShadowTexture,
  createSlatePlinthTexture,
  createVaporSpriteTexture,
} from '../three/proceduralTextures';
import {
  buildBoxPodDevice,
  buildCylinderMod,
  buildHeroModAssembly,
  buildSlimPodDevice,
  HeroExplodableMod,
} from '../three/vapeModels';

interface FinishOption {
  name: string;
  bodyHex: string;
  liquidHex: string;
}

const FINISH_OPTIONS: FinishOption[] = [
  { name: 'Titanium', bodyHex: '#525b66', liquidHex: '#00b8d4' },
  { name: 'Cyan Alloy', bodyHex: '#009fb8', liquidHex: '#38bdf8' },
  { name: 'Rose Gold', bodyHex: '#c6987c', liquidHex: '#f59e0b' },
  { name: 'Emerald', bodyHex: '#2f684e', liquidHex: '#34d399' },
  { name: 'Crimson', bodyHex: '#b91c34', liquidHex: '#fb7185' },
];

type CameraPresetKey = 'hero' | 'closeup' | 'top';

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { pos: [number, number, number]; target: [number, number, number]; label: string }
> = {
  hero: { pos: [0.35, 2.35, 7.1], target: [0, 1.38, 0], label: 'Hero' },
  closeup: { pos: [0.45, 2.15, 4.1], target: [0, 1.65, 0], label: 'Close-Up' },
  top: { pos: [0.2, 6.2, 3.8], target: [0, 1.1, 0], label: 'Top' },
};

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

interface Hero3DStageProps {
  onClose?: () => void;
}

export function Hero3DStage({ onClose }: Hero3DStageProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [finishIdx, setFinishIdx] = useState(0);
  const [explodeValue, setExplodeValue] = useState(0);
  const [activePreset, setActivePreset] = useState<CameraPresetKey>('hero');
  const [dockOpen, setDockOpen] = useState(true);

  const finishRef = useRef(FINISH_OPTIONS[0]);
  const explodeTargetRef = useRef(0);
  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.hero.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.hero.target),
    active: false,
  });

  const applyFinishRef = useRef<((finish: FinishOption) => void) | null>(null);

  useEffect(() => {
    const finish = FINISH_OPTIONS[finishIdx];
    finishRef.current = finish;
    applyFinishRef.current?.(finish);
  }, [finishIdx]);

  useEffect(() => {
    explodeTargetRef.current = explodeValue / 100;
  }, [explodeValue]);

  const handleSelectPreset = (key: CameraPresetKey) => {
    setActivePreset(key);
    const preset = CAMERA_PRESETS[key];
    cameraGoalRef.current.pos.set(...preset.pos);
    cameraGoalRef.current.target.set(...preset.target);
    cameraGoalRef.current.active = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 260);

    const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
    container.appendChild(renderer.domElement);
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#4f545b');
    scene.fog = new THREE.Fog('#4f545b', 11, 24);

    const envTex = setupStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.hero.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.hero.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 12;
    controls.minPolarAngle = 0.28;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    controls.addEventListener('start', () => {
      cameraGoalRef.current.active = false;
    });

    // Studio 3-point warm/cool lighting rig
    const hemi = new THREE.HemisphereLight(0xdceeff, 0x3b3530, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(5.5, 8, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7ee8fa, 1.15);
    rimLight.position.set(-5.5, 4.5, -5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 2.6, 5, 2.2);
      softbox.position.set(-3.5, 4.8, 3.8);
      softbox.lookAt(0, 1.5, 0);
      scene.add(softbox);
    }

    // Matte slate studio pedestal & seamless floor
    const slateTex = createSlatePlinthTexture(maxAnisotropy);
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.45, 4.4),
      new THREE.MeshStandardMaterial({
        map: slateTex,
        color: 0x393e44,
        roughness: 0.88,
        metalness: 0.08,
      })
    );
    plinth.position.y = -0.225;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: 0x42464c, roughness: 0.96, metalness: 0.0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.45;
    floor.receiveShadow = true;
    scene.add(floor);

    // Contact shadow plane directly under lineup
    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 2.8),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.008;
    scene.add(shadowPlane);

    // Build Hero Lineup mirroring the Figma hero composition
    const lineup = new THREE.Group();
    scene.add(lineup);

    // Centerpiece explodable flagship mod
    const heroMod: HeroExplodableMod = buildHeroModAssembly(
      maxAnisotropy,
      isSoftwareGl,
      finishRef.current.bodyHex
    );
    heroMod.root.position.set(0.3, 0, 0.05);
    lineup.add(heroMod.root);

    applyFinishRef.current = (finish: FinishOption) => {
      heroMod.bodyMaterial.color.set(finish.bodyHex);
      heroMod.liquidMaterial.color.set(finish.liquidHex);
      heroMod.liquidMaterial.emissive.set(finish.liquidHex);
    };

    // Companion devices flanking centerpiece
    const slimBlue = buildSlimPodDevice('#9dbcd4', '#38bdf8');
    slimBlue.position.set(-2.25, 0, -0.15);
    slimBlue.rotation.y = 0.25;
    lineup.add(slimBlue);

    const champCylinder = buildCylinderMod('#c9a68b');
    champCylinder.position.set(-1.32, 0, -0.35);
    lineup.add(champCylinder);

    const crimsonBox = buildBoxPodDevice('#c81e3a');
    crimsonBox.position.set(-0.68, 0, 0.58);
    crimsonBox.rotation.y = 0.16;
    lineup.add(crimsonBox);

    const greenPod = buildSlimPodDevice('#2e6f4e', '#4ade80');
    greenPod.position.set(1.42, 0, -0.2);
    greenPod.rotation.y = -0.22;
    greenPod.scale.set(1.22, 0.92, 1.35);
    lineup.add(greenPod);

    const miniGunmetal = buildBoxPodDevice('#4b5563');
    miniGunmetal.position.set(2.22, 0, 0.1);
    miniGunmetal.rotation.y = -0.28;
    miniGunmetal.scale.set(0.75, 0.85, 0.9);
    lineup.add(miniGunmetal);

    // Subtle rising ambient vapor puffs on right background edge
    const vaporTex = createVaporSpriteTexture();
    const vaporSprites: {
      sprite: THREE.Sprite;
      speed: number;
      baseX: number;
      phase: number;
    }[] = [];
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.SpriteMaterial({
        map: vaporTex,
        transparent: true,
        opacity: 0.18 + (i % 4) * 0.05,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const baseX = 2.6 + ((i * 0.37) % 2.4);
      const y = (i / 14) * 4.8;
      const scale = 1.6 + (i % 3) * 0.85;
      sprite.position.set(baseX, y, -1.6 - (i % 3) * 0.35);
      sprite.scale.set(scale, scale, 1);
      scene.add(sprite);
      vaporSprites.push({ sprite, speed: 0.16 + (i % 5) * 0.04, baseX, phase: i * 1.3 });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let currentExplode = 0;
    const clock = new THREE.Clock();
    const timerRef = { id: 0 };
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Smoothly damp exploded view layer offsets
      currentExplode = THREE.MathUtils.damp(
        currentExplode,
        explodeTargetRef.current,
        6.5,
        delta
      );
      heroMod.layers.base.position.y = -currentExplode * 0.52;
      heroMod.layers.chassis.position.y = currentExplode * 0.05;
      heroMod.layers.coil.position.y = currentExplode * 0.72;
      heroMod.layers.tank.position.y = currentExplode * 1.28;
      heroMod.layers.mouthpiece.position.y = currentExplode * 1.92;

      // Gentle ambient idle float on vapor puffs
      for (let i = 0; i < vaporSprites.length; i++) {
        const v = vaporSprites[i];
        v.sprite.position.y += v.speed * delta;
        v.sprite.position.x = v.baseX + Math.sin(elapsed * 0.55 + v.phase) * 0.25;
        if (v.sprite.position.y > 5.0) {
          v.sprite.position.y = -0.4;
        }
      }

      // Gentle camera preset transition
      if (cameraGoalRef.current.active) {
        _targetCamPos.copy(cameraGoalRef.current.pos);
        _targetLookAt.copy(cameraGoalRef.current.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 5, delta);

        if (
          camera.position.distanceTo(_targetCamPos) < 0.02 &&
          controls.target.distanceTo(_targetLookAt) < 0.02
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      // Very subtle turntable sway only when user isn't dragging closely
      lineup.rotation.y = Math.sin(elapsed * 0.22) * 0.06;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderer, timerRef, tick);
      } else {
        timerRef.id = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      afterDraw(renderer, timerRef, tick);
    } else {
      timerRef.id = requestAnimationFrame(tick);
    }

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(timerRef.id);
      window.clearTimeout(timerRef.id);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      envTex.dispose();
      slateTex.dispose();
      contactShadowTex.dispose();
      vaporTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#4f545b]">
      {/* Dedicated isolated WebGL canvas mount */}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Minimal top-left spec label */}
      <div className="pointer-events-none absolute left-4 top-3 flex items-center gap-2">
        <span className="rounded bg-[#111827]/85 px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white">
          3D STUDIO · Drag to orbit · Scroll to zoom
        </span>
      </div>

      {/* Optional exit back to 2D photos */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-3 cursor-pointer rounded bg-[#111827]/85 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#00B8D4]"
        >
          Back to Photos
        </button>
      )}

      {/* Collapsible unified bottom control dock (solid rgba, zero backdrop-blur) */}
      <div className="absolute bottom-3 left-1/2 z-10 flex w-[94%] max-w-[740px] -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="mb-1 flex cursor-pointer items-center gap-1 rounded-t-md bg-[#111827]/90 px-3 py-1 text-[10.5px] font-semibold text-white/90 transition-colors hover:text-[#00B8D4]"
        >
          {dockOpen ? (
            <>
              <ChevronDown className="h-3 w-3" />
              <span>Hide 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3 w-3" />
              <span>Show 3D Controls</span>
            </>
          )}
        </button>

        {dockOpen && (
          <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#111827]/92 px-4 py-2.5 text-white shadow-xl">
            {/* Finish Swatches */}
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.05em] text-gray-300">
                Finish
              </span>
              <div className="flex items-center gap-1.5">
                {FINISH_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setFinishIdx(idx)}
                    title={opt.name}
                    aria-label={`Select ${opt.name} finish`}
                    className={`h-4.5 w-4.5 cursor-pointer rounded-full border transition-transform ${
                      idx === finishIdx
                        ? 'scale-115 border-[#00B8D4] ring-2 ring-[#00B8D4]/50'
                        : 'border-white/40 hover:scale-105'
                    }`}
                    style={{ backgroundColor: opt.bodyHex }}
                  />
                ))}
              </div>
            </div>

            {/* Exploded View Slider */}
            <div className="flex flex-1 items-center gap-2.5 sm:min-w-[180px]">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#00B8D4]" />
              <label
                htmlFor="hero-explode-slider"
                className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.05em] text-gray-300"
              >
                Explode
              </label>
              <input
                id="hero-explode-slider"
                type="range"
                min={0}
                max={100}
                value={explodeValue}
                onChange={(e) => setExplodeValue(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#00B8D4]"
              />
              <span className="w-8 text-right text-[10.5px] font-semibold tabular-nums text-white">
                {explodeValue}%
              </span>
            </div>

            {/* Camera View Presets */}
            <div className="flex items-center gap-1.5">
              {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectPreset(key)}
                  className={`cursor-pointer rounded px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    activePreset === key
                      ? 'bg-[#00B8D4] text-white'
                      : 'bg-white/10 text-gray-200 hover:bg-white/20'
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setExplodeValue(0);
                  setFinishIdx(0);
                  handleSelectPreset('hero');
                }}
                title="Reset 3D view"
                aria-label="Reset 3D view"
                className="cursor-pointer rounded bg-white/10 p-1 text-gray-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
