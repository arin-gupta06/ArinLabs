import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../data/projects';
import { soundManager } from '../utils/sound';

interface PhysicsStickersProps {
  onSelectProjectName: (name: string) => void;
  className?: string;
}

interface PhysicsNode {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  textColor: string;
  isDragging: boolean;
}

export const PhysicsStickers: React.FC<PhysicsStickersProps> = ({ onSelectProjectName, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<PhysicsNode[]>([
    { id: 'mimir', name: 'MIMIR', category: 'AI Inference', x: 80, y: 70, vx: 1.2, vy: 1.0, radius: 46, color: '#8355F7', textColor: '#FFFFFF', isDragging: false },
    { id: 'repolens', name: 'RepoLens', category: 'AST 50k Nodes', x: 220, y: 120, vx: -1.0, vy: 1.4, radius: 52, color: '#06B6D4', textColor: '#0C1929', isDragging: false },
    { id: 'algofight', name: 'AlgoFight', category: '12ms Arena', x: 350, y: 80, vx: 1.5, vy: -1.1, radius: 48, color: '#D8FF63', textColor: '#191818', isDragging: false },
    { id: 'campusgate', name: 'CampusGate', category: '98.2% YOLOv8', x: 120, y: 220, vx: -1.3, vy: -1.2, radius: 50, color: '#10B981', textColor: '#FFFFFF', isDragging: false },
    { id: 'cbct', name: 'CBCT 3D', category: '3D Terrain', x: 280, y: 210, vx: 1.1, vy: -1.4, radius: 46, color: '#F43F5E', textColor: '#FFFFFF', isDragging: false },
    { id: 'aetheros', name: 'AetherOS', category: 'Chaos Wasm', x: 400, y: 180, vx: -1.4, vy: 1.2, radius: 46, color: '#3B82F6', textColor: '#FFFFFF', isDragging: false },
  ]);

  const nodesRef = useRef(nodes);
  nodesRef.current = nodes;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = 320);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 320;
    };
    window.addEventListener('resize', handleResize);

    // Physics Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const currentNodes = nodesRef.current;

      // Update positions and bounce against canvas boundaries
      currentNodes.forEach((node, i) => {
        if (!node.isDragging) {
          node.x += node.vx;
          node.y += node.vy;

          // Wall Collisions with elasticity
          if (node.x - node.radius < 0) {
            node.x = node.radius;
            node.vx = -node.vx * 0.95;
          } else if (node.x + node.radius > width) {
            node.x = width - node.radius;
            node.vx = -node.vx * 0.95;
          }

          if (node.y - node.radius < 0) {
            node.y = node.radius;
            node.vy = -node.vy * 0.95;
          } else if (node.y + node.radius > height) {
            node.y = height - node.radius;
            node.vy = -node.vy * 0.95;
          }
        }

        // Inter-node collisions
        for (let j = i + 1; j < currentNodes.length; j++) {
          const other = currentNodes[j];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = node.radius + other.radius;

          if (dist < minDist && dist > 0) {
            // Overlap resolution
            const overlap = (minDist - dist) / 2;
            const nx = dx / dist;
            const ny = dy / dist;

            if (!node.isDragging) {
              node.x -= nx * overlap;
              node.y -= ny * overlap;
            }
            if (!other.isDragging) {
              other.x += nx * overlap;
              other.y += ny * overlap;
            }

            // Swap velocities (elastic bounce)
            const kx = node.vx - other.vx;
            const ky = node.vy - other.vy;
            const p = 2 * (nx * kx + ny * ky) / 2;

            if (!node.isDragging) {
              node.vx -= p * nx * 0.95;
              node.vy -= p * ny * 0.95;
            }
            if (!other.isDragging) {
              other.vx += p * nx * 0.95;
              other.vy += p * ny * 0.95;
            }
          }
        }

        // Draw Node Circle
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = node.isDragging ? 25 : 12;
        ctx.fill();

        // Border ring
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.restore();

        // Text Labels
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = node.textColor;
        ctx.font = 'bold 13px Oswald, sans-serif';
        ctx.fillText(node.name.toUpperCase(), node.x, node.y - 7);

        ctx.font = 'bold 9px JetBrains Mono, monospace';
        ctx.fillStyle = node.textColor;
        ctx.globalAlpha = 0.85;
        ctx.fillText(node.category, node.x, node.y + 10);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    // Mouse Dragging & Flinging Physics
    let draggedNodeIndex: number | null = null;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseVx = 0;
    let mouseVy = 0;

    const onMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const currentNodes = nodesRef.current;
      for (let i = 0; i < currentNodes.length; i++) {
        const n = currentNodes[i];
        const dist = Math.sqrt((mouseX - n.x) ** 2 + (mouseY - n.y) ** 2);
        if (dist <= n.radius) {
          draggedNodeIndex = i;
          n.isDragging = true;
          lastMouseX = mouseX;
          lastMouseY = mouseY;
          soundManager.playClick();
          break;
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (draggedNodeIndex === null) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      mouseVx = mouseX - lastMouseX;
      mouseVy = mouseY - lastMouseY;
      lastMouseX = mouseX;
      lastMouseY = mouseY;

      const node = nodesRef.current[draggedNodeIndex];
      node.x = mouseX;
      node.y = mouseY;
    };

    const onMouseUp = () => {
      if (draggedNodeIndex !== null) {
        const node = nodesRef.current[draggedNodeIndex];
        node.isDragging = false;
        // Impart fling velocity
        node.vx = Math.max(-10, Math.min(10, mouseVx * 0.8));
        node.vy = Math.max(-10, Math.min(10, mouseVy * 0.8));

        // If it was a quick click without big drag, open project
        if (Math.abs(mouseVx) < 2 && Math.abs(mouseVy) < 2) {
          onSelectProjectName(node.id);
        }

        draggedNodeIndex = null;
      }
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animId);
    };
  }, [onSelectProjectName]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-flst-xl overflow-hidden bg-black/40 dark:bg-black/60 border border-white/10 p-3 select-none ${className}`}
    >
      <div className="flex items-center justify-between px-2 pb-2 text-[11px] font-mono text-gray-400">
        <span className="flex items-center gap-1.5 text-[#D8FF63] font-bold">
          <span>●</span>
          <span>Interactive 2D Physics Gravity Sandbox (Click, Grab & Fling Orbs)</span>
        </span>
        <span className="text-gray-500 hidden sm:inline">Elastic Collision Engine</span>
      </div>
      <canvas ref={canvasRef} className="w-full h-[320px] cursor-grab active:cursor-grabbing block" />
    </div>
  );
};

