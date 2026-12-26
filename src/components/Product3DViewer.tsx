import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  setupStudioEnvironment,
} from '../three/gpuGuard';
import { createContactShadowTexture } from '../three/proceduralTextures';
import { buildProduct3DModel } from '../three/vapeModels';
import { Product } from '../types';

interface Product3DViewerProps {
  product: Product;
}

export function Product3DViewer({ product }: Product3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 260);

    const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
    container.appendChild(renderer.domElement);
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f4f7f9');

    const envTex = setupStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0.35, 1.95, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.32, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 3.0;
    controls.maxDistance = 8.5;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 1.6;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;
    controls.update();

    // Pause auto-rotate while user interacts
    controls.addEventListener('start', () => {
      controls.autoRotate = false;
    });

    // Warm/cool studio rig for bright white-grey retail turntable
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.0);
    keyLight.position.set(4, 6.5, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    rimLight.position.set(-4, 3, -4);
    scene.add(rimLight);

    // Subtle circular studio pedestal disc
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.52, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0xe5e9ee, roughness: 0.75, metalness: 0.08 })
    );
    disc.position.y = -0.04;
    disc.receiveShadow = true;
    scene.add(disc);

    // Soft contact shadow directly under product
    const contactShadowTex = createContactShadowTexture();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.1, 2.1),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.004;
    scene.add(shadow);

    // Build bespoke procedural product model
    const model = buildProduct3DModel(product, maxAnisotropy, isSoftwareGl);
    scene.add(model);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const timerRef = { id: 0 };
    let disposed = false;

    const tick = () => {
      if (disposed) return;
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
      const w = Math.max(container.clientWidth, 240);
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
      contactShadowTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [product]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f4f7f9]">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <p className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/65 px-3 py-1 text-[10.5px] font-medium text-white">
        Drag to spin 360° · Scroll to zoom
      </p>
    </div>
  );
}
