import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

type Vec = [number, number, number];
type Projected = { x: number; y: number; z: number; scale: number };
const POINTS: Vec[] = [[1,1,1],[-1,1,1],[-1,-1,1],[1,-1,1],[1,1,-1],[-1,1,-1],[-1,-1,-1],[1,-1,-1]];
const FACES = [[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]];
const MODULES = [
  { title: 'Agent systems', subtitle: 'Plan → retrieve → execute', label: 'Business Saathi', color: '#7af7d7', angle: 0.15, query: 'Your AI Business Saathi' },
  { title: 'Retrieval & RAG', subtitle: 'Ingest → rank → ground', label: 'IS Sarthi', color: '#a998ff', angle: 2.25, query: 'IS Sarthi' },
  { title: 'Model evaluation', subtitle: 'Baseline → train → measure', label: 'VerifiLM', color: '#ffc98f', angle: 4.35, query: 'VerifiLM' },
];
export default function EngineeringScene({ onExplore }: { onExplore: (query: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef({ yaw: -.55, pitch: -.34, dragging: false, x: 0, y: 0 });
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(true);
  const redraw = useRef<() => void>(() => {});
  const pauseRef = useRef(paused);
  const activeRef = useRef(active);
  useEffect(() => { pauseRef.current = paused; redraw.current(); }, [paused]);
  useEffect(() => { activeRef.current = active; redraw.current(); }, [active]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = (() => { try { return canvas?.getContext('2d') ?? null; } catch { return null; } })();
    if (!canvas || !ctx) { setReady(false); return; }
    let width = 0, height = 0, frame = 0, last = 0, yaw = target.current.yaw, pitch = target.current.pitch, phase = 0, visible = true;
    const schedule = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw); };
    const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; last = 0; };
    redraw.current = schedule;
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width; height = box.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr)); canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const project = (v: Vec): Projected => {
      const c = Math.cos(yaw), s = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch);
      const x = v[0] * c + v[2] * s, z0 = -v[0] * s + v[2] * c;
      const y = v[1] * p - z0 * q, z = v[1] * q + z0 * p;
      const scale = Math.min(width, height) * .23 / (1 + z / 8);
      return { x: width / 2 + x * scale, y: height / 2 + y * scale, z, scale };
    };
    const line = (points: Projected[], color: string, thickness = 1, close = false) => {
      if (!points.length) return;
      ctx.beginPath(); ctx.moveTo(points[0].x, points[0].y);
      points.slice(1).forEach(v => ctx.lineTo(v.x, v.y));
      if (close) ctx.closePath();
      ctx.strokeStyle = color; ctx.lineWidth = thickness; ctx.stroke();
    };
    const cube = (center: Vec, size: number, color: string, selected = false) => {
      const pts = POINTS.map(p => project([center[0] + p[0] * size, center[1] + p[1] * size, center[2] + p[2] * size]));
      const faces = FACES.map(face => ({ points: face.map(i => pts[i]), depth: face.reduce((s,i) => s + pts[i].z, 0) / 4 })).sort((a,b) => b.depth - a.depth);
      for (const face of faces) {
        ctx.beginPath(); ctx.moveTo(face.points[0].x, face.points[0].y); face.points.slice(1).forEach(p => ctx.lineTo(p.x,p.y)); ctx.closePath();
        ctx.fillStyle = color + (selected ? '30' : '13'); ctx.fill();
        ctx.strokeStyle = color + (selected ? 'e0' : '77'); ctx.lineWidth = selected ? 1.7 : 1; ctx.stroke();
      }
    };
    const draw = (now: number) => {
      frame = 0;
      const dt = last ? Math.min((now - last) / 1000, .04) : 0; last = now;
      if (!visible || document.hidden || width <= 0 || height <= 0) { last = 0; return; }
      if (!pauseRef.current && !target.current.dragging) { target.current.yaw += dt * .16; phase += dt; }
      yaw += (target.current.yaw - yaw) * (pauseRef.current ? 1 : .12);
      pitch += (target.current.pitch - pitch) * (pauseRef.current ? 1 : .12);
      ctx.clearRect(0,0,width,height);
      const glow = ctx.createRadialGradient(width/2,height/2,0,width/2,height/2,Math.min(width,height)*.47);
      glow.addColorStop(0,'#263b465c'); glow.addColorStop(1,'#0a111b00'); ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
      for (let i=-5;i<=5;i++) {
        line([project([i*.52,1.65,-2.6]),project([i*.52,1.65,2.6])],'#283b4b80');
        line([project([-2.6,1.65,i*.52]),project([2.6,1.65,i*.52])],'#283b4b80');
      }
      for (let j=0;j<3;j++) {
        const curve: Projected[] = [];
        for(let i=0;i<=100;i++) { const a=i/100*Math.PI*2; const r=1.92+j*.13; const t=(j-1)*.42; curve.push(project([Math.cos(a)*r, Math.sin(a)*r*Math.sin(t), Math.sin(a)*r*Math.cos(t)])); }
        line(curve, j===1?'#74e9d55a':'#8f9cbb35',1);
      }
      const centers = MODULES.map((module,i):Vec => [Math.cos(module.angle+phase*.24)*1.83, Math.sin(module.angle*1.9)*.38, Math.sin(module.angle+phase*.24)*1.83]);
      centers.forEach((center,i)=>line([project([0,0,0]),project(center)],MODULES[i].color+(i===activeRef.current?'ad':'46'),i===activeRef.current?1.8:1));
      cube([0,0,0],.67,'#7af7d7',true);
      cube([0,0,0],.43,'#bdffe9',true);
      centers.map((center,i)=>({center,i,z:project(center).z})).sort((a,b)=>b.z-a.z).forEach(({center,i})=>{
        cube(center,i === activeRef.current ? .27 : .19,MODULES[i].color,i===activeRef.current);
        const p=project(center); ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fillStyle=MODULES[i].color;ctx.fill();
      });
      const p=project([0,0,0]);ctx.fillStyle='#e7fffa';ctx.textAlign='center';ctx.font='600 12px monospace';ctx.fillText('AI CORE',p.x,p.y+4);
      if (!pauseRef.current) schedule(); else last = 0;
    };
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    if (!ro) window.addEventListener('resize', resize);
    const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true;
      if (!visible) stop(); else schedule();
    }) : null;
    io?.observe(canvas);
    const visibility = () => { if (document.hidden) stop(); else schedule(); };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = (e: MediaQueryListEvent) => { if (e.matches) setPaused(true); };
    reduced.addEventListener?.('change', motionChange);
    document.addEventListener('visibilitychange', visibility);
    resize();
    return () => { stop(); redraw.current = () => {}; ro?.disconnect(); io?.disconnect(); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility); reduced.removeEventListener?.('change', motionChange); };
  }, []);
  const reset=()=>{target.current.yaw=-.55;target.current.pitch=-.34;redraw.current();};
  return (
    <div className="engineering-scene">
      <div className="scene-heading"><span>ENGINEERING LAB</span><span className="scene-live"><span/> INTERACTIVE 3D</span></div>
      <div className="scene-viewport">
        <canvas ref={canvasRef} role="img" aria-label="Interactive three-dimensional diagram of agent systems, retrieval and model evaluation"
          tabIndex={ready ? 0 : -1} aria-hidden={!ready}
          onPointerDown={e=>{target.current.dragging=true;target.current.x=e.clientX;target.current.y=e.clientY;e.currentTarget.setPointerCapture(e.pointerId);}}
          onPointerMove={e=>{if(!target.current.dragging)return;target.current.yaw+=(e.clientX-target.current.x)*.012;target.current.pitch=Math.max(-1.2,Math.min(1.2,target.current.pitch+(e.clientY-target.current.y)*.009));target.current.x=e.clientX;target.current.y=e.clientY;redraw.current();}}
          onPointerUp={()=>{target.current.dragging=false;}} onPointerCancel={()=>{target.current.dragging=false;}} onLostPointerCapture={()=>{target.current.dragging=false;}}
          onKeyDown={e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')target.current.yaw-=.2;if(e.key==='ArrowRight')target.current.yaw+=.2;if(e.key==='ArrowUp')target.current.pitch=Math.max(-1.2,target.current.pitch-.15);if(e.key==='ArrowDown')target.current.pitch=Math.min(1.2,target.current.pitch+.15);redraw.current();}}}
        />
        {!ready && <div className="scene-fallback">Agent systems · Retrieval · Model evaluation</div>}
        {ready && <div className="scene-hint">Drag or use arrow keys to rotate</div>}
        {ready && <div className="scene-controls"><button onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?'Play':'Pause'}</button><button onClick={reset}>Reset</button></div>}
      </div>
      <div className="scene-tabs" aria-label="Engineering domains">
        {MODULES.map((m,i)=><button key={m.title} aria-pressed={active===i} onClick={()=>setActive(i)} style={{'--module-color':m.color} as CSSProperties}><span>{m.title}</span><small>{m.subtitle}</small></button>)}
      </div>
      <div className="scene-footer"><div><small>Explore implementation</small><strong>{MODULES[active].label}</strong></div><button onClick={()=>onExplore(MODULES[active].query)} className="scene-link">View project ↗</button></div>
    </div>
  );
}
