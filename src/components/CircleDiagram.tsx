import React, { useState } from 'react';
import { Relation } from '../types';
import { getDestinyProfile, ELEMENT_VIBRANCIES, calculateZodiac } from '../utils/destiny';

interface CircleDiagramProps {
  relations: Relation[];
  selectedCircle: number | null;
  onSelectCircle: (circle: number | null) => void;
  onSelectRelation: (relation: Relation) => void;
}

export const CIRCLES_CONFIG = [
  { id: 1, name: "Vòng 1 (Inner Circle)", limit: 5, color: "#1A1A1A", bg: "bg-neutral-100", text: "text-black", border: "border-black", r: 50 },
  { id: 2, name: "Vòng 2 (Key Partners)", limit: 15, color: "#333333", bg: "bg-neutral-50", text: "text-neutral-800", border: "border-black/50", r: 92 },
  { id: 3, name: "Vòng 3 (Network)", limit: 50, color: "#555555", bg: "bg-neutral-100/50", text: "text-neutral-700", border: "border-black/30", r: 140 },
  { id: 4, name: "Vòng 4 (Acquaintances)", limit: 999, color: "#777777", bg: "bg-neutral-50/50", text: "text-neutral-500", border: "border-black/20", r: 190 }
];

export const CircleDiagram: React.FC<CircleDiagramProps> = ({
  relations,
  selectedCircle,
  onSelectCircle,
  onSelectRelation
}) => {
  const [hoveredCircle, setHoveredCircle] = useState<number | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Relation | null>(null);

  const cx = 220;
  const cy = 220;

  // Group relations by circle
  const groupedRelations = {
    1: relations.filter(r => r.circle === 1),
    2: relations.filter(r => r.circle === 2),
    3: relations.filter(r => r.circle === 3),
    4: relations.filter(r => r.circle === 4)
  };

  return (
    <div className="flex flex-col items-center justify-center p-5 md:p-6 bg-white border border-black/15 shadow-[3px_3px_0px_rgba(0,0,0,0.05)] rounded-2xl">
      <div className="mb-4 text-center">
        <h3 className="font-editorial-serif font-black text-black text-lg uppercase tracking-tight flex items-center justify-center gap-2">
          <span>HỒ SƠ VŨ TRỤ QUAN HỆ</span>
        </h3>
        <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider font-mono">
          Rê chuột khoanh vùng • Nhấp vào nút/avatar để xem luận giải
        </p>
      </div>

      <div className="relative w-full max-w-[340px] xs:max-w-[380px] sm:max-w-[440px] aspect-square flex items-center justify-center bg-[#F9F7F2] p-2 border border-black/10 rounded-2xl">
        <svg 
          viewBox="0 0 440 440" 
          className="w-full h-full select-none"
        >
          <defs>
            {/* Soft shadows for user badges */}
            <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.1" />
            </filter>
          </defs>

          {/* Solid Editorial Ivory Background */}
          <rect width="440" height="440" fill="#F9F7F2" rx="0" />

          {/* Core Central Dot: YOU (Tôi) */}
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Pulsing core effect */}
            <circle r="16" fill="#1A1A1A" opacity="0.1" className="animate-pulse" />
            <circle r="11" fill="#1A1A1A" />
            <text 
              textAnchor="middle" 
              dy="3" 
              fill="#F9F7F2" 
              className="text-[9px] font-mono tracking-wider font-bold"
            >
              TÔI
            </text>
          </g>

          {/* Render orbits backward (outermost first) to avoid mouse event blockage */}
          {[...CIRCLES_CONFIG].reverse().map((circle) => {
            const isSelected = selectedCircle === circle.id;
            const isHovered = hoveredCircle === circle.id;
            
            const members = groupedRelations[circle.id as keyof typeof groupedRelations] || [];
            const count = members.length;
            const hasLimit = circle.limit < 999;
            const limitText = hasLimit ? `/${circle.limit}` : '';

            return (
              <g key={circle.id}>
                {/* Visual ring area for mouse hover */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={circle.r}
                  fill="none"
                  stroke={isSelected ? "#1A1A1A" : (isHovered ? "rgba(26,26,26,0.3)" : "rgba(26,26,26,0.12)")}
                  strokeWidth={isSelected ? 3.5 : (isHovered ? 8 : 1.25)}
                  strokeDasharray={circle.id === 4 ? "4 4" : "none"}
                  className="transition-all duration-300 cursor-pointer"
                  onClick={() => onSelectCircle(selectedCircle === circle.id ? null : circle.id)}
                  onMouseEnter={() => setHoveredCircle(circle.id)}
                  onMouseLeave={() => setHoveredCircle(null)}
                />

                {/* Ring Indicator Badge Text labels aligned vertically */}
                <text
                  x={cx}
                  y={cy - circle.r - 4}
                  textAnchor="middle"
                  fill={isHovered || isSelected ? "#1A1A1A" : "rgba(26,26,26,0.45)"}
                  className="text-[9px] font-mono tracking-widest font-black pointer-events-none transition-colors duration-200"
                >
                  V{circle.id} ({count}{limitText})
                </text>

                {/* Plot the actual people points evenly spaced along this orbit limit */}
                {members.map((person, index) => {
                  const total = count;
                  // Distribute on the circle
                  const angle = (index * 2 * Math.PI) / total + (circle.id * 0.45); // offset starting angle by circle id to prevent alignment overlapping
                  const px = cx + circle.r * Math.cos(angle);
                  const py = cy + circle.r * Math.sin(angle);

                  const initials = person.name.split(' ').pop()?.substring(0, 2) || "P";
                  const elementColor = person.element ? ELEMENT_VIBRANCIES[person.element]?.color || "#cbd5e1" : "#1A1A1A";

                  const isNodeHovered = hoveredNode?.id === person.id;

                  return (
                    <g 
                      key={person.id}
                      transform={`translate(${px}, ${py})`}
                      className="cursor-pointer"
                      onClick={() => onSelectRelation(person)}
                      onMouseEnter={() => setHoveredNode(person)}
                      onMouseLeave={() => setHoveredNode(null)}
                    >
                      {/* Floating hover highlight circle */}
                      <circle 
                        r={isNodeHovered ? 17 : 13} 
                        fill={isNodeHovered ? "rgba(26,26,26,0.1)" : "#ffffff"} 
                        stroke={isNodeHovered ? "#1A1A1A" : "rgba(26,26,26,0.35)"} 
                        strokeWidth={isNodeHovered ? 2.5 : 1.25}
                        filter="url(#soft-shadow)"
                        className="transition-all duration-200"
                      />
                      
                      {/* Tiny visual element sign icon indicator */}
                      <circle
                        cx="9"
                        cy="-9"
                        r="4"
                        fill={elementColor}
                        stroke="#ffffff"
                        strokeWidth="0.75"
                        className="transition-all duration-200"
                      />

                      {/* Monogram name character */}
                      <text
                        textAnchor="middle"
                        dy="3"
                        fill="#1A1A1A"
                        className="text-[8px] font-mono font-bold select-none pointer-events-none"
                      >
                        {initials.toUpperCase()}
                      </text>

                      {/* Floating mini-label for desktop/large view */}
                      {isNodeHovered && (
                        <g transform="translate(0, 24)" className="z-50 pointer-events-none">
                          <rect 
                            x="-50" 
                            y="-11" 
                            width="100" 
                            height="16" 
                            rx="0" 
                            fill="#1A1A1A" 
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="0.5"
                          />
                          <text 
                            textAnchor="middle" 
                            fill="#F9F7F2" 
                            className="text-[7.5px] font-mono tracking-wide"
                          >
                            {person.name.length > 14 ? person.name.substring(0, 12) + '..' : person.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {/* Hover info overlay center */}
        {hoveredNode && (
          <div className="absolute top-[41%] left-[41%] w-[18%] h-[18%] flex flex-col items-center justify-center pointer-events-none bg-black border border-white/20 text-center text-white scale-110 shadow-lg p-1 transition-all duration-300 rounded-xl">
            <span className="text-[11px] font-editorial-serif font-bold truncate w-full px-1">{hoveredNode.name.split(' ').pop()}</span>
            <span className="text-[7px] font-mono text-neutral-300 mt-0.5">{calculateZodiac(hoveredNode.day, hoveredNode.month)}</span>
            {hoveredNode.element && (
              <span className="text-[6px] font-mono font-bold px-1 rounded-md bg-white text-black mt-0.5 scale-90">
                {hoveredNode.element}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[10px] sm:text-xs w-full max-w-sm">
        {CIRCLES_CONFIG.map((c) => {
          const isSelected = selectedCircle === c.id;
          const count = relations.filter(r => r.circle === c.id).length;
          const isOverLimit = c.id !== 4 && count > c.limit;

          return (
            <button
              id={`btn-circle-legend-${c.id}`}
              key={c.id}
              onClick={() => onSelectCircle(isSelected ? null : c.id)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono tracking-wider transition-all uppercase flex items-center justify-between gap-1.5 grow ${
                isSelected 
                  ? `bg-black text-white hover:bg-neutral-800 border-black` 
                  : `bg-white text-neutral-800 border-black/15 hover:bg-neutral-50`
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span 
                  className="w-2.5 h-2.5 rounded-full border border-black/20" 
                  style={{ backgroundColor: c.color }}
                />
                <span>VÒNG {c.id}</span>
              </div>
              <span className={`font-mono font-bold px-1 rounded-md ${
                isOverLimit 
                  ? 'bg-red-600 text-white animate-pulse' 
                  : isSelected ? 'bg-white/20 text-white' : 'bg-neutral-100 text-neutral-800 border border-black/10'
              }`}>
                {count}{c.id !== 4 ? `/${c.limit}` : ''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
