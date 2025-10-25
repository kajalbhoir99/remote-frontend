import React, { useRef, useEffect, useState } from "react";
import * as Y from "yjs";
import { WebrtcProvider } from "y-webrtc";

const Whiteboard = ({ workspaceId }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [penSize, setPenSize] = useState(2);
  const [strokesArray, setStrokesArray] = useState(null);

  useEffect(() => {
    const doc = new Y.Doc();
    const provider = new WebrtcProvider(workspaceId, doc);
    const strokes = doc.getArray("strokes");
    setStrokesArray(strokes);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokes.toArray().forEach((stroke) => {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.stroke();
      });
    };

    strokes.observe(() => requestAnimationFrame(render));

    return () => {
      provider.destroy();
      doc.destroy();
    };
  }, [workspaceId]);

  const startDrawing = (e) => {
    if (!strokesArray) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const newStroke = {
      color,
      width: penSize,
      points: [{ x: e.clientX - rect.left, y: e.clientY - rect.top }],
    };
    strokesArray.push([newStroke]);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing || !strokesArray) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const lastStroke = strokesArray.get(strokesArray.length - 1);
    lastStroke.points.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    strokesArray.delete(strokesArray.length - 1, 1);
    strokesArray.push([lastStroke]);
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    if (strokesArray) strokesArray.delete(0, strokesArray.length);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-3 mb-2">
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-10 h-10 cursor-pointer"
        />
        <input
          type="range"
          min="1"
          max="20"
          value={penSize}
          onChange={(e) => setPenSize(parseInt(e.target.value))}
        />
        <button
          onClick={clearCanvas}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
        >
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={1000}
        height={600}
        className="border rounded-lg shadow-lg bg-white"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    </div>
  );
};

export default Whiteboard;
