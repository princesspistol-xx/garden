// ═══════════════════════════════════════════════════════════════════
// GARDENS IN A WARMING WORLD v7
// Ambient sway for all flowers · Hover boosts amplitude
// ═══════════════════════════════════════════════════════════════════

const FLOWER_COLORS = {
  "Rose":{"petal":"#e85d7a","center":"#f9c74f"},
  "Tulip":{"petal":"#e84a5f","center":"#ffd166"},
  "Daisy":{"petal":"#f8f8f0","center":"#ffd166"},
  "Sunflower":{"petal":"#f9c74f","center":"#7b4c1e"},
  "Orchid":{"petal":"#c77dff","center":"#ffd166"},
  "Jasmine":{"petal":"#fffdf0","center":"#f9c74f"},
  "Lavender":{"petal":"#b08fd4","center":"#9b72cf"},
  "Marigold":{"petal":"#f4a261","center":"#e76f51"},
  "Chrysanthemum":{"petal":"#f4d03f","center":"#e67e22"},
  "Daffodil":{"petal":"#ffd166","center":"#f4a261"},
  "Freesia":{"petal":"#f9a8d4","center":"#ffd166"},
  "Iris":{"petal":"#7c6fcd","center":"#ffd166"},
  "Lily":{"petal":"#fff0e0","center":"#f9c74f"},
  "Peony":{"petal":"#f48fb1","center":"#ffd166"},
  "Gardenia":{"petal":"#fffdf0","center":"#ffd166"},
  "Gladiolus":{"petal":"#f06292","center":"#ffd166"},
  "Hyacinth":{"petal":"#9fa8da","center":"#7986cb"},
  "Lilac":{"petal":"#ce93d8","center":"#ba68c8"},
  "Narcissus":{"petal":"#fff9c4","center":"#f4a261"},
  "Poppy":{"petal":"#ef5350","center":"#1a1208"},
  "Snapdragon":{"petal":"#f48fb1","center":"#ffd166"},
  "Violet":{"petal":"#7e57c2","center":"#ffd166"},
  "Zinnia":{"petal":"#ff7043","center":"#ffd166"},
  "Alstroemeria":{"petal":"#f06292","center":"#ffd166"},
  "Anemone":{"petal":"#ef9a9a","center":"#1a1208"},
  "Asters":{"petal":"#b39ddb","center":"#ffd166"},
  "Calendula":{"petal":"#f4a261","center":"#e67e22"},
  "Carnation":{"petal":"#f48fb1","center":"#f06292"},
  "Cosmos":{"petal":"#f48fb1","center":"#ffd166"},
  "Dandelion":{"petal":"#ffd166","center":"#f9a825"},
  "Delphinium":{"petal":"#5c6bc0","center":"#fffdf0"},
  "Foxglove":{"petal":"#ce93d8","center":"#fffdf0"},
  "Heliotrope":{"petal":"#9575cd","center":"#ffd166"},
  "Hollyhock":{"petal":"#f48fb1","center":"#ffd166"},
  "Larkspur":{"petal":"#7986cb","center":"#fffdf0"},
  "Monkshood":{"petal":"#5c6bc0","center":"#ffd166"},
  "Verbena":{"petal":"#ab47bc","center":"#ffd166"},
  "Pansies":{"petal":"#7e57c2","center":"#ffd166"},
  "Forget-me-nots":{"petal":"#64b5f6","center":"#ffd166"},
  "Primroses":{"petal":"#fff176","center":"#ffd166"},
  "Cyclamen":{"petal":"#f06292","center":"#ffd166"},
  "Bluebell":{"petal":"#7986cb","center":"#9fa8da"},
  "Crocus":{"petal":"#b39ddb","center":"#ffd166"},
  "Scilla":{"petal":"#64b5f6","center":"#ffd166"},
  "Honeysuckle":{"petal":"#ffd166","center":"#f4a261"},
  "Ylang-ylang":{"petal":"#fff176","center":"#f9c74f"},
  "Tuberose":{"petal":"#fffdf0","center":"#f9c74f"},
  "Frangipani":{"petal":"#fffdf0","center":"#ffd166"},
  "Cactus":{"petal":"#f48fb1","center":"#ffd166"},
  "Geranium":{"petal":"#ef5350","center":"#ffd166"},
  "default":{"petal":"#f9a8d4","center":"#ffd166"},
};

const GROUND_COLORS = {
  "Temperate":"#6b9e6b","Tropical":"#e07c40",
  "Mixed":"#c4b030","Cold":"#6090b8","Desert":"#c89050",
};

const ZONE_INFO = {
  Cold:      { label:"  Cold",         color:"#6090b8" },
  Temperate: { label:"  Temperate",     color:"#6b9e6b" },
  Mixed:     { label:"  Temp ↔ Trop",   color:"#c4b030" },
  Tropical:  { label:"  Tropical",      color:"#e07c40" },
  Desert:    { label:"  Desert",        color:"#c89050" },
};

const CLIMATE_STRESS = {
  "Cold":{start:0.3,full:0.9},
  "Temperate":{start:0.5,full:1.2},
  "Mixed":{start:0.7,full:1.5},
  "Tropical":{start:0.9,full:1.8},
  "Desert":{start:1.3,full:2.5},
};

const FLOWER_EMOJI = {
  "Rose":"🌹","Tulip":"🌷","Daisy":"🌼","Sunflower":"🌻","Orchid":"🌸",
  "Lavender":"💜","Poppy":"🌺","Violet":"💜","Cactus":"🌵","default":"🌸"
};
function getEmoji(n){ return FLOWER_EMOJI[n]||FLOWER_EMOJI.default; }

function normalizeClimate(c){
  if(!c) return "Temperate";
  const l=c.toLowerCase();
  if(l.includes("cold")) return "Cold";
  if(c==="Desert") return "Desert";
  if(c==="Tropical") return "Tropical";
  if(l.includes("tropical")||l.includes("tropical to temperate")||l.includes("temperate to tropical")) return "Mixed";
  return "Temperate";
}

function getPetalCount(s){
  if(!s||s==="Variable") return 6;
  const p=s.split("-");
  return Math.min(10,Math.max(5,Math.round(p.reduce((a,v)=>a+parseFloat(v),0)/p.length)));
}

function petalPath(r, scale) {
  const w = r * 0.9;
  const h = r * 1.3;
  return `M 0 0 C ${w} ${-h*0.3}, ${w} ${-h*0.9}, 0 ${-h} C ${-w} ${-h*0.9}, ${-w} ${-h*0.3}, 0 0 Z`;
}

function hexToRgb(hex){
  const m=hex.replace('#','').match(/.{2}/g);
  return m?{r:parseInt(m[0],16),g:parseInt(m[1],16),b:parseInt(m[2],16)}:null;
}
function lerpColor(c1,c2,t){
  const a=hexToRgb(c1),b=hexToRgb(c2);
  if(!a||!b) return c1;
  return `rgb(${Math.round(a.r+(b.r-a.r)*t)},${Math.round(a.g+(b.g-a.g)*t)},${Math.round(a.b+(b.b-a.b)*t)})`;
}
function toGray(colorStr,t){
  try{
    const c=d3.color(colorStr); if(!c) return colorStr;
    const g=172;
    return `rgb(${Math.round(c.r+(g-c.r)*t)},${Math.round(c.g+(g-c.g)*t)},${Math.round(c.b+(g-c.b)*t)})`;
  }catch(e){ return colorStr; }
}

// ════════════════════════════════════════════════════════════════
// CUPHEAD FACES  —  mood: 0=happy  0.5=worried  1=sad
// ════════════════════════════════════════════════════════════════
function drawFace(faceG, fr, mood=0){
  faceG.selectAll("*").remove();
  const happy   = mood < 0.35;
  const worried = mood >= 0.35 && mood < 0.7;

  if(happy){
    [-fr*0.36, fr*0.36].forEach((ex,i)=>{
      faceG.append("ellipse").attr("cx",ex).attr("cy",-fr*0.18)
        .attr("rx",fr*0.28).attr("ry",fr*0.32)
        .attr("fill","white").attr("stroke","#1a1208").attr("stroke-width",fr*0.08);
      faceG.append("circle").attr("cx",ex+(i===0?fr*0.06:-fr*0.06)).attr("cy",-fr*0.16)
        .attr("r",fr*0.16).attr("fill","#1a1208");
      faceG.append("circle").attr("cx",ex+(i===0?fr*0.14:-fr*0.02)).attr("cy",-fr*0.24)
        .attr("r",fr*0.07).attr("fill","white");
    });
  } else if(worried){
    [-fr*0.36, fr*0.36].forEach((ex,i)=>{
      faceG.append("ellipse").attr("cx",ex).attr("cy",-fr*0.18)
        .attr("rx",fr*0.26).attr("ry",fr*0.3)
        .attr("fill","white").attr("stroke","#1a1208").attr("stroke-width",fr*0.08);
      faceG.append("circle").attr("cx",ex).attr("cy",-fr*0.18)
        .attr("r",fr*0.14).attr("fill","#1a1208");
      faceG.append("circle").attr("cx",ex+fr*0.07).attr("cy",-fr*0.23)
        .attr("r",fr*0.055).attr("fill","white");
      const bDir=i===0?1:-1;
      faceG.append("line")
        .attr("x1",ex-fr*0.22).attr("y1",-fr*0.54+bDir*fr*0.08)
        .attr("x2",ex+fr*0.22).attr("y2",-fr*0.54-bDir*fr*0.08)
        .attr("stroke","#1a1208").attr("stroke-width",fr*0.1).attr("stroke-linecap","round");
    });
  } else {
    [-fr*0.36, fr*0.36].forEach((ex,i)=>{
      faceG.append("ellipse").attr("cx",ex).attr("cy",-fr*0.16)
        .attr("rx",fr*0.26).attr("ry",fr*0.18)
        .attr("fill","white").attr("stroke","#1a1208").attr("stroke-width",fr*0.08);
      faceG.append("ellipse").attr("cx",ex).attr("cy",-fr*0.22)
        .attr("rx",fr*0.24).attr("ry",fr*0.10).attr("fill","#1a1208");
      const bDir=i===0?1:-1;
      faceG.append("line")
        .attr("x1",ex-fr*0.24).attr("y1",-fr*0.46+bDir*fr*0.14)
        .attr("x2",ex+fr*0.24).attr("y2",-fr*0.46-bDir*fr*0.14)
        .attr("stroke","#1a1208").attr("stroke-width",fr*0.13).attr("stroke-linecap","round");
    });
    [-fr*0.32,fr*0.32].forEach(ex=>{
      faceG.append("ellipse").attr("cx",ex).attr("cy",fr*0.08)
        .attr("rx",fr*0.07).attr("ry",fr*0.14)
        .attr("fill","#74b9ff").attr("opacity",0.8);
    });
  }

  faceG.append("circle").attr("cx",0).attr("cy",fr*0.05)
    .attr("r",fr*0.08).attr("fill","#1a1208");

  if(happy){
    faceG.append("path")
      .attr("d",`M ${-fr*0.38} ${fr*0.22} Q 0 ${fr*0.55} ${fr*0.38} ${fr*0.22}`)
      .attr("fill","none").attr("stroke","#1a1208")
      .attr("stroke-width",fr*0.1).attr("stroke-linecap","round");
    [-fr*0.44,fr*0.44].forEach(cx=>{
      faceG.append("ellipse").attr("cx",cx).attr("cy",fr*0.16)
        .attr("rx",fr*0.18).attr("ry",fr*0.10)
        .attr("fill","#f48fb1").attr("opacity",0.55);
    });
  } else if(worried){
    faceG.append("path")
      .attr("d",`M ${-fr*0.3} ${fr*0.3} Q ${-fr*0.1} ${fr*0.2} 0 ${fr*0.28} Q ${fr*0.1} ${fr*0.36} ${fr*0.3} ${fr*0.26}`)
      .attr("fill","none").attr("stroke","#1a1208")
      .attr("stroke-width",fr*0.09).attr("stroke-linecap","round");
  } else {
    faceG.append("path")
      .attr("d",`M ${-fr*0.34} ${fr*0.42} Q 0 ${fr*0.18} ${fr*0.34} ${fr*0.42}`)
      .attr("fill","none").attr("stroke","#1a1208")
      .attr("stroke-width",fr*0.11).attr("stroke-linecap","round");
  }
}

// ════════════════════════════════════════════════════════════════
// SWAY — RAF loop
// Each flower gets its own freq, amplitude, phase offset
// Hover temporarily boosts amplitude; mouseleave settles back
// ════════════════════════════════════════════════════════════════
const swayState = new Map();
let rafId = null;

function startSway(node, cx, stemBaseY){
  // On hover: boost existing state or create new
  const existing = swayState.get(node);
  swayState.set(node, {
    active:      true,
    hovered:     true,
    startTime:   existing ? existing.startTime : Date.now(),
    freq:        existing ? existing.freq  : 1.8,
    amp:         10,        // big sway on hover
    scale:       existing ? existing.scale : 1,
    targetScale: 1.15,
    cx, stemBaseY,
  });
  if(!rafId) rafLoop();
}

function stopSway(node){
  const s = swayState.get(node);
  if(!s) return;
  // Return to gentle ambient sway rather than stopping
  s.hovered     = false;
  s.amp         = s.ambientAmp || 3;
  s.targetScale = 1;
}

function initAmbientSway(){
  document.querySelectorAll("#garden-svg .flower-group").forEach((node, i)=>{
    // Each flower gets a unique phase, frequency and amplitude
    const phase = i * 0.41;              // spread phases across flowers
    const freq  = 1.3 + (i % 7) * 0.14; // slightly different speeds
    const amp   = 2.5 + (i % 4) * 0.8;  // slightly different amplitudes

    swayState.set(node, {
      active:      true,
      hovered:     false,
      startTime:   Date.now() - phase * 1000,  // offset start = phase shift
      freq,
      amp,
      ambientAmp:  amp,   // remember original ambient amp
      scale:       1,
      targetScale: 1,
      cx:          node.__cx || 0,
      stemBaseY:   node.__stemBaseY || 0,
    });
  });
  if(!rafId) rafLoop();
}

function rafLoop(){
  let anyActive = false;
  const now = Date.now();

  swayState.forEach((s, node)=>{
    if(!node.isConnected){ swayState.delete(node); return; }

    const elapsed = (now - s.startTime) / 1000;
    const freq = s.freq || 1.8;
    const amp  = s.amp  || 4;

    s.angle = Math.sin(elapsed * freq) * amp;
    s.scale += (s.targetScale - s.scale) * 0.12;
    anyActive = true;

    d3.select(node).attr("transform", `rotate(${s.angle},${s.cx},${s.stemBaseY})`);
  });

  rafId = anyActive ? requestAnimationFrame(rafLoop) : null;
}

// ════════════════════════════════════════════════════════════════
// DRAW FLOWER
// ════════════════════════════════════════════════════════════════
function drawFlower(parent, flower, cx, stemBaseY, scale=1, delayMs=0){
  const colors=FLOWER_COLORS[flower.name]||FLOWER_COLORS.default;
  const petalCount=getPetalCount(flower.petals);
  const stemH=(42+Math.random()*24)*scale;
  const r=(18+Math.random()*7)*scale;
  const stemTipY=stemBaseY-stemH;
  const FR=r*0.72;

  const g=parent.append("g").attr("class","flower-group").attr("data-name",flower.name);

  // Store cx and stemBaseY on the DOM node for initAmbientSway
  g.node().__cx = cx;
  g.node().__stemBaseY = stemBaseY;

  const stemEl=g.append("line").attr("class","flower-stem")
    .attr("x1",cx).attr("y1",stemBaseY).attr("x2",cx).attr("y2",stemTipY)
    .attr("stroke","#5a8c50").attr("stroke-width",2.5*scale)
    .attr("stroke-linecap","round").attr("opacity",0);
  stemEl.transition().delay(delayMs).duration(500).attr("opacity",1);

  const leafY=stemBaseY-stemH*0.5;
  const lSide=Math.random()>0.5?1:-1;
  const leafEl=g.append("ellipse")
    .attr("cx",cx+lSide*8*scale).attr("cy",leafY)
    .attr("rx",8*scale).attr("ry",4.5*scale)
    .attr("fill","#5a8c50").attr("stroke","#1a1208").attr("stroke-width",1.5)
    .attr("transform",`rotate(${lSide*38},${cx+lSide*8*scale},${leafY})`)
    .attr("opacity",0);
  leafEl.transition().delay(delayMs+100).duration(450).attr("opacity",1);

  const pg=g.append("g").attr("class","petal-layer")
    .attr("transform",`translate(${cx},${stemTipY})`);

  const petalEls=[];
  for(let i=0;i<petalCount;i++){
    const angle=(360/petalCount)*i+(Math.random()*6-3);
    const pr=r*0.9;
    const p=pg.append("path").attr("class","flower-petal")
      .attr("d",petalPath(r,scale)).attr("fill",colors.petal)
      .attr("stroke","#1a1208").attr("stroke-width",1.8)
      .attr("transform",`rotate(${angle}) translate(0,${-pr})`).attr("opacity",0);
    p.transition().delay(delayMs+200+i*30).duration(450)
      .attr("opacity",1)
      .attrTween("transform",()=>d3.interpolateString(
        `rotate(${angle}) translate(0,${-pr*0.1}) scale(0.05)`,
        `rotate(${angle}) translate(0,${-pr})`
      ));
    petalEls.push({el:p,angle,pr});
  }

  const centerEl=pg.append("circle").attr("class","flower-center")
    .attr("r",FR).attr("fill",colors.center)
    .attr("stroke","#1a1208").attr("stroke-width",2).attr("opacity",0);
  centerEl.transition().delay(delayMs+400).duration(350).attr("opacity",1);

  const faceG=pg.append("g").attr("class","flower-face");
  setTimeout(()=>drawFace(faceG,FR,0),delayMs+450);

  g.on("mouseenter",function(event){
      d3.select(this).raise();
      startSway(this,cx,stemBaseY);
      showTooltip(flower,event);
    })
    .on("mousemove",positionTooltip)
    .on("mouseleave",function(){
      stopSway(this);
      hideTooltip();
    })
    .on("click",function(event){
      event.stopPropagation();
      showTooltip(flower,event);
    });

  function updateWilt(wilt){
    petalEls.forEach(({el,angle,pr})=>{
      const norm=((angle%360)+360)%360;
      const isBottom=norm>90&&norm<270;
      const droopExtra=wilt*(isBottom?35:18);
      const newAngle=angle+droopExtra;
      const droopY=isBottom?pr+wilt*r*0.4:pr+wilt*r*0.15;
      el.transition().duration(300)
        .attr("transform",`rotate(${newAngle}) translate(0,${-droopY+wilt*r*0.3*(isBottom?1:0.3)})`)
        .attr("fill",toGray(colors.petal,wilt*0.65))
        .attr("opacity",1-wilt*0.5);
    });
    const droopX=cx+wilt*15*scale;
    const droopY2=stemTipY+wilt*8*scale;
    stemEl.transition().duration(300)
      .attr("x2",droopX).attr("y2",droopY2)
      .attr("stroke",wilt>0.4?"#8a7a50":"#5a8c50");
    pg.transition().duration(300).attr("transform",`translate(${droopX},${droopY2})`);
    centerEl.attr("fill",toGray(colors.center,wilt*0.55));
    drawFace(faceG,FR,wilt);
    leafEl.transition().duration(300)
      .attr("fill",wilt>0.3?lerpColor("#5a8c50","#c4a050",wilt):"#5a8c50")
      .attr("opacity",1-wilt*0.4);
  }

  return {g:g.node(),updateWilt,cx,stemBaseY};
}

// ════════════════════════════════════════════════════════════════
// TOOLTIP
// ════════════════════════════════════════════════════════════════
const tooltip=document.getElementById("flower-tooltip");

function showTooltip(flower,event){
  const climate=normalizeClimate(flower.climate);
  const gc=GROUND_COLORS[climate]||"#6b9e6b";
  tooltip.querySelector(".tooltip-flower-icon").textContent=getEmoji(flower.name);
  tooltip.querySelector(".tooltip-name").textContent=flower.name;
  const badge=tooltip.querySelector(".tooltip-climate-badge");
  badge.textContent=climate==="Mixed"?"Temp ↔ Tropical":climate;
  badge.style.color=gc; badge.style.borderColor=gc;
  tooltip.querySelector(".fact-height").textContent=flower.height+" cm";
  tooltip.querySelector(".fact-longevity").textContent=flower.longevity+" yrs";
  tooltip.querySelector(".fact-origin").textContent=flower.origin;
  tooltip.querySelector(".fact-petals").textContent=flower.petals;
  tooltip.querySelector(".fact-color").textContent=flower.color;
  const u=tooltip.querySelector(".tooltip-uses");
  u.innerHTML="";
  if(flower.perfumes) u.innerHTML+=`<span class="use-tag">🌿 Perfume</span>`;
  if(flower.medicine) u.innerHTML+=`<span class="use-tag">💊 Medicine</span>`;
  u.innerHTML+=`<span class="use-tag">✂️ Cut flower</span>`;
  positionTooltip(event);
  tooltip.classList.add("visible");
}
function positionTooltip(event){
  const pad=16,tw=270,th=295;
  let x=event.clientX+pad,y=event.clientY-th/2;
  if(x+tw>window.innerWidth) x=event.clientX-tw-pad;
  if(y<pad) y=pad;
  if(y+th>window.innerHeight) y=window.innerHeight-th-pad;
  tooltip.style.left=x+"px"; tooltip.style.top=y+"px";
}
function hideTooltip(){ tooltip.classList.remove("visible"); }
tooltip.querySelector(".tooltip-close").addEventListener("click",hideTooltip);
document.addEventListener("click",e=>{ if(!tooltip.contains(e.target)) hideTooltip(); });

// ════════════════════════════════════════════════════════════════
// DRAW ZONE PANEL
// ════════════════════════════════════════════════════════════════
function drawZonePanel(svg, zoneKey, flowers, x, y, panelW, panelH, delayOffset, isSlider=false, multiRow=false){
  const info=ZONE_INFO[zoneKey];
  const SOIL_H=isSlider?16:20;
  const rgb=hexToRgb(info.color);
  const results=[];

  const g=svg.append("g").attr("class","zone-band");

  g.append("rect")
    .attr("x",x+2).attr("y",y+2)
    .attr("width",panelW-4).attr("height",panelH-4)
    .attr("rx",14)
    .attr("fill",rgb?`rgba(${rgb.r},${rgb.g},${rgb.b},0.09)`:"transparent")
    .attr("stroke",info.color).attr("stroke-width",2.5);

  const labelW=140,labelH=24;
  g.append("rect")
    .attr("x",x+14).attr("y",y+10)
    .attr("width",labelW).attr("height",labelH)
    .attr("rx",12).attr("fill",info.color)
    .attr("stroke","#1a1208").attr("stroke-width",1.5);
  g.append("text")
    .attr("x",x+14+labelW/2).attr("y",y+10+labelH/2+5)
    .attr("text-anchor","middle")
    .attr("font-family","'Fredoka One',cursive")
    .attr("font-size","12px").attr("fill","#fffdf8")
    .text(info.label);
  g.append("text")
    .attr("x",x+14+labelW+10).attr("y",y+10+labelH/2+5)
    .attr("font-family","'Nunito',sans-serif")
    .attr("font-size","10px").attr("fill","rgba(92,61,30,0.45)")
    .text(`${flowers.length} species`);

  const soilY=y+panelH-SOIL_H-4;
  g.append("rect")
    .attr("x",x+4).attr("y",soilY)
    .attr("width",panelW-8).attr("height",SOIL_H)
    .attr("rx",6).attr("fill",info.color).attr("opacity",0.38);
  for(let dx=x+10;dx<x+panelW-8;dx+=8){
    g.append("circle").attr("cx",dx).attr("cy",soilY+SOIL_H/2)
      .attr("r",0.9).attr("fill","rgba(26,18,8,0.28)");
  }

  const baseScale=isSlider?0.58:0.72;
  const scaleVar =isSlider?0.24:0.30;

  if(multiRow){
    const getMaxH=f=>parseInt((f.height||"50").split("-")[1]||(f.height||"50"))||50;
    const sorted=[...flowers].sort((a,b)=>getMaxH(b)-getMaxH(a));
    const NUM_ROWS=3;
    const rowSize=Math.ceil(sorted.length/NUM_ROWS);
    const rows=[
      sorted.slice(0,rowSize),
      sorted.slice(rowSize,rowSize*2),
      sorted.slice(rowSize*2),
    ];
    const usableH=panelH-SOIL_H-50;
    const rowYPositions=[
      soilY - usableH*0.80,
      soilY - usableH*0.44,
      soilY - usableH*0.08,
    ];
    const rowScales=[0.82,0.73,0.62];

    rows.forEach((rowFlowers,ri)=>{
      if(!rowFlowers.length) return;
      const stemBaseY=rowYPositions[ri];
      const usableW=panelW-28;
      const spacing=usableW/(rowFlowers.length+1);
      const xOffset=ri%2===0?0:spacing*0.48;
      rowFlowers.forEach((flower,i)=>{
        const cx=x+14+xOffset+spacing*(i+1)+(Math.random()-0.5)*spacing*0.28;
        const sc=rowScales[ri]+Math.random()*scaleVar;
        const d=delayOffset+(ri*rowSize+i)*45;
        const result=drawFlower(g,flower,cx,stemBaseY,sc,d);
        results.push({updateWilt:result.updateWilt,climate:zoneKey});
      });
    });
  } else {
    const stemBaseY=soilY+3;
    const usableW=panelW-28;
    const spacing=usableW/(flowers.length+1);
    flowers.forEach((flower,i)=>{
      const cx=x+14+spacing*(i+1)+(Math.random()-0.5)*spacing*0.22;
      const sc=baseScale+Math.random()*scaleVar;
      const result=drawFlower(g,flower,cx,stemBaseY,sc,delayOffset+i*55);
      results.push({updateWilt:result.updateWilt,climate:zoneKey});
    });
  }

  return results;
}

// ════════════════════════════════════════════════════════════════
// BUILD GARDEN
// ════════════════════════════════════════════════════════════════
function buildGarden(){
  const byClimate={Cold:[],Temperate:[],Mixed:[],Tropical:[],Desert:[]};
  FLOWERS_DATA.forEach(f=>{
    const nc=normalizeClimate(f.climate);
    (byClimate[nc]||byClimate.Temperate).push(f);
  });

  const container=document.getElementById("garden-svg-container");
  const W=container.clientWidth||1100;
  const ROW_H=185, TEMP_H=400, GAP=16, halfW=W/2;
  const row1Y=0, row2Y=ROW_H+GAP, row3Y=row2Y+TEMP_H+GAP;
  const totalH=row3Y+ROW_H+10;

  const svg=d3.select("#garden-svg")
    .attr("viewBox",`0 0 ${W} ${totalH}`)
    .attr("preserveAspectRatio","xMidYMid meet");

  let delay=0;
  drawZonePanel(svg,"Cold",      byClimate.Cold,      0,     row1Y, halfW, ROW_H,  delay);
  delay+=byClimate.Cold.length*55+100;
  drawZonePanel(svg,"Desert",    byClimate.Desert,    halfW, row1Y, halfW, ROW_H,  delay);
  delay+=byClimate.Desert.length*55+150;
  drawZonePanel(svg,"Temperate", byClimate.Temperate, 0,     row2Y, W,     TEMP_H, delay, false, true);
  delay+=byClimate.Temperate.length*45+200;
  drawZonePanel(svg,"Mixed",     byClimate.Mixed,     0,     row3Y, halfW, ROW_H,  delay);
  delay+=byClimate.Mixed.length*55+100;
  drawZonePanel(svg,"Tropical",  byClimate.Tropical,  halfW, row3Y, halfW, ROW_H,  delay);

  // Start ambient sway after all flowers have bloomed in
  const maxDelay = delay + byClimate.Tropical.length*55 + 800;
  setTimeout(initAmbientSway, maxDelay);
}

// ════════════════════════════════════════════════════════════════
// TEMPERATURE CHART
// ════════════════════════════════════════════════════════════════
function buildTempChart(){
  const container=document.getElementById("temp-chart-container");
  const W=container.clientWidth||780;
  const H=340,margin={top:30,right:30,bottom:50,left:55};
  const innerW=W-margin.left-margin.right,innerH=H-margin.top-margin.bottom;
  const svg=d3.select("#temp-chart-svg").attr("viewBox",`0 0 ${W} ${H}`).attr("preserveAspectRatio","xMidYMid meet");
  const g=svg.append("g").attr("transform",`translate(${margin.left},${margin.top})`);
  const xScale=d3.scaleLinear().domain([1880,2025]).range([0,innerW]);
  const yScale=d3.scaleLinear().domain([-0.6,1.4]).range([innerH,0]);
  g.append("line").attr("class","zero-line").attr("x1",0).attr("x2",innerW).attr("y1",yScale(0)).attr("y2",yScale(0));
  const areaCool=d3.area().x(d=>xScale(d.year)).y0(yScale(0)).y1(d=>d.anomaly<0?yScale(d.anomaly):yScale(0)).curve(d3.curveCatmullRom);
  const areaWarm=d3.area().x(d=>xScale(d.year)).y0(yScale(0)).y1(d=>d.anomaly>0?yScale(d.anomaly):yScale(0)).curve(d3.curveCatmullRom);
  g.append("path").datum(CLIMATE_DATA).attr("class","area-fill").attr("fill","#6090b8").attr("d",areaCool);
  g.append("path").datum(CLIMATE_DATA).attr("class","area-fill").attr("fill","#a84040").attr("d",areaWarm);
  const line=d3.line().x(d=>xScale(d.year)).y(d=>yScale(d.anomaly)).curve(d3.curveCatmullRom);
  const path=g.append("path").datum(CLIMATE_DATA).attr("class","chart-line").attr("stroke","#5c3d1e").attr("stroke-width",2).attr("d",line);
  const tl=path.node().getTotalLength();
  path.attr("stroke-dasharray",tl).attr("stroke-dashoffset",tl);
  new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting) path.transition().duration(2800).ease(d3.easeLinear).attr("stroke-dashoffset",0);
  },{threshold:0.3}).observe(document.getElementById("section-chart"));
  g.append("g").attr("class","axis").attr("transform",`translate(0,${innerH})`).call(d3.axisBottom(xScale).tickValues([1880,1900,1920,1940,1960,1980,2000,2025]).tickFormat(d3.format("d")).tickSize(-innerH)).selectAll(".tick line").attr("stroke","rgba(92,61,30,0.05)");
  g.append("g").attr("class","axis").call(d3.axisLeft(yScale).tickValues([-0.5,-0.25,0,0.25,0.5,0.75,1.0,1.25]).tickFormat(d=>d>0?`+${d}°C`:`${d}°C`).tickSize(-innerW)).selectAll(".tick line").attr("stroke","rgba(92,61,30,0.05)");
  g.append("text").attr("class","chart-annotation").attr("x",innerW/2).attr("y",innerH+42).attr("text-anchor","middle").text("Year");
  g.append("text").attr("class","chart-annotation").attr("transform","rotate(-90)").attr("x",-innerH/2).attr("y",-44).attr("text-anchor","middle").text("Temperature Anomaly (°C)");
  g.append("line").attr("x1",0).attr("x2",innerW).attr("y1",yScale(1.5)).attr("y2",yScale(1.5)).attr("stroke","#c4922a").attr("stroke-width",1).attr("stroke-dasharray","5 3").attr("opacity",0.7);
  g.append("text").attr("class","chart-annotation").attr("x",innerW-4).attr("y",yScale(1.5)-5).attr("text-anchor","end").attr("fill","#c4922a").text("Paris 1.5°C target");
  const peak=CLIMATE_DATA.find(d=>d.year===2023);
  if(peak) g.append("text").attr("class","chart-annotation").attr("x",xScale(2010)).attr("y",yScale(peak.anomaly)-12).attr("text-anchor","middle").attr("fill","#a84040").text("2023: +1.17°C");
}

// ════════════════════════════════════════════════════════════════
// SLIDER GARDEN
// ════════════════════════════════════════════════════════════════
let sliderFlowers=[];

function buildSliderGarden(){
  const byClimate={Cold:[],Temperate:[],Mixed:[],Tropical:[],Desert:[]};
  FLOWERS_DATA.forEach(f=>{
    const nc=normalizeClimate(f.climate);
    (byClimate[nc]||byClimate.Temperate).push(f);
  });

  const container=document.getElementById("slider-svg-container");
  const W=container.clientWidth||1100;
  const ROW_H=145, TEMP_H=320, GAP=12, halfW=W/2;
  const row1Y=0, row2Y=ROW_H+GAP, row3Y=row2Y+TEMP_H+GAP;
  const totalH=row3Y+ROW_H+10;

  const svg=d3.select("#slider-svg")
    .attr("viewBox",`0 0 ${W} ${totalH}`)
    .attr("preserveAspectRatio","xMidYMid meet");

  const addZone=(key,x,y,w,h,multi=false)=>{
    const res=drawZonePanel(svg,key,byClimate[key],x,y,w,h,0,true,multi);
    sliderFlowers.push(...res);
  };

  addZone("Cold",      0,     row1Y, halfW, ROW_H);
  addZone("Desert",    halfW, row1Y, halfW, ROW_H);
  addZone("Temperate", 0,     row2Y, W,     TEMP_H, true);
  addZone("Mixed",     0,     row3Y, halfW, ROW_H);
  addZone("Tropical",  halfW, row3Y, halfW, ROW_H);
}

function updateSliderGarden(anomaly){
  sliderFlowers.forEach(({updateWilt,climate})=>{
    const stress=CLIMATE_STRESS[climate]||CLIMATE_STRESS.Temperate;
    let wilt=0;
    if(anomaly>=stress.start)
      wilt=Math.min(1,(anomaly-stress.start)/(stress.full-stress.start));
    updateWilt(wilt);
  });
  updateStressBars(anomaly);
}

function updateStressBars(anomaly){
  [{key:"Cold"},{key:"Temperate"},{key:"Mixed",barKey:"Temperate to tropical"},{key:"Tropical"},{key:"Desert"}]
  .forEach(({key,barKey})=>{
    const stress=CLIMATE_STRESS[key];
    let pct=0;
    if(anomaly>=stress.start)
      pct=Math.min(100,Math.round((anomaly-stress.start)/(stress.full-stress.start)*100));
    const bk=barKey||key;
    const fill=document.querySelector(`.stress-bar-fill[data-climate="${bk}"]`);
    if(fill){fill.style.width=pct+"%";fill.style.background=pct>60?"#a84040":pct>30?"#c4922a":GROUND_COLORS[key]||"#6b9e6b";}
    const pctEl=document.querySelector(`.stress-pct[data-climate="${bk}"]`);
    if(pctEl) pctEl.textContent=pct+"%";
  });
}

function initSlider(){
  const slider=document.getElementById("year-slider");
  const yearDisplay=document.getElementById("year-display-number");
  const anomalyDisplay=document.getElementById("year-anomaly-display");
  function getAnomaly(yr){
    const rec=CLIMATE_DATA.find(d=>d.year===yr);
    if(rec) return rec.anomaly;
    if(yr>2025) return 1.19+(yr-2025)*0.022;
    return CLIMATE_DATA[0].anomaly;
  }
  function update(yr){
    const a=getAnomaly(yr);
    yearDisplay.textContent=yr>2025?yr+" ★":yr;
    anomalyDisplay.textContent=(a>=0?"+":"")+a.toFixed(2)+"°C anomaly";
    anomalyDisplay.className="year-anomaly "+(a>0.5?"hot":a<0?"cool":"");
    updateSliderGarden(a);
  }
  slider.addEventListener("input",function(){ update(+this.value); });
  update(1900);
}

function initConsequences(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach((e,i)=>{ if(e.isIntersecting) setTimeout(()=>e.target.classList.add("visible"),i*110); });
  },{threshold:0.15});
  document.querySelectorAll(".consequence-card").forEach(c=>obs.observe(c));
}

function initScrollFadeIn(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("is-visible"); });
  },{threshold:0.08});
  document.querySelectorAll(".fade-in-section").forEach(el=>obs.observe(el));
}

document.addEventListener("DOMContentLoaded",()=>{
  buildGarden();
  buildTempChart();
  buildSliderGarden();
  initSlider();
  initConsequences();
  initScrollFadeIn();
});
