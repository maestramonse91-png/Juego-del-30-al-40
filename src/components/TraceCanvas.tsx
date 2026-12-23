import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Eraser, Check } from 'lucide-react';

interface TraceCanvasProps {
  number: number;
  strokeColor: string;
  disabled?: boolean;
  onEvaluate: (coverage: number) => void;
}

const CANVAS_W = 360;
const CANVAS_H = 260;

export const TraceCanvas: React.FC<TraceCanvasProps> = ({
  number,
  strokeColor,
  disabled = false,
  onEvaluate,
}) => {
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const userMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const [hasStroke, setHasStroke] = useState(false);

  const initCanvases = useCallback(() => {
    const drawCanvas = drawCanvasRef.current;
    if (!drawCanvas) return;
    const ctx = drawCanvas.getContext('2d');
    if (!ctx) return;

    // Clear drawing layer
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Prepare hidden guide mask & user mask for real trace coverage checking
    const mask = document.createElement('canvas');
    mask.width = CANVAS_W;
    mask.height = CANVAS_H;
    const mCtx = mask.getContext('2d');
    if (mCtx) {
      mCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      mCtx.font = '700 185px "Fredoka", "Nunito", sans-serif';
      mCtx.textAlign = 'center';
      mCtx.textBaseline = 'middle';
      mCtx.strokeStyle = '#000000';
      mCtx.lineWidth = 18;
      mCtx.lineJoin = 'round';
      mCtx.lineCap = 'round';
      mCtx.strokeText(String(number), CANVAS_W / 2, CANVAS_H / 2 + 6);
    }
    maskCanvasRef.current = mask;

    const uMask = document.createElement('canvas');
    uMask.width = CANVAS_W;
    uMask.height = CANVAS_H;
    userMaskCanvasRef.current = uMask;

    setHasStroke(false);
    isDrawingRef.current = false;
    lastPtRef.current = null;
  }, [number]);

  useEffect(() => {
    initCanvases();
  }, [initCanvases]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const paintSegment = (
    from: { x: number; y: number },
    to: { x: number; y: number }
  ) => {
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }

    const uCtx = userMaskCanvasRef.current?.getContext('2d');
    if (uCtx) {
      uCtx.strokeStyle = '#000000';
      uCtx.lineWidth = 34; // Generous kid-friendly hitbox radius
      uCtx.lineCap = 'round';
      uCtx.lineJoin = 'round';
      uCtx.beginPath();
      uCtx.moveTo(from.x, from.y);
      uCtx.lineTo(to.x, to.y);
      uCtx.stroke();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    isDrawingRef.current = true;
    lastPtRef.current = pt;
    paintSegment(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
    setHasStroke(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || disabled) return;
    const pt = getPoint(e);
    if (lastPtRef.current) {
      paintSegment(lastPtRef.current, pt);
    }
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPtRef.current = null;
  };

  const computeCoverage = (): number => {
    const mask = maskCanvasRef.current;
    const uMask = userMaskCanvasRef.current;
    if (!mask || !uMask) return 0;
    const mCtx = mask.getContext('2d');
    const uCtx = uMask.getContext('2d');
    if (!mCtx || !uCtx) return 0;

    const mData = mCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    const uData = uCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;

    let guideCount = 0;
    let hitCount = 0;
    // Sample every 4th pixel for fast mobile performance
    for (let i = 3; i < mData.length; i += 16) {
      if (mData[i] > 100) {
        guideCount++;
        if (uData[i] > 100) {
          hitCount++;
        }
      }
    }
    return guideCount === 0 ? 0 : hitCount / guideCount;
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="relative w-full max-w-[380px] aspect-[360/260] bg-[#FFFDF8] rounded-3xl border-4 border-cream-deep candy-shadow overflow-hidden select-none">
        {/* Soft horizontal writing guidelines */}
        <div
          className="absolute inset-x-6 top-[16%] border-t-2 border-dashed border-cocoa/10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-cocoa/10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-6 bottom-[16%] border-t-2 border-dashed border-cocoa/10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Dotted guide number rendered in SVG for razor-sharp mobile clarity */}
        <svg
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <text
            x={CANVAS_W / 2}
            y={CANVAS_H / 2 + 6}
            textAnchor="middle"
            dominantBaseline="central"
            fill="none"
            stroke="#C9B2A6"
            strokeWidth="7"
            strokeDasharray="12 12"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              fontFamily: '"Fredoka", "Nunito", sans-serif',
              fontSize: '185px',
              fontWeight: 700,
            }}
          >
            {number}
          </text>
        </svg>

        {/* Interactive finger-tracing canvas */}
        <canvas
          ref={drawCanvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
          aria-label={`Área para remarcar el número ${number}`}
        />
      </div>

      <div className="flex items-center gap-3 w-full max-w-[380px] justify-center">
        <button
          type="button"
          onClick={initCanvases}
          disabled={disabled || !hasStroke}
          className="candy-btn candy-shadow-cocoa min-h-[50px] px-5 rounded-2xl bg-white hover:bg-cream-deep border-2 border-cocoa/15 font-display font-bold text-base text-cocoa flex items-center gap-2 disabled:opacity-40 cursor-pointer"
        >
          <Eraser className="w-5 h-5 text-strawberry" />
          <span>Borrar</span>
        </button>

        <button
          type="button"
          onClick={() => onEvaluate(computeCoverage())}
          disabled={disabled || !hasStroke}
          className="candy-btn candy-btn-mint candy-shadow-mint min-h-[50px] px-7 rounded-2xl bg-mint hover:bg-mint-dark border-2 border-mint-dark font-display font-bold text-lg text-white flex items-center gap-2 disabled:opacity-40 cursor-pointer"
        >
          <Check className="w-6 h-6 stroke-[3]" />
          <span>¡Listo!</span>
        </button>
      </div>
    </div>
  );
};
