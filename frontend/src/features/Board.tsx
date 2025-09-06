import React, { useState, useRef } from "react";
import GraphBoard from "./GraphBoard";

type Point = {
  x: number;
  y: number;
};
type Line = {
  id: string;
  points: Point[];
};

const WIDTH= 800
const HEIGHT= 600;

const Board = () => {
  const [lines, setLines] = useState<Line[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [scale, setScale] = useState(40);
  //add setOrigin later
  const [origin] = useState({x: WIDTH/2, y: HEIGHT/2});
  const [currentId, setCurrentId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

 

  const generateId = () => crypto.randomUUID();

  const handleWheel = (e: React.WheelEvent) => {
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.1 : 0.9; // scroll up = zoom in
  setScale(prev => Math.max(5, prev * factor));
};

  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    const id = generateId();
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const startingPoint = {
      x: e.clientX - svgRect.left,
      y: e.clientY - svgRect.top,
    };

    setIsDrawing(true);
    setCurrentId(id);

    setLines((prev) => [...prev, { id, points: [startingPoint] }]);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawing || !currentId) return;

    const svgRect = svgRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const newPoint = {
      x: e.clientX - svgRect.left,
      y: e.clientY - svgRect.top,
    };

    setLines((prev) =>
      prev.map((line) =>
        line.id === currentId
          ? { ...line, points: [...line.points, newPoint] }
          : line
      )
    );
  };

  const handleMouseUp = () => setIsDrawing(false);
  const handleMouseLeave = () => setIsDrawing(false);

  const handleClearDrawing = () => {
    setScale(40)
    setLines([]);
  };

  return (
    <div className="relative border border-white" onWheel= {handleWheel} style={{ width: WIDTH, height: HEIGHT }}>
      {/* Background grid */}
      <GraphBoard width={WIDTH} height={HEIGHT} scale={scale} origin={origin} />

      {/* Drawing layer */}
      <svg
        ref={svgRef}
        className="absolute top-0 left-0"
        width={WIDTH}
        height={HEIGHT}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        
      >
        {lines.map(({ id, points }) => (
          <polyline
            key={id}
            points={points.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="white"
            strokeWidth={2}
          />
        ))}
      </svg>

      {/* Button */}
      <button
        onClick={handleClearDrawing}
        className="absolute bottom-2 left-2 px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Clear Drawing
      </button>
    </div>
  );
};

export default Board;
