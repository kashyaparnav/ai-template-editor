"use client";

interface SelectionBoxProps {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function SelectionBox({
  x,
  y,
  width,
  height,
}: SelectionBoxProps) {
  return (
    <div
      className="pointer-events-none absolute z-[9999] border-2 border-[#ff5630]"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
    />
  );
}