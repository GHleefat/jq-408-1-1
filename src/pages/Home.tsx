import { useState } from 'react';
import { useCompostData } from '@/hooks/useCompostData';
import { Scene } from '@/components/Scene';
import { StatusBar } from '@/components/StatusBar';
import { DetailModal } from '@/components/DetailModal';

export default function Home() {
  const { bins } = useCompostData(60000);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedBin = bins.find((b) => b.id === selectedId) || null;
  const lastUpdated = bins.length > 0 ? bins[0].lastUpdated : new Date();

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#b8d4e3]">
      <StatusBar bins={bins} lastUpdated={lastUpdated} />

      <Scene
        bins={bins}
        selectedId={selectedId}
        onSelect={(id) => setSelectedId(id > 0 ? id : null)}
      />

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-white/70 backdrop-blur-md rounded-full px-4 py-2 text-xs text-gray-600 shadow-md border border-white/60">
          🖱️ 拖拽旋转视角 · 滚轮缩放 · 点击堆肥箱查看详情
        </div>
      </div>

      {selectedBin && (
        <DetailModal bin={selectedBin} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
