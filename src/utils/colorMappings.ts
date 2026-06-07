import * as THREE from 'three';

export function temperatureToColor(temp: number): THREE.Color {
  const t = Math.max(0, Math.min(1, (temp - 20) / 60));
  const color = new THREE.Color();
  if (t < 0.5) {
    const k = t / 0.5;
    color.r = 0.31 + k * (1.0 - 0.31);
    color.g = 0.76 + k * (0.72 - 0.76);
    color.b = 0.97 + k * (0.30 - 0.97);
  } else {
    const k = (t - 0.5) / 0.5;
    color.r = 1.0 + k * (0.90 - 1.0);
    color.g = 0.72 + k * (0.22 - 0.72);
    color.b = 0.30 + k * (0.21 - 0.30);
  }
  return color;
}

export function humidityToHeight(humidity: number): number {
  const h = Math.max(0, Math.min(100, humidity));
  return 0.15 + (h / 100) * 0.75;
}

export function maturityToParticleCount(maturity: number): number {
  const m = Math.max(0, Math.min(100, maturity));
  return Math.floor((m / 100) * 80);
}

export function temperatureToColorHex(temp: number): string {
  const color = temperatureToColor(temp);
  return '#' + color.getHexString();
}
