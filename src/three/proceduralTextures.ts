import * as THREE from 'three';

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeatX, repeatY);
  }
  texture.needsUpdate = true;
  return texture;
}

function finalizeDataTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createVaporSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, 'rgba(235, 244, 248, 0.42)');
  grad.addColorStop(0.45, 'rgba(210, 224, 232, 0.16)');
  grad.addColorStop(1, 'rgba(200, 215, 225, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBrushedMetalBump(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 112 + Math.floor(Math.sin(y * 1.9) * 14 + ((y * 37) % 19) - 9);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }
  return finalizeDataTexture(canvas, 2, 2);
}

export function createLeatherBump(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, 256, 256);

  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 650; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 3 + rand() * 5;
    const g = ctx.createRadialGradient(x, y, 0.5, x, y, r);
    const peak = 155 + Math.floor(rand() * 55);
    g.addColorStop(0, `rgb(${peak},${peak},${peak})`);
    g.addColorStop(0.7, 'rgb(115,115,115)');
    g.addColorStop(1, 'rgb(50,50,50)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeDataTexture(canvas, 2, 3);
}

export function createSlatePlinthTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#2d3136';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 101;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1800; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 10 + rand() * 44;
    const h = 3 + rand() * 14;
    const v = 34 + Math.floor(rand() * 26);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
    ctx.fillRect(x, y, w, h);
  }
  return finalizeColorTexture(canvas, maxAnisotropy, 2, 2);
}

export function createDeviceScreenTexture(
  maxAnisotropy: number,
  label = 'ZVAPE',
  wattage = '28W'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070b0f';
  ctx.fillRect(0, 0, 256, 512);

  // Outer cyan hairline frame
  ctx.strokeStyle = '#00b8d4';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 22, 220, 468);

  // Top battery bar
  ctx.strokeStyle = '#9ca3af';
  ctx.lineWidth = 3;
  ctx.strokeRect(156, 48, 56, 24);
  ctx.fillStyle = '#00b8d4';
  ctx.fillRect(162, 54, 38, 12);
  ctx.fillRect(212, 55, 5, 10);

  // Brand mark
  ctx.fillStyle = '#e5e7eb';
  ctx.font = 'bold 34px Montserrat, sans-serif';
  ctx.fillText(label, 38, 72);

  // Large wattage readout
  ctx.fillStyle = '#00e5ff';
  ctx.font = 'bold 92px Montserrat, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(wattage.replace('W', ''), 128, 220);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.fillText('WATTS', 128, 260);

  // Divider
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(38, 294, 180, 3);

  // Spec readouts
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.fillText('OHM', 42, 340);
  ctx.fillText('VOLT', 42, 388);
  ctx.fillText('PUFF', 42, 436);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.fillText('0.60Ω', 214, 340);
  ctx.fillText('3.85V', 214, 388);
  ctx.fillText('0412', 214, 436);

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createBottleLabelTexture(
  maxAnisotropy: number,
  brand: string,
  title: string,
  accentHex: string,
  volume: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Clean crisp wrap-around background
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 1024, 512);

  // Top and bottom diagonal accent bands
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 1024, 62);
  ctx.fillRect(0, 396, 1024, 24);

  // Diagonal subtle stripes on sides
  ctx.save();
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.14;
  for (let x = -120; x < 1140; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 62);
    ctx.lineTo(x + 26, 62);
    ctx.lineTo(x - 36, 396);
    ctx.lineTo(x - 62, 396);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Center white card panel for front-facing label
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(280, 82, 464, 294);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(280, 82, 464, 294);

  // Brand name
  ctx.fillStyle = accentHex;
  ctx.textAlign = 'center';
  ctx.font = '800 44px Montserrat, sans-serif';
  ctx.fillText(brand.toUpperCase().slice(0, 16), 512, 152);

  // Divider
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(360, 174, 304, 3);

  // Short wrapped title
  ctx.fillStyle = '#111827';
  ctx.font = '700 30px Inter, sans-serif';
  const words = title.split(' ');
  const line1 = words.slice(0, 3).join(' ');
  const line2 = words.slice(3, 6).join(' ');
  ctx.fillText(line1.slice(0, 22), 512, 226);
  if (line2) {
    ctx.fillText(line2.slice(0, 22), 512, 268);
  }

  // Volume & ZVape badge
  ctx.fillStyle = accentHex;
  ctx.fillRect(422, 298, 180, 46);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 26px Montserrat, sans-serif';
  ctx.fillText(volume.toUpperCase().slice(0, 12), 512, 330);

  // Bottom nicotine warning band
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 420, 1024, 92);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 20px Inter, sans-serif';
  ctx.fillText(
    'WARNING: This Product Contains Nicotine. Nicotine Is An Addictive Chemical.',
    512,
    473
  );

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createDisposableGraphicTexture(
  maxAnisotropy: number,
  brand: string,
  title: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 1024);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.5, accentHex);
  grad.addColorStop(1, '#0b1120');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1024);

  // Gloss geometric accent stripe
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(0, 240);
  ctx.lineTo(512, 80);
  ctx.lineTo(512, 320);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();

  // Brand emblem box
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(96, 170, 320, 74);
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.font = '900 38px Montserrat, sans-serif';
  ctx.fillText(brand.toUpperCase().slice(0, 12), 256, 220);

  // Product flavor title vertical block
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 42px Inter, sans-serif';
  const shortWords = title.split(' ').slice(0, 2);
  shortWords.forEach((word, i) => {
    ctx.fillText(word.toUpperCase().slice(0, 12), 256, 440 + i * 56);
  });

  // Mini side display bar graphic
  ctx.fillStyle = '#05080d';
  ctx.fillRect(166, 650, 180, 210);
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 4;
  ctx.strokeRect(166, 650, 180, 210);
  ctx.fillStyle = '#00e5ff';
  ctx.font = '800 54px Montserrat, sans-serif';
  ctx.fillText('100%', 256, 742);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 24px Inter, sans-serif';
  ctx.fillText('POWER MODE', 256, 800);

  return finalizeColorTexture(canvas, maxAnisotropy);
}
