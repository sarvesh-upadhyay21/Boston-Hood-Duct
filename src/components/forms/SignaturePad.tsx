"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { Eraser, PenTool } from "lucide-react";

interface SignaturePadProps {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  height?: number;
  required?: boolean;
  error?: string;
}

export function SignaturePad({
  label,
  value,
  onChange,
  height = 96,
  required = false,
  error,
}: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [hasStrokes, setHasStrokes] = useState(Boolean(value));
  const showSignature = hasStrokes || Boolean(value);

  const syncCanvasResolution = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetWidth = Math.round(rect.width * dpr);
    const targetHeight = Math.round(height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      const ctx = canvas.getContext("2d");
      const previous = value;
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#0B1F3A";

        if (previous) {
          const img = new window.Image();
          img.onload = () => {
            ctx.drawImage(img, 0, 0, rect.width, height);
          };
          img.src = previous;
        }
      }
    }
  }, [height, value]);

  useEffect(() => {
    syncCanvasResolution();
    window.addEventListener("resize", syncCanvasResolution);
    return () => window.removeEventListener("resize", syncCanvasResolution);
  }, [syncCanvasResolution]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    setHasStrokes(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!ctxAvailable(canvas)) return;
    const ctx = canvas!.getContext("2d")!;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    onChange(canvas.toDataURL("image/png"));
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    setHasStrokes(false);
    onChange("");
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A]">
          <PenTool className="h-3.5 w-3.5 text-[#E11D2E]" />
          <span>
            {label}
            {required && (
              <span className="ml-0.5 text-[#E11D2E]" aria-hidden="true">
                *
              </span>
            )}
          </span>
        </span>
        {showSignature && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-[#E11D2E] hover:text-[#E11D2E] print:hidden"
          >
            <Eraser className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>

      <div
        className={`relative overflow-hidden rounded-xl border bg-white ${
          error ? "border-[#E11D2E] ring-1 ring-[#E11D2E]/30" : "border-slate-300"
        }`}
      >
        <canvas
          ref={canvasRef}
          style={{ height: `${height}px` }}
          className="block w-full touch-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
        {!showSignature && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium text-slate-400">
            Sign here (touch or mouse)
          </div>
        )}
      </div>
      {error && (
        <p className="text-[11px] font-semibold text-[#E11D2E]">{error}</p>
      )}
    </div>
  );
}

function ctxAvailable(canvas: HTMLCanvasElement | null) {
  return Boolean(canvas && canvas.getContext("2d"));
}
