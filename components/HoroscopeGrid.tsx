import React from 'react';
import { HoroscopeResult } from '../types';
import { GRID_LAYOUT, CHI_TO_GRID_MAP } from '../constants';
import PalaceCard from './PalaceCard';
import CenterInfo from './CenterInfo';

interface HoroscopeGridProps {
  data: HoroscopeResult;
  onReset: () => void;
}

const HoroscopeGrid: React.FC<HoroscopeGridProps> = ({ data, onReset }) => {
  // We need to render a 4x4 grid.
  // The GRID_LAYOUT array tells us which 'Earthly Branch Index' (0-11) goes into which cell (0-15).
  // -1 means it's part of the center hole.

  // 1. Create an array of 16 elements.
  const gridCells = Array(16).fill(null);
  
  // 2. Map palaces to the grid cells
  // data.palaces is an array where index 0 = Palace Tý, index 1 = Palace Sửu...
  // We need to place data.palaces[0] into gridCells[14] (because Tý is at grid index 14).
  
  // Actually, we can just iterate 0..15
  const renderCells = () => {
    return GRID_LAYOUT.map((chiIndex, gridIndex) => {
        // Handle Center
        if (chiIndex === -1) {
            // Only render the center component once, at the first occurrence (index 5)
            // The center spans row 2 & 3, col 2 & 3.
            // Indices: 5, 6, 9, 10.
            if (gridIndex === 5) {
                return <CenterInfo key="center" data={data.centerInfo} />;
            }
            return null; // Don't render anything for other center cells, as CenterInfo spans them
        }

        // Handle Palace
        const palaceData = data.palaces.find(p => p.id === chiIndex);
        if (!palaceData) return <div key={gridIndex} className="bg-gray-100">Error</div>;

        return <PalaceCard key={gridIndex} palace={palaceData} />;
    });
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto p-2 md:p-8 bg-white shadow-2xl rounded-sm">
        <div className="mb-4 flex justify-between items-center print:hidden">
            <button onClick={onReset} className="text-gray-500 hover:text-primary flex items-center gap-1 text-sm font-medium">
                ← Quay lại
            </button>
            <button onClick={() => window.print()} className="bg-gray-800 text-white px-3 py-1 rounded text-sm hover:bg-black">
                In lá số
            </button>
        </div>

        <div className="grid grid-cols-4 gap-[1px] bg-gray-300 border border-gray-300">
             {renderCells()}
        </div>
        
        <div className="mt-4 text-xs text-gray-500 text-center">
             * Lá số này được lập bởi chương trình tự động. Kết quả chỉ mang tính tham khảo.
        </div>
    </div>
  );
};

export default HoroscopeGrid;