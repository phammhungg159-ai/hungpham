import React from 'react';
import { Palace, StarBrightness } from '../types';

interface PalaceCardProps {
  palace: Palace;
}

const PalaceCard: React.FC<PalaceCardProps> = ({ palace }) => {
  // Determine if this is a "Label" that should be highlighted (e.g. Mệnh, Thân)
  const isSpecial = palace.label === 'MỆNH' || palace.label === 'THÂN';

  return (
    <div className={`relative bg-white border border-palace-border min-h-[160px] md:min-h-[200px] flex flex-col p-1 text-xs md:text-sm shadow-sm ${isSpecial ? 'bg-orange-50' : ''}`}>
      
      {/* Header: Can Chi - Label */}
      <div className="flex justify-between items-start font-bold text-gray-600 mb-1 px-1">
         <span className={palace.can.length > 0 ? "text-orange-700" : ""}>{palace.can}.{palace.positionName}</span>
         <span className={`uppercase ${isSpecial ? 'bg-red-600 text-white px-1 rounded-sm' : 'text-gray-800'}`}>
            {palace.label}
         </span>
         <span className="text-gray-800">{palace.number}</span>
      </div>

      {/* Stars Container */}
      <div className="flex-grow flex flex-col gap-0.5 px-1 py-1 overflow-y-auto">
        
        {/* Major Stars */}
        {palace.majorStars.map((star, idx) => (
          <div key={`major-${idx}`} className={`font-bold text-sm md:text-base flex justify-between ${star.isGood ? 'text-star-good' : 'text-star-bad'}`}>
            <span>{star.name}</span>
            {star.brightness && <span className="text-[10px] md:text-xs opacity-80 ml-1 mt-0.5">{star.brightness}</span>}
          </div>
        ))}

        {/* Separator if needed, usually minor stars just flow below */}
        {palace.majorStars.length > 0 && <div className="h-1"></div>}

        {/* Minor Stars */}
        <div className="flex flex-wrap gap-x-3 gap-y-0.5 content-start">
             {/* Render Good Minor Stars first */}
             <div className="flex flex-col w-1/2">
                {palace.minorStars.filter(s => s.isGood).map((star, idx) => (
                    <div key={`minor-good-${idx}`} className="text-star-good font-medium text-[11px] md:text-xs">
                    {star.name}
                    </div>
                ))}
             </div>
             {/* Render Bad Minor Stars */}
             <div className="flex flex-col w-1/2 text-right">
                {palace.minorStars.filter(s => !s.isGood).map((star, idx) => (
                    <div key={`minor-bad-${idx}`} className="text-star-bad font-medium text-[11px] md:text-xs">
                    {star.name}
                    </div>
                ))}
             </div>
        </div>
      </div>

      {/* Footer: Trieu/Tuan & Tieuhan */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between items-end p-1 pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
            {palace.hasTriet && <span className="bg-black text-white text-[9px] px-1 py-0.5 rounded-[2px] leading-none">Triệt</span>}
            {palace.hasTuan && <span className="bg-gray-800 text-white text-[9px] px-1 py-0.5 rounded-[2px] leading-none">Tuần</span>}
        </div>
        
        {/* Vòng Tràng Sinh or Tieuhan */}
        <div className="font-bold text-gray-800">{palace.tieuhan}</div>
      </div>
      
    </div>
  );
};

export default PalaceCard;