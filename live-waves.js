'use strict';
const siteRoot = new URL('.', document.currentScript.src);
(() => {
  const hero = document.querySelector('.hero');
  const backdrop = hero?.querySelector('.hero-wave');
  const canvas = backdrop?.querySelector('.hero-wave-canvas');
  const ctx = canvas?.getContext('2d', {alpha:true});
  if (!ctx || !hero) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Use the original horizontal artwork, but remove only its dark matte. The
  // transparent lockup retains the genuine V mark and lettering as drawn.
  const lockup=backdrop.querySelector('.hero-brand-lockup');
  const artwork=new Image();
  artwork.onload=()=>{
    const lc=lockup?.getContext('2d',{willReadFrequently:true});
    if(!lc)return;
    try {
      lc.clearRect(0,0,680,144);
      lc.drawImage(artwork,496,386,680,144,0,0,680,144);
      const img=lc.getImageData(0,0,680,144),data=img.data;
      for(let y=0;y<144;y++)for(let x=0;x<680;x++){
        const i=(y*680+x)*4;
        // Keep only the original symbol and the wordmark. No remnants of
        // the static wave enter the transparent layer or its light outline.
        const inV=x>=33&&x<=177&&y>=10&&y<=137;
        const inWord=x>=192&&x<=656&&y>=35&&y<=111;
        if(!inV&&!inWord){data[i+3]=0;continue;}
        const peak=Math.max(data[i],data[i+1],data[i+2]);
        let a=Math.max(0,Math.min(1,(peak-58)/92));
        a=a*a*(3-2*a);
        data[i+3]=Math.round(data[i+3]*a);
      }
      lc.putImageData(img,0,0);
      lockup.classList.add('brand-ready');
    } catch { /* The original cropped brand artwork remains as a fallback. */ }
  };
  artwork.src=new URL('assets/brand-wave.png', siteRoot).href;

  let width = 0, height = 0, dpr = 1, frame = 0, last = 0, elapsed = 0;
  const TAU = Math.PI * 2;
  // Three translucent silk ribbons. Every strand is drawn continuously from left to right.
  const ribbons = [
    {phase: .15, freq: 1.18, speed: .82, amp: .171, thickness: .072, y: -.022, strands: 34, opacity: .43, weight: 1},
    {phase: 2.4, freq: 1.43, speed: -.74, amp: .122, thickness: .052, y: .045, strands: 30, opacity: .35, weight: .77},
    {phase: 4.1, freq: .86, speed: .63, amp: .095, thickness: .041, y: -.072, strands: 22, opacity: .27, weight: .64}
  ];
  const enabled = () => !reduce.matches && !document.hidden && !hero.classList.contains('motion-paused') && !hero.classList.contains('hero-outside');
  function makeGradient() {
    const g = ctx.createLinearGradient(0,0,width,0);
    g.addColorStop(0,'rgba(188,83,255,.92)');
    g.addColorStop(.21,'rgba(157,87,255,.74)');
    g.addColorStop(.38,'rgba(104,104,245,.36)');
    g.addColorStop(.5,'rgba(104,148,229,.25)');
    g.addColorStop(.64,'rgba(54,172,221,.44)');
    g.addColorStop(.83,'rgba(50,232,218,.75)');
    g.addColorStop(1,'rgba(80,255,225,.93)');
    return g;
  }
  function draw(t) {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    const mobile=width<=750, cy=height*(mobile?.295:.475);
    const strength=mobile?.70:1;
    const step=Math.max(6,Math.round(width/155));
    ctx.globalCompositeOperation='lighter';
    const gradient=makeGradient();
    for (const r of ribbons) {
      // Pre-compute the center and twist of this ribbon. Phase advances at every x,
      // including its middle, rather than translating a cropped bitmap.
      const points=[];
      for(let x=-step;x<=width+step;x+=step){
        const u=x/width;
        const edge=.38+.62*Math.pow(Math.min(1,Math.abs(2*u-1)),.76);
        const phi=TAU*(u*r.freq)-r.speed*t+r.phase;
        const secondary=TAU*(u*(r.freq*.61+.44))+t*.47+r.phase*.67;
        const center=cy+height*r.y*strength+height*r.amp*strength*edge*(Math.sin(phi)+.29*Math.sin(secondary));
        const twist=height*r.thickness*strength*edge*Math.sin(TAU*(u*1.14)-t*.64+r.phase+.35);
        const spread=height*r.thickness*strength*edge*(.27+.25*Math.cos(phi*.8));
        points.push({x,center,twist,spread,phase:phi});
      }
      function trace(q) {
        ctx.beginPath();
        for (let i=0;i<points.length;i++) {
          const p=points[i];
          const y=p.center+q*p.twist+q*q*p.spread+height*.0065*q*Math.sin(p.phase+q*2.7);
          if(i===0)ctx.moveTo(p.x,y); else ctx.lineTo(p.x,y);
        }
      }
      ctx.strokeStyle=gradient;
      ctx.lineWidth=mobile?8:16; ctx.globalAlpha=r.opacity*.075;
      trace(0);ctx.stroke();
      ctx.lineWidth=mobile?3:6;ctx.globalAlpha=r.opacity*.18;
      trace(0);ctx.stroke();
      for(let j=0;j<r.strands;j++) {
        const q=2*j/(r.strands-1)-1;
        ctx.lineWidth=(mobile?.7:.84)*r.weight;
        ctx.globalAlpha=r.opacity*(.47+.48*Math.pow(1-Math.abs(q),.42));
        trace(q);ctx.stroke();
      }
      // A subtle brighter ridge gives the silk ribbon real dimensionality.
      ctx.lineWidth=mobile?.95:1.28;ctx.globalAlpha=r.opacity*.82;
      trace(.13);ctx.stroke();
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }
  function resize(){
    const rect=backdrop.getBoundingClientRect(); width=rect.width;height=rect.height;
    if(!width||!height)return;
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw(elapsed);
  }
  function animate(now){
    frame=0;if(!enabled()){last=0;return;}
    if(!last||now-last>=30){elapsed+=last?Math.min(now-last,90)/1000:0;last=now;draw(elapsed);}
    frame=requestAnimationFrame(animate);
  }
  function sync(){
    if(reduce.matches){backdrop.classList.remove('wave-live');if(frame)cancelAnimationFrame(frame);frame=0;last=0;return;}
    backdrop.classList.add('wave-live');resize();
    if(enabled()&&!frame){last=0;frame=requestAnimationFrame(animate);}
    else if(!enabled()&&frame){cancelAnimationFrame(frame);frame=0;last=0;}
  }
  new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',sync);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(backdrop);else window.addEventListener('resize',resize);
  sync();
})();
