import * as THREE from 'three';
import { Product } from '../types';
import {
  createBottleLabelTexture,
  createBrushedMetalBump,
  createDeviceScreenTexture,
  createDisposableGraphicTexture,
  createLeatherBump,
} from './proceduralTextures';

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

export function deriveProductAccentHex(product: Product): string {
  const key = `${product.brand} ${product.title}`.toLowerCase();
  if (key.includes('strawberry') || key.includes('watermelon') || key.includes('lava')) return '#e11d48';
  if (key.includes('sour worms') || key.includes('orion')) return '#f59e0b';
  if (key.includes('caribbean') || key.includes('pink')) return '#ec4899';
  if (key.includes('blue') || key.includes('cotton candy')) return '#0284c7';
  if (key.includes('unicorn') || key.includes('milk')) return '#111827';
  if (key.includes('peppermint')) return '#dc2626';
  if (key.includes('wintergreen') || key.includes('mint')) return '#0d9488';
  if (key.includes('geek bar')) return '#f97316';
  if (key.includes('horizon')) return '#8b5cf6';
  if (key.includes('hanaq')) return '#ec4899';
  if (key.includes('souly')) return '#06b6d4';
  return '#00b8d4';
}

export interface HeroExplodableMod {
  root: THREE.Group;
  bodyMaterial: THREE.MeshPhysicalMaterial;
  liquidMaterial: THREE.MeshStandardMaterial;
  layers: {
    base: THREE.Group;
    chassis: THREE.Group;
    coil: THREE.Group;
    tank: THREE.Group;
    mouthpiece: THREE.Group;
  };
}

/**
 * Flagship multi-part composite ZVape Pod Mod with separable layers for smooth exploded-view inspection.
 * Pivot sits strictly at bottom-center (y = 0).
 */
export function buildHeroModAssembly(
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  initialColorHex: string
): HeroExplodableMod {
  const root = new THREE.Group();
  const metalBump = createBrushedMetalBump();
  const leatherBump = createLeatherBump();
  const screenTex = createDeviceScreenTexture(maxAnisotropy, 'ZVAPE', '28W');

  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialColorHex),
    metalness: 0.88,
    roughness: 0.24,
    bumpMap: metalBump,
    bumpScale: 0.008,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
  });

  const trimMaterial = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.94,
    roughness: 0.18,
  });

  const darkAccentMat = new THREE.MeshStandardMaterial({
    color: 0x181c21,
    metalness: 0.25,
    roughness: 0.62,
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x1f2429,
    metalness: 0.06,
    roughness: 0.88,
    bumpMap: leatherBump,
    bumpScale: 0.025,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd8f3f8,
    metalness: 0,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.78,
    transparent: true,
    opacity: isSoftwareGl ? 0.36 : 0.92,
    ior: 1.5,
    thickness: 0.35,
    depthWrite: false,
  });

  const liquidMaterial = new THREE.MeshStandardMaterial({
    color: 0x00b8d4,
    emissive: 0x006070,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.78,
  });

  // 1) Base Cap + USB-C port
  const base = new THREE.Group();
  const baseGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.84, 0.52, 0.14), {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 4,
  });
  baseGeo.rotateX(Math.PI / 2);
  baseGeo.computeVertexNormals();
  const baseMesh = new THREE.Mesh(baseGeo, trimMaterial);
  baseMesh.position.y = 0.19;
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  base.add(baseMesh);

  // USB-C recess on front of base
  const usbMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.05), darkAccentMat);
  usbMesh.position.set(0, 0.11, 0.28);
  base.add(usbMesh);
  const usbRing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.09, 0.03), trimMaterial);
  usbRing.position.set(0, 0.11, 0.27);
  base.add(usbRing);
  root.add(base);

  // 2) Main Chassis + Leather Grip + Screen + Buttons
  const chassis = new THREE.Group();
  const chassisGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.88, 0.56, 0.16), {
    depth: 1.95,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 5,
  });
  chassisGeo.rotateX(Math.PI / 2);
  chassisGeo.computeVertexNormals();
  const chassisMesh = new THREE.Mesh(chassisGeo, bodyMaterial);
  chassisMesh.position.y = 2.18;
  chassisMesh.castShadow = true;
  chassisMesh.receiveShadow = true;
  chassis.add(chassisMesh);

  // Pebbled leather back/side inlay
  const gripGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.92, 0.34, 0.12), {
    depth: 1.62,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  gripGeo.rotateX(Math.PI / 2);
  const gripMesh = new THREE.Mesh(gripGeo, leatherMat);
  gripMesh.position.set(0, 2.02, -0.14);
  gripMesh.castShadow = true;
  chassis.add(gripMesh);

  // OLED front panel bezel & display
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.06), darkAccentMat);
  bezel.position.set(0, 1.38, 0.3);
  chassis.add(bezel);

  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0x00b8d4,
    emissiveMap: screenTex,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.05,
  });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.78), screenMat);
  screenMesh.position.set(0, 1.38, 0.332);
  chassis.add(screenMesh);

  // Fire button (top) & adjustment buttons (below screen)
  const fireBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 24), darkAccentMat);
  fireBtn.rotation.x = Math.PI / 2;
  fireBtn.position.set(0, 1.98, 0.32);
  chassis.add(fireBtn);

  const fireRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 12, 24), trimMaterial);
  fireRing.position.set(0, 1.98, 0.33);
  chassis.add(fireRing);

  for (const xOffset of [-0.09, 0.09]) {
    const miniBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.06, 16), trimMaterial);
    miniBtn.rotation.x = Math.PI / 2;
    miniBtn.position.set(xOffset, 0.76, 0.32);
    chassis.add(miniBtn);
  }

  // Top metallic pod bay collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.12, 32), trimMaterial);
  collar.position.set(0, 2.24, 0);
  collar.castShadow = true;
  chassis.add(collar);
  root.add(chassis);

  // 3) Internal Coil Core (hidden inside until Exploded View rises)
  const coil = new THREE.Group();
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0xc29b61,
    metalness: 0.92,
    roughness: 0.25,
  });
  const coilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 24), coilMat);
  coilBody.position.y = 2.48;
  coil.add(coilBody);
  const coilRing = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 24), trimMaterial);
  coilRing.position.y = 2.31;
  coil.add(coilRing);
  const coilCotton = new THREE.Mesh(
    new THREE.CylinderGeometry(0.142, 0.142, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.95, metalness: 0 })
  );
  coilCotton.position.y = 2.5;
  coil.add(coilCotton);
  root.add(coil);

  // 4) Transmissive Pod Tank + Inner E-Liquid Core
  const tank = new THREE.Group();
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.44, 32), liquidMaterial);
  liquid.position.y = 2.52;
  liquid.renderOrder = 1;
  tank.add(liquid);

  const glassPod = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.56, 32), glassMat);
  glassPod.position.y = 2.57;
  glassPod.renderOrder = 2;
  tank.add(glassPod);

  const podCap = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.06, 32), darkAccentMat);
  podCap.position.y = 2.86;
  tank.add(podCap);
  root.add(tank);

  // 5) Ergonomic Contoured Mouthpiece (LatheGeometry)
  const mouthpiece = new THREE.Group();
  const tipPoints = [
    new THREE.Vector2(0.08, 0),
    new THREE.Vector2(0.2, 0),
    new THREE.Vector2(0.18, 0.12),
    new THREE.Vector2(0.14, 0.34),
    new THREE.Vector2(0.16, 0.44),
    new THREE.Vector2(0.11, 0.48),
    new THREE.Vector2(0.07, 0.48),
  ];
  const tipGeo = new THREE.LatheGeometry(tipPoints, 32);
  const tipMesh = new THREE.Mesh(tipGeo, darkAccentMat);
  tipMesh.position.y = 2.89;
  tipMesh.castShadow = true;
  mouthpiece.add(tipMesh);
  root.add(mouthpiece);

  return {
    root,
    bodyMaterial,
    liquidMaterial,
    layers: { base, chassis, coil, tank, mouthpiece },
  };
}

/**
 * Companion sleek slim metallic pod device for the hero studio lineup.
 */
export function buildSlimPodDevice(colorHex: string, accentHex: string): THREE.Group {
  const group = new THREE.Group();
  const metalBump = createBrushedMetalBump();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    metalness: 0.85,
    roughness: 0.28,
    bumpMap: metalBump,
    bumpScale: 0.005,
    clearcoat: 0.35,
  });
  const podMat = new THREE.MeshStandardMaterial({
    color: 0x15181c,
    roughness: 0.2,
    metalness: 0.3,
    transparent: true,
    opacity: 0.88,
  });

  const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.46, 0.22, 0.08), {
    depth: 2.05,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 4,
  });
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 2.08;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Subtle LED indicator strip
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.16, 0.02),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 1.1,
    })
  );
  led.position.set(0, 1.0, 0.135);
  group.add(led);

  // Dark mouthpiece pod
  const podGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.4, 0.2, 0.08), {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  podGeo.rotateX(Math.PI / 2);
  const pod = new THREE.Mesh(podGeo, podMat);
  pod.position.y = 2.52;
  pod.castShadow = true;
  group.add(pod);

  return group;
}

/**
 * Tall brushed champagne/gold cylinder mod matching the Figma hero lineup silhouette.
 */
export function buildCylinderMod(colorHex = '#c9a68b'): THREE.Group {
  const group = new THREE.Group();
  const metalBump = createBrushedMetalBump();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    metalness: 0.92,
    roughness: 0.2,
    bumpMap: metalBump,
    bumpScale: 0.006,
    clearcoat: 0.4,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x161a1f,
    roughness: 0.4,
    metalness: 0.35,
  });

  const mainCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.35, 36), bodyMat);
  mainCyl.position.y = 1.175;
  mainCyl.castShadow = true;
  mainCyl.receiveShadow = true;
  group.add(mainCyl);

  const knurledRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.335, 0.335, 0.18, 28),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      metalness: 0.9,
      roughness: 0.38,
      bumpMap: metalBump,
      bumpScale: 0.02,
    })
  );
  knurledRing.position.y = 2.42;
  group.add(knurledRing);

  const topTank = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.52, 32), bodyMat);
  topTank.position.y = 2.75;
  group.add(topTank);

  const dripTip = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.3, 24), darkMat);
  dripTip.position.y = 3.16;
  dripTip.castShadow = true;
  group.add(dripTip);

  const display = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 0.04), darkMat);
  display.position.set(0, 1.28, 0.31);
  group.add(display);

  return group;
}

/**
 * Compact crimson textured square pod device matching the foreground hero prop.
 */
export function buildBoxPodDevice(colorHex = '#c81e3a'): THREE.Group {
  const group = new THREE.Group();
  const leatherBump = createLeatherBump();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    metalness: 0.25,
    roughness: 0.65,
    bumpMap: leatherBump,
    bumpScale: 0.02,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex),
    metalness: 0.8,
    roughness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x16191e,
    roughness: 0.22,
    metalness: 0.25,
    transparent: true,
    opacity: 0.88,
  });

  const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.84, 0.34, 0.12), {
    depth: 1.15,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
  });
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 1.19;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const button = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 28), metalMat);
  button.rotation.x = Math.PI / 2;
  button.position.set(0, 0.64, 0.21);
  group.add(button);

  const podGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.46, 0.24, 0.09), {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  podGeo.rotateX(Math.PI / 2);
  const pod = new THREE.Mesh(podGeo, darkMat);
  pod.position.set(0, 1.62, 0);
  pod.castShadow = true;
  group.add(pod);

  return group;
}

/**
 * Builds an authentic bespoke 3D product model for any item in the ProductModal 3D Spin view.
 */
export function buildProduct3DModel(
  product: Product,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): THREE.Group {
  const accentHex = deriveProductAccentHex(product);
  const group = new THREE.Group();

  if (product.category === 'disposables') {
    const labelTex = createDisposableGraphicTexture(
      maxAnisotropy,
      product.brand,
      product.title,
      accentHex
    );
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentHex),
      metalness: 0.42,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: labelTex,
      roughness: 0.28,
      metalness: 0.15,
    });
    const blackMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.35,
      metalness: 0.25,
    });

    const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.18, 0.54, 0.2), {
      depth: 2.35,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 6,
    });
    bodyGeo.rotateX(Math.PI / 2);
    bodyGeo.computeVertexNormals();
    const body = new THREE.Mesh(bodyGeo, shellMat);
    body.position.y = 2.41;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Front and back graphic panels
    const faceGeo = new THREE.PlaneGeometry(0.92, 2.02);
    const front = new THREE.Mesh(faceGeo, frontMat);
    front.position.set(0, 1.24, 0.335);
    group.add(front);

    const back = new THREE.Mesh(faceGeo, frontMat);
    back.rotation.y = Math.PI;
    back.position.set(0, 1.24, -0.335);
    group.add(back);

    // Glowing LED accent strip on right edge
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 1.4, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        emissive: 0x00b8d4,
        emissiveIntensity: 1.0,
      })
    );
    led.position.set(0.64, 1.25, 0.14);
    group.add(led);

    // Contoured mouthpiece
    const tipGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(0.42, 0.24, 0.09), {
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    tipGeo.rotateX(Math.PI / 2);
    const tip = new THREE.Mesh(tipGeo, blackMat);
    tip.position.set(-0.24, 2.86, 0);
    tip.castShadow = true;
    group.add(tip);

    // Base airflow trim ring
    const baseRing = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 0.42), blackMat);
    baseRing.position.y = 0.04;
    group.add(baseRing);

    return group;
  }

  // E-Liquid / Salt Nicotine realistic dropper / unicorn bottle
  const labelTex = createBottleLabelTexture(
    maxAnisotropy,
    product.brand,
    product.title,
    accentHex,
    product.volume || '60ml'
  );

  const bottleHeight = product.category === 'salt-nicotine' ? 1.85 : 2.15;
  const bottleRadius = product.category === 'salt-nicotine' ? 0.52 : 0.62;

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    metalness: 0,
    roughness: 0.12,
    transmission: isSoftwareGl ? 0 : 0.62,
    transparent: true,
    opacity: isSoftwareGl ? 0.55 : 0.94,
    ior: 1.48,
    thickness: 0.35,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    depthWrite: false,
  });

  const liquidMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    roughness: 0.2,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
  });

  const capMat = new THREE.MeshStandardMaterial({
    color: product.brand.toLowerCase().includes('cuttwood') || product.brand.toLowerCase().includes('sadboy')
      ? 0x111827
      : 0xffffff,
    roughness: 0.42,
    metalness: 0.05,
  });

  // Inner colored liquid core
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(bottleRadius * 0.9, bottleRadius * 0.9, bottleHeight * 0.76, 36),
    liquidMat
  );
  liquid.position.y = bottleHeight * 0.41;
  liquid.renderOrder = 1;
  group.add(liquid);

  // Outer bottle body (LatheGeometry with smooth shoulder)
  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(bottleRadius * 0.92, 0),
    new THREE.Vector2(bottleRadius, 0.08),
    new THREE.Vector2(bottleRadius, bottleHeight * 0.8),
    new THREE.Vector2(bottleRadius * 0.96, bottleHeight * 0.88),
    new THREE.Vector2(bottleRadius * 0.52, bottleHeight),
    new THREE.Vector2(bottleRadius * 0.52, bottleHeight + 0.18),
    new THREE.Vector2(bottleRadius * 0.4, bottleHeight + 0.18),
  ];
  const bodyGeo = new THREE.LatheGeometry(pts, 48);
  const body = new THREE.Mesh(bodyGeo, glassMat);
  body.castShadow = true;
  body.receiveShadow = true;
  body.renderOrder = 2;
  group.add(body);

  // Wrap-around printed CanvasTexture label
  const labelGeo = new THREE.CylinderGeometry(
    bottleRadius + 0.008,
    bottleRadius + 0.008,
    bottleHeight * 0.62,
    48,
    1,
    true
  );
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTex,
    roughness: 0.55,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = bottleHeight * 0.44;
  // Align front center of canvas texture to +Z camera side
  labelMesh.rotation.y = Math.PI / 2;
  labelMesh.renderOrder = 3;
  group.add(labelMesh);

  // Tamper ring & ribbed cap
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(bottleRadius * 0.59, bottleRadius * 0.59, 0.09, 32),
    capMat
  );
  collar.position.y = bottleHeight + 0.08;
  group.add(collar);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(bottleRadius * 0.56, bottleRadius * 0.58, 0.42, 24),
    capMat
  );
  cap.position.y = bottleHeight + 0.34;
  cap.castShadow = true;
  group.add(cap);

  // Subtle vertical grip ridges on cap using InstancedMesh
  const ridgeGeo = new THREE.BoxGeometry(0.032, 0.38, 0.04);
  const ridgeCount = 24;
  const ridges = new THREE.InstancedMesh(ridgeGeo, capMat, ridgeCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < ridgeCount; i++) {
    const angle = (i / ridgeCount) * Math.PI * 2;
    dummy.position.set(
      Math.cos(angle) * (bottleRadius * 0.565),
      bottleHeight + 0.34,
      Math.sin(angle) * (bottleRadius * 0.565)
    );
    dummy.rotation.set(0, -angle + Math.PI / 2, 0);
    dummy.updateMatrix();
    ridges.setMatrixAt(i, dummy.matrix);
  }
  ridges.computeBoundingSphere();
  group.add(ridges);

  // Tapered nozzle tip
  const nozzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.22, 0.36, 28),
    capMat
  );
  nozzle.position.y = bottleHeight + 0.72;
  nozzle.castShadow = true;
  group.add(nozzle);

  return group;
}
