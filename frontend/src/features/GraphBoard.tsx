// GraphBoard.tsx (React + TSX, simplified)
// import { useRef, useState, useEffect } from "react";

type Vec2 = { x: number; y: number };

interface GraphBoardProps {
  width: number;
  height: number;
  scale: number; // px per unit
  origin?: Vec2; // px origin (screen coords); default center
  showLabels?: boolean;
}

export default function GraphBoard({
  width,
  height,
  scale,
  origin,
  showLabels = true,
}: GraphBoardProps) {
  const ox = origin?.x ?? width / 2;
  const oy = origin?.y ?? height / 2;

  // visible world bounds
  const left = (0 - ox) / scale;
  const right = (width - ox) / scale;
  const top = (oy - 0) / scale;
  const bottom = (oy - height) / scale;

  // tick spacing in world units (choose nice interval)
  const niceStep = (pxStep: number) => pxStep / scale; // e.g. 40 px
  const step = niceStep(40); // ~ 40 px between grid lines

  // compute ticks
  const floorTo = (v: number, s: number) => Math.floor(v / s) * s;
  const xStart = floorTo(left, step);
  const xEnd = Math.ceil(right / step) * step;
  const yStart = floorTo(bottom, step);
  const yEnd = Math.ceil(top / step) * step;

  // group transform: map world coords -> screen by translate + scale + flip
  const viewTransform = `translate(${ox},${oy}) scale(${scale},${-scale})`;

  const ticksX: number[] = [];
  for (let x = xStart; x <= xEnd + 1e-9; x += step)
    ticksX.push(parseFloat(x.toFixed(6)));
  const ticksY: number[] = [];
  for (let y = yStart; y <= yEnd + 1e-9; y += step)
    ticksY.push(parseFloat(y.toFixed(6)));

  return (
    <svg width={width} height={height} style={{ background: "#0b1220" }}>
      <defs>
        <pattern
          id="grid"
          width={step * scale}
          height={step * scale}
          patternUnits="userSpaceOnUse"
        >
          <rect width={step * scale} height={step * scale} fill="transparent" />
          <path
            d={`M ${step * scale} 0 L 0 0 0 ${step * scale}`}
            stroke="#111827"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* use group transform so children use **world** coords */}
      <g transform={viewTransform}>
        {/* grid lines (thin) */}
        {ticksX.map((x, i) => (
          <line
            key={`vx${i}`}
            x1={x}
            x2={x}
            y1={yStart - 5}
            y2={yEnd + 5}
            stroke="#2d3748"
            strokeWidth={0.02}
          />
        ))}
        {ticksY.map((y, i) => (
          <line
            key={`hy${i}`}
            x1={xStart - 5}
            x2={xEnd + 5}
            y1={y}
            y2={y}
            stroke="#2d3748"
            strokeWidth={0.02}
          />
        ))}

        {/* axes */}
        <line
          x1={xStart - 5}
          x2={xEnd + 5}
          y1={0}
          y2={0}
          stroke="#fff"
          strokeWidth={0.03}
        />
        <line
          x1={0}
          x2={0}
          y1={yStart - 5}
          y2={yEnd + 5}
          stroke="#fff"
          strokeWidth={0.03}
        />

        {/* labels (rendered in world coordinates, text gets flipped back) */}
        {showLabels &&
          ticksX.map((x, i) =>
            x === 0 ? null : (
              <g key={"xl" + i} transform="scale(1,-1)">
                <text
                  x={x}
                  y={0.4}
                  fontSize={0.25}
                  textAnchor="middle"
                  fill="#ddd"
                >
                  {x}
                </text>
              </g>
            )
          )}
        {showLabels &&
          ticksY.map((y, i) =>
            y === 0 ? null : (
              <g key={"yl" + i} transform="scale(1,-1)">
                <text
                  x={0.15}
                  y={-y}
                  fontSize={0.25}
                  textAnchor="start"
                  fill="#ddd"
                >
                  {y}
                </text>
              </g>
            )
          )}
      </g>
    </svg>
  );
}
