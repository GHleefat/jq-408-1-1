import { Thermometer, Droplets, Sprout, X, type LucideIcon } from 'lucide-react';
import type { CompostBinData } from '@/types';
import { temperatureToColorHex } from '@/utils/colorMappings';

interface DetailModalProps {
  bin: CompostBinData;
  onClose: () => void;
}

function RingProgress({ value, color, label, icon: Icon }: { value: number; color: string; label: string; icon: LucideIcon }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90">
          <circle cx="48" cy="48" r={radius} stroke="#e0e0e0" strokeWidth="8" fill="none" />
          <circle
            cx="48"
            cy="48"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon size={22} color={color} />
        </div>
      </div>
      <p className="mt-2 text-xs text-gray-500">{label}</p>
      <p className="text-xl font-bold" style={{ color }}>{value.toFixed(1)}%</p>
    </div>
  );
}

export function DetailModal({ bin, onClose }: DetailModalProps) {
  const tempColor = temperatureToColorHex(bin.temperature);
  const tempPercent = Math.max(0, Math.min(100, ((bin.temperature - 20) / 60) * 100));

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/80"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          aria-label="关闭"
        >
          <X size={20} />
        </button>

        <div className="mb-5">
          <h2 className="text-2xl font-bold text-[#2d5a27]">{bin.name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            最后更新：{bin.lastUpdated.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-5">
          <div className="flex flex-col items-center">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 -rotate-90">
                <circle cx="48" cy="48" r="36" stroke="#e0e0e0" strokeWidth="8" fill="none" />
                <circle
                  cx="48"
                  cy="48"
                  r="36"
                  stroke={tempColor}
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 36}
                  strokeDashoffset={2 * Math.PI * 36 - (tempPercent / 100) * 2 * Math.PI * 36}
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Thermometer size={22} color={tempColor} />
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-500">温度</p>
            <p className="text-xl font-bold" style={{ color: tempColor }}>{bin.temperature.toFixed(1)}°C</p>
          </div>

          <RingProgress
            value={bin.humidity}
            color="#29b6f6"
            label="湿度"
            icon={Droplets}
          />

          <RingProgress
            value={bin.maturity}
            color="#66bb6a"
            label="成熟度"
            icon={Sprout}
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">堆肥状态</span>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              bin.maturity >= 80 ? 'bg-green-100 text-green-700' :
              bin.maturity >= 50 ? 'bg-yellow-100 text-yellow-700' :
              'bg-orange-100 text-orange-700'
            }`}>
              {bin.maturity >= 80 ? '✅ 已成熟，可使用' : bin.maturity >= 50 ? '⏳ 发酵中' : '🌱 初期阶段'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">温度状况</span>
            <span className={`text-sm font-semibold ${
              bin.temperature >= 65 ? 'text-red-600' :
              bin.temperature >= 40 ? 'text-orange-600' :
              'text-blue-600'
            }`}>
              {bin.temperature >= 65 ? '🔥 温度偏高' : bin.temperature >= 40 ? '☀️ 发酵正常' : '❄️ 温度偏低'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">湿度状况</span>
            <span className={`text-sm font-semibold ${
              bin.humidity >= 70 ? 'text-blue-600' :
              bin.humidity >= 40 ? 'text-green-600' :
              'text-yellow-600'
            }`}>
              {bin.humidity >= 70 ? '💧 湿度充足' : bin.humidity >= 40 ? '👍 湿度适中' : '⚠️ 需要补水'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
