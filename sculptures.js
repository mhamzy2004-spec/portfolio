// Small, self-contained 3D renderer for the portrait. No external assets.
(() => {
  const {sin,cos,PI} = Math;
  const TAU = PI*2;
  const art = document.querySelector('.art');
  const control = document.querySelector('#spin');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let running = !reduced.matches, visible = true, frame, last = 0, time = 0;
  let mouse = 0, angle = 0;

  function mesh(gem) {
    const rows = gem ? 3 : 64, cols = gem ? 8 : 20;
    const vertices = [], faces = [];
    for (let i=0;i<=rows;i++) {
      const u = TAU*i/rows;
      for (let j=0;j<cols;j++) {
        const v = TAU*j/cols;
        if (gem) {
          const r = [0,.64,.93,0][i];
          const a = v + i*.27;
          vertices.push([r*cos(a),[-.57,-.57,-.18,.98][i],r*sin(a)]);
        } else {
          const r = .64 + .257*cos(v);
          vertices.push([r*cos(u),r*sin(u),.257*sin(v)+.16*sin(3*u)]);
        }
        if (!i) continue;
        const k = (i-1)*cols+j, n = (i-1)*cols+(j+1)%cols;
        if (gem) faces.push([k,n,k+cols],[n,n+cols,k+cols]);
        else faces.push([k,n,n+cols,k+cols]);
      }
    }
    const canvas = document.createElement('canvas');
    canvas.className = 'model ' + (gem ? 'gem' : 'loop');
    canvas.setAttribute('aria-hidden','true');
    canvas.width = canvas.height = gem ? 300 : 410;
    art.append(canvas);
    const ctx = canvas.getContext('2d');
    const half = canvas.width/2;
    ctx.lineJoin = 'round';
    return () => {
      const a = (gem ? -.36 : .84) + .15*sin(time*.68) + angle*.25;
      const b = (gem ? time*.48 : time*.25) + angle;
      const c = gem ? .48 : -.68;
      const points = vertices.map(([x,y,z]) => {
        const q = x*cos(b) - (gem ? z : y)*sin(b);
        const w = x*sin(b) + (gem ? z : y)*cos(b);
        const Y = gem ? y : w, Z = gem ? w : z;
        const h = Y*cos(a)-Z*sin(a);
        return [q*cos(c)-h*sin(c),q*sin(c)+h*cos(c),Y*sin(a)+Z*cos(a)];
      });
      const ordered = [];
      for (const face of faces) {
        const p = face.slice().reverse().map(i=>points[i]);
        const [A,B,C] = p;
        const [x,y,z] = B.map((v,i)=>v-A[i]);
        const [u,v,w] = C.map((v,i)=>v-A[i]);
        let nx=y*w-z*v, ny=z*u-x*w, nz=x*v-y*u;
        const len = Math.hypot(nx,ny,nz);
        if (len < .00001 || nz<0) continue;
        nx/=len; ny/=len; nz/=len;
        const light = Math.max(0,-.4*nx-.72*ny+.56*nz);
        const gloss = Math.pow(Math.max(0,1-Math.abs(ny+.48*nx+.41)),9);
        const rim = Math.pow(1-nz,3);
        const l = Math.min(98,(gem?21:22)+light*(gem?58:34)+gloss*42+rim*38);
        ordered.push({p,depth:p.reduce((s,t)=>s+t[2],0)/p.length,
          color:'hsl('+(gem?211:223+nx*12)+' '+(gem?46:91)+'% '+l+'%)'});
      }
      ctx.clearRect(0,0,canvas.width,canvas.height);
      const dy = 6*sin(time*1.2+(gem?PI:0));
      for (const {p,color} of ordered.sort((a,b)=>a.depth-b.depth)) {
        ctx.beginPath();
        for (const [x,y] of p) ctx.lineTo(half+x*half*.94,half+y*half*.94+dy);
        ctx.closePath();
        ctx.strokeStyle = ctx.fillStyle = color;
        ctx.lineWidth = 1.2;
        ctx.fill();
        ctx.stroke();
      }
    };
  }

  const draw = [mesh(false), mesh(true)];
  function paint(now) {
    if (now-last >= 40 || !last) {
      time += Math.min(60,now-last)/1000;
      last = now;
      angle += (mouse-angle)*.12;
      draw.forEach(render=>render());
    }
    frame = requestAnimationFrame(paint);
  }
  function sync() {
    cancelAnimationFrame(frame);
    control.textContent = running ? 'Ⅱ' : '▶';
    control.setAttribute('aria-label',running?'Pause 3D models':'Play 3D models');
    if (running && visible && !document.hidden) frame = requestAnimationFrame(paint);
  }
  art.addEventListener('pointermove',e=>{
    const rect = art.getBoundingClientRect();
    mouse = (e.clientX-rect.left)/rect.width-.5;
  });
  art.addEventListener('pointerleave',()=>mouse=0);
  control.onclick=()=>{running=!running;sync()};
  reduced.addEventListener('change',()=>{running=!reduced.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  draw.forEach(render=>render());
  sync();
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
  }).observe(art);
})();
