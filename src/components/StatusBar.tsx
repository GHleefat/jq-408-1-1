import { Thermometer, Droplets, Sprout, Clock } from 'lucide-react';
import type { CompostBinData } from '@/types';
import { temperatureToColorHex } from '@/utils/colorMappings';

interface StatusBarProps {
  bins: CompostBinData[];
  lastUpdated: Date;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function StatusBar({ bins, lastUpdated }: StatusBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-10 p-4">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-3 bg-white/80 backdrop-blur-md rounded-2xl px-5 py-3 shadow-lg border border-white/60">
        <div className="flex items-center gap-2 mr-2">
          <span className="text-2xl">🌱</span>
          <div>
            <h1 className="text-lg font-bold text-[#2d5a27] leading-tight">社区花园堆肥箱</h1>
            <p className="text-xs text-gray-500">实时状态监测</p>
          </div>
        </div>

        <div className="h-8 w-px bg-gray-200 mx-1" />

        <div className="flex flex-wrap gap-2 flex-1">
          {bins.map((bin) => (
            <div
              key={bin.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#f1f8e9] to-[#e8f5e9] border border-[#c5e1a5]"
            >
              <span className="font-semibold text-sm text-[#33691e]">{bin.name}</span>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <Thermometer size={12} color={temperatureToColorHex(bin.temperature)} />
                <span>{bin.temperature.toFixed(0)}°C</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <Droplets size={12} className="text-[#29b6f6]" />
                <span>{bin.humidity.toFixed(0)}%</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-600">
                <Sprout size={12} className="text-[#66bb6a]" />
                <span>{bin.maturity.toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Clock size={14} />
          <span>更新于 {formatTime(lastUpdated)}</span>
        </div>
      </div>
    </div>
  );
}
