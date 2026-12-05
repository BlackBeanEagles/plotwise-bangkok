import ClipperLib from 'clipper-lib';

// All clipping is performed in a local metre plane at millimetre precision.
const S = 1000;
const C = ClipperLib.Clipper;
export const RULESET = {zone:'ย.4 / Yor.4', far:3, osr:0.10, residentialOpen:0.30, officeOpen:0.10, maxHeight:22.5};
export const SOURCES = [
  {id:'plan',title:'Bangkok Comprehensive Plan 2013 · Clause 11 (ย.4)',url:'https://webportal.bangkok.go.th/public/user_files_editor/75/basic_info/Laws/03_Yota/MinReg_Pungmueng_2556.pdf',detail:'FAR 3; OSR 10% of total floor area; at least half the required open area permeable. Residential and office use thresholds depend on legal road width.'},
  {id:'bma',title:'Bangkok Building Control Ordinance 2001 · Clauses 49–55',url:'https://webportal.bangkok.go.th/upload/user/00000075/about_us/O6/Tedsakij/Legis_BKK_Building_2544.pdf',detail:'Road height plane, road setbacks, residential/nonresidential open space, front open space and boundary clearance. Thai official text is controlling.'},
  {id:'mr55',title:'Ministerial Regulation No.55 · Clauses 41, 44, 50',url:'https://www.iibh.org/kijun/pdf/Thai_02_MRs.pdf',detail:'National building controls; English translation used as a cross-check. Windows and balconies require boundary clearance.'},
  {id:'amendment',title:'2026 amendment · Bangkok plan',url:'https://download.asa.or.th/03media/04law/cpa/bb69-bma.pdf',detail:'March 2026 amendment reviewed; factory and government healthcare changes do not replace the ย.4 rules implemented here.'},
  {id:'map',title:'BMA Lat Phrao zoning map · ย.4-21',url:'https://cityplangis.bangkok.go.th/cpdPortal/wp-content/uploads/2019/08/1038.pdf',detail:'Verify the parcel against this official district map. Demo boundaries are illustrative; the app does not infer legal zoning from the basemap.'}
];
export const signedArea = p => p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2;
export function projection(coords){
  const origin=coords.reduce((s,p)=>[s[0]+p[0]/coords.length,s[1]+p[1]/coords.length],[0,0]);
  const mx=111320*Math.cos(origin[1]*Math.PI/180),my=111132;
  return {origin,toLocal:p=>[(p[0]-origin[0])*mx,(p[1]-origin[1])*my],toGeo:p=>[origin[0]+p[0]/mx,origin[1]+p[1]/my]};
}
const path = p=>p.map(v=>({X:Math.round(v[0]*S),Y:Math.round(v[1]*S)}));
const pts = p=>p.map(v=>[v.X/S,v.Y/S]);
function normalize(p){const q=path(p);if(!C.Orientation(q))q.reverse();return q}
export function polygonArea(paths){return Math.abs(paths.reduce((s,p)=>s+C.Area(p),0))/(S*S)}
function intersect(subject,clip){
  if(!subject.length||!clip.length)return [];
  const c=new C();c.AddPaths(subject,ClipperLib.PolyType.ptSubject,true);c.AddPaths(clip,ClipperLib.PolyType.ptClip,true);
  const out=[];c.Execute(ClipperLib.ClipType.ctIntersection,out,ClipperLib.PolyFillType.pftNonZero,ClipperLib.PolyFillType.pftNonZero);return out;
}
export function inset(paths,d){if(d<=0)return paths.map(p=>p.map(v=>({...v})));const out=[];const co=new ClipperLib.ClipperOffset(2,0.005*S);co.AddPaths(paths,ClipperLib.JoinType.jtMiter,ClipperLib.EndType.etClosedPolygon);co.Execute(out,-d*S);return out}
export function halfplane(paths,n,a,d){
  // Construct the bounded half-plane by clipping a rectangle enclosing the site.
  const size=Math.max(1000,...paths.flat().map(p=>Math.max(Math.abs(p.X/S),Math.abs(p.Y/S))))*4;
  const box=[[-size,-size],[size,-size],[size,size],[-size,size]];const out=[];
  const dist=p=>(p[0]-a[0])*n[0]+(p[1]-a[1])*n[1]-d;
  for(let i=0;i<4;i++){const p=box[i],q=box[(i+1)%4],u=dist(p),v=dist(q);if(u>=0)out.push(p);if((u>=0)!==(v>=0)){const t=u/(u-v);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}
  return out.length>=3?intersect(paths,[normalize(out)]):[];
}
export function toPolygons(paths){
  const outer=paths.filter(C.Orientation).map(p=>({path:p,rings:[pts(p)]}));
  for(const h of paths.filter(p=>!C.Orientation(p))){const owners=outer.filter(o=>C.PointInPolygon(h[0],o.path)!==0).sort((a,b)=>Math.abs(C.Area(a.path))-Math.abs(C.Area(b.path)));if(owners[0])owners[0].rings.push(pts(h))}
  return outer.map(o=>o.rings);
}
function largest(paths){const outers=paths.filter(C.Orientation).sort((a,b)=>Math.abs(C.Area(b))-Math.abs(C.Area(a)));if(!outers.length)return [];return [outers[0],...paths.filter(p=>!C.Orientation(p)&&C.PointInPolygon(p[0],outers[0])!==0)]}
function scaled(paths,t,center){return paths.map(p=>p.map(v=>({X:Math.round(center[0]*S+(v.X-center[0]*S)*t),Y:Math.round(center[1]*S+(v.Y-center[1]*S)*t)})))}
function segmentsCross(a,b,c,d){const cross=(x,y,z)=>(y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0]);const o=[cross(a,b,c),cross(a,b,d),cross(c,d,a),cross(c,d,b)];if(o[0]*o[1]<0&&o[2]*o[3]<0)return true;const on=(p,q,r)=>Math.abs(cross(p,q,r))<1e-7&&r[0]>=Math.min(p[0],q[0])-1e-7&&r[0]<=Math.max(p[0],q[0])+1e-7&&r[1]>=Math.min(p[1],q[1])-1e-7&&r[1]<=Math.max(p[1],q[1])+1e-7;return on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
export function validatePlot(coords){
  if(!Array.isArray(coords)||coords.length<3)return 'Draw at least three vertices.';
  if(coords.length>80)return 'Use at most 80 vertices for an interactive site.';
  if(coords.some(p=>!Array.isArray(p)||p.length<2||!p.every(Number.isFinite)||p[0]<100.3||p[0]>100.95||p[1]<13.45||p[1]>14.05))return 'Choose a plot within Bangkok (100.3–100.95°E, 13.45–14.05°N).';
  const pr=projection(coords),p=coords.map(pr.toLocal);
  if(p.some((v,i)=>Math.hypot(v[0]-p[(i+1)%p.length][0],v[1]-p[(i+1)%p.length][1])<0.15))return 'Plot edges must be at least 0.15 m long.';
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){if(j===i+1||(i===0&&j===p.length-1))continue;if(segmentsCross(p[i],p[(i+1)%p.length],p[j],p[(j+1)%p.length]))return 'The plot crosses itself. Move the highlighted vertices or redraw it.'}
  const a=Math.abs(signedArea(p));if(a<50)return 'The plot must be at least 50 m².';if(a>200000)return 'Keep the plot under 200,000 m² for this early feasibility scope.';return null;
}
export function calculate(coords,options={}){
  const error=validatePlot(coords);if(error)return {error};
  if(options.waterway)return {error:'Waterway-adjacent plots need verified 3m, 6m or 12m water-boundary setbacks. They are outside this model. Uncheck waterway only if the site has no public waterway boundary.'};
  const {roadWidth=12,frontEdge=0,use='condo',floors=6,floorHeight=3,zoneConfirmed=false}=options;
  const rw=Number(roadWidth),nFloors=Math.max(1,Math.min(7,Math.floor(Number(floors)||1))),fh=Math.max(2.6,Math.min(4,Number(floorHeight)||3));
  if(!Number.isFinite(rw)||rw<2||rw>60)return {error:'Legal road width must be between 2 and 60 m.'};
  const pr=projection(coords),local=coords.map(pr.toLocal),area=Math.abs(signedArea(local)),plot=[normalize(local)];
  const edge=((frontEdge%local.length)+local.length)%local.length,a=local[edge],b=local[(edge+1)%local.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),sign=signedArea(local)>0?1:-1;
  const normal=[-(b[1]-a[1])/len*sign,(b[0]-a[0])/len*sign],tangent=[(b[0]-a[0])/len,(b[1]-a[1])/len];
  const residential=use==='condo',parapet=1,height=nFloors*fh+parapet,levels=nFloors;
  if(height>RULESET.maxHeight)return {error:`${nFloors} storeys × ${fh.toFixed(1)}m + 1m roof allowance exceeds the 22.5m study limit. Reduce storeys or floor height.`};
  const boundary=levels>=3||height>9?3:2;
  const roadSetback=rw<10?Math.max(0,6-rw/2):rw<=20?rw/10:2;
  const frontOpen=levels>3?12:6,front=Math.max(frontOpen,roadSetback);
  const openRatio=residential?0.30:0.10;
  const useCap=residential?(rw>=10?10000:2000):(rw>=16?1000:rw>=12?500:300);
  const farCap=area*3,budget=Math.min(farCap,useCap,9999);
  const boundaryPaths=inset(plot,boundary);
  const roadPaths=halfplane(boundaryPaths,normal,a,roadSetback);
  const frontPaths=halfplane(roadPaths,normal,a,front);
  const envelopeAt=z=>halfplane(frontPaths,normal,a,Math.max(front,z/2-rw));
  const maxFootprint=polygonArea(frontPaths);
  const center=local.reduce((s,p)=>[s[0]+p[0]/local.length,s[1]+p[1]/local.length],[0,0]);
  const depth=Math.max(...local.map(p=>(p[0]-a[0])*normal[0]+(p[1]-a[1])*normal[1]));
  function concept(kind){
    let template=largest(inset(frontPaths,0.15));
    if(kind==='terrace')template=largest(halfplane(template,normal,a,front+(depth-front)*0.28));
    const pcoords=template.flat().map(v=>[v.X/S,v.Y/S]);const c=pcoords.length?pcoords.reduce((s,p)=>[s[0]+p[0]/pcoords.length,s[1]+p[1]/pcoords.length],[0,0]):center;
    function make(scale){let plates=[];for(let i=0;i<levels;i++){let p=intersect(scaled(template,scale,c),envelopeAt((i+1)*fh+(i===levels-1?parapet:0)));if(kind==='terrace'&&i>=Math.ceil(levels/2))p=halfplane(p,normal,a,front+(depth-front)*(0.28+0.055*(i-Math.ceil(levels/2)+1)));if(plates.length)p=intersect(p,plates.at(-1).paths);p=largest(p);const ar=polygonArea(p);if(ar<16)break;plates.push({base:i*fh,height:(i+1)*fh,paths:p,area:ar,index:i+1})}const ground=plates[0]?.area||0,gfa=plates.reduce((s,p)=>s+p.area,0),open=area-ground;return {plates,ground,gfa,open,passes:gfa<=budget+0.02&&open>=area*openRatio-0.02&&open>=gfa*0.1-0.02}}
    let lo=0,hi=1;for(let i=0;i<24;i++){const mid=(lo+hi)/2;if(make(mid).passes)lo=mid;else hi=mid}const r=make(lo*0.9995);
    const actualHeight=r.plates.length?r.plates.at(-1).height+parapet:0;
    const checks=[
      {name:'Floor area ratio',pass:r.gfa<=farCap+0.1,actual:`${(r.gfa/area).toFixed(2)} / 3.00`,rule:'Total modelled floor area ÷ plot area ≤ 3.',source:'plan'},
      {name:'Use & road threshold',pass:r.gfa<=useCap+0.1,actual:`${Math.round(r.gfa).toLocaleString()} / ${useCap.toLocaleString()} m²`,rule:residential?'Residential: 2,000 m² cap on roads <10 m; otherwise 10,000 m². No transit exception applied.':'Office: GFA conservatively substitutes for operating area; caps 300/500/1,000 m² at <12/12/16 m ROW. No transit exception applied.',source:'plan'},
      {name:'Open space / plot',pass:r.open>=area*openRatio-0.1,actual:`${(r.open/area*100).toFixed(1)}% / ≥${openRatio*100}%`,rule:`Open ground area ≥ ${openRatio*100}% of plot; all ground outside the footprint is reserved uncovered.`,source:'bma'},
      {name:'OSR / floor area',pass:r.open>=r.gfa*0.1-0.1,actual:`${r.gfa?(r.open/r.gfa*100).toFixed(1):'—'}% / ≥10%`,rule:'Open ground area ≥10% of total floor area. Independent of the plot-area check.',source:'plan'},
      {name:'Boundary clearance',pass:r.plates.every(p=>polygonArea(intersect(p.paths,boundaryPaths))>=p.area-0.1),actual:`≥${boundary.toFixed(1)} m`,rule:'Conservative full boundary clearance for walls with openings: 3m for three or more storeys or height >9m; 2m otherwise. Applies national and BMA limits together.',source:'bma'},
      {name:'Road & front open space',pass:r.plates.every(p=>polygonArea(intersect(p.paths,frontPaths))>=p.area-0.1),actual:`≥${front.toFixed(1)} m`,rule:`Road setback ${roadSetback.toFixed(1)}m from near ROW edge; conservatively reserve a full ${frontOpen}m front strip for BMA52(6).`,source:'bma'},
      {name:'Road height plane',pass:r.plates.every((p,i)=>polygonArea(intersect(p.paths,envelopeAt(p.height+(i===r.plates.length-1?parapet:0))))>=p.area-0.1),actual:'H ≤ 2 × (ROW + depth)',rule:'Every floor is clipped at its roof, including a 1m roof allowance at the top, to twice the perpendicular distance to the opposite road boundary.',source:'bma'},
      {name:'Low-rise scope',pass:actualHeight<23&&r.gfa<10000,actual:`${actualHeight.toFixed(1)} m · <23 m`,rule:'Includes 1m roof/parapet allowance. High-rise and extra-large-building regimes are excluded. Taller roof equipment and parking still need design.',source:'mr55'},
      {name:'Usable concept',pass:r.gfa>=32&&r.plates.length>=2,actual:`${r.plates.length} storeys · ≥16 m² plates`,rule:'At least two nonempty floor plates; narrow or tiny sites may not fit a viable concept.',source:null}
    ];
    return {...r,id:kind,name:kind==='compact'?'Compact pavilion':'Stepped garden',description:kind==='compact'?'A generous floor plate with a compact outline.':'A deeper garden and upper floors that step away from the road.',height:actualHeight,checks,pass:checks.every(c=>c.pass)};
  }
  const concepts=[concept('compact'),concept('terrace')];
  const slices=[];for(let z=0;z<height-0.01;z+=0.75){const roof=Math.min(z+0.75,height);const p=envelopeAt(roof);if(p.length)slices.push({paths:p,base:z,height:roof})}
  return {error:null,coords,local,pr,area,plot,edge,a,b,normal,tangent,roadWidth:rw,roadSetback,frontOpen,front,boundary,openRatio,height,levels,floorHeight:fh,use,useCap,farCap,budget,maxFootprint,zoneConfirmed,boundaryPaths,roadPaths,frontPaths,slices,concepts,depth,parapet};
}
export function featureCollection(features=[]){return {type:'FeatureCollection',features}}
export function polygonFeatures(paths,pr,properties={}){return toPolygons(paths).map(rings=>({type:'Feature',properties,geometry:{type:'Polygon',coordinates:rings.map(r=>[...r,r[0]].map(pr.toGeo))}}))}
export function sceneData(result,selected='compact',showEnvelope=true){
  if(result.error)return {plot:featureCollection(),buildable:featureCollection(),envelope:featureCollection(),design:featureCollection(),road:featureCollection(),edges:featureCollection()};
  const r=result,design=r.concepts.find(c=>c.id===selected)||r.concepts[0];
  const roadPoly=[r.a,r.b,[r.b[0]-r.normal[0]*r.roadWidth,r.b[1]-r.normal[1]*r.roadWidth],[r.a[0]-r.normal[0]*r.roadWidth,r.a[1]-r.normal[1]*r.roadWidth]];
  const solids=design.plates.flatMap(p=>polygonFeatures(p.paths,r.pr,{base:p.base+0.04,height:p.height-0.08,floor:p.index,area:p.area}));
  if(design.plates.length){const roof=design.plates.at(-1);solids.push(...polygonFeatures(roof.paths,r.pr,{base:roof.height,height:roof.height+r.parapet,floor:0,area:0}))}
  return {plot:featureCollection(polygonFeatures(r.plot,r.pr)),buildable:featureCollection(polygonFeatures(r.frontPaths,r.pr)),envelope:featureCollection(showEnvelope?r.slices.flatMap(s=>polygonFeatures(s.paths,r.pr,{base:s.base,height:s.height})):[]),design:featureCollection(solids),road:featureCollection(polygonFeatures([normalize(roadPoly)],r.pr)),edges:featureCollection(r.coords.map((p,i)=>({type:'Feature',properties:{index:i,selected:i===r.edge},geometry:{type:'LineString',coordinates:[p,r.coords[(i+1)%r.coords.length]]}})))};
}
