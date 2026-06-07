import { useState, useEffect, useCallback } from 'react';
import type { CompostBinData } from '@/types';

const BIN_CONFIGS: Omit<CompostBinData, 'temperature' | 'humidity' | 'maturity' | 'lastUpdated'>[] = [
  { id: 1, name: '堆肥箱 A', position: [-2.5, 0, 0] },
  { id: 2, name: '堆肥箱 B', position: [0, 0, 0] },
  { id: 3, name: '堆肥箱 C', position: [2.5, 0, 0] },
];

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function generateInitialData(): CompostBinData[] {
  return BIN_CONFIGS.map((cfg) => ({
    ...cfg,
    temperature: randomInRange(25, 70),
    humidity: randomInRange(20, 90),
    maturity: randomInRange(10, 95),
    lastUpdated: new Date(),
  }));
}

export function useCompostData(refreshInterval = 60000) {
  const [bins, setBins] = useState<CompostBinData[]>(generateInitialData);

  const refresh = useCallback(() => {
    setBins((prev) =>
      prev.map((bin) => ({
        ...bin,
        temperature: clamp(bin.temperature + randomInRange(-5, 5), 20, 80),
        humidity: clamp(bin.humidity + randomInRange(-8, 8), 0, 100),
        maturity: clamp(bin.maturity + randomInRange(-3, 5), 0, 100),
        lastUpdated: new Date(),
      }))
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(refresh, refreshInterval);
    return () => clearInterval(timer);
  }, [refresh, refreshInterval]);

  return { bins, refresh };
}
