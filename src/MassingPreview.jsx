import React from 'react';
import {toPolygons} from './engine.js';

// Thumbnail projection of the actual calculated floor polygons, not stock artwork.
export default function MassingPreview({concept,result}){
  const project=([x,y],z=0)=>[(x-y)*0.72,(x+y)*0.30-z*0.95];
  const faces=[];
  const ground=toPolygons(result.plot).flatMap(rings=>rings[0].map(p=>project(p)));
  for(const plate of concept.plates){
    for(const rings of toPolygons(plate.paths)){
      const outer=rings[0];
      outer.forEach((p,i)=>{const q=outer[(i+1)%outer.length];const coords=[project(p,plate.base),project(q,plate.base),project(q,plate.height),project(p,plate.height)];faces.push({coords,depth:(p[0]+p[1]+q[0]+q[1])/2,fill:q[0]-p[0]>q[1]-p[1]?'#abc18e':'#bbcf9c',stroke:'#76966c'})});
      faces.push({coords:outer.map(p=>project(p,plate.height)),depth:Math.max(...outer.map(p=>p[0]+p[1]))+0.01,fill:'#e4f1bf',stroke:'#a6bd8f',top:true,height:plate.height});
    }
  }
  // Paint each level from back to front. The SVG is an aid, the map is the study view.
  const all=[...ground,...faces.flatMap(f=>f.coords)];
  if(!all.length)return <svg viewBox="0 0 150 100"/>;
  const minX=Math.min(...all.map(p=>p[0])),maxX=Math.max(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),maxY=Math.max(...all.map(p=>p[1]));
  const size=Math.max(maxX-minX,(maxY-minY)*1.5,1),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
  const points=p=>p.map(v=>v.join(',')).join(' ');
  return <svg viewBox={`${cx-size*.58} ${cy-size*.37} ${size*1.16} ${size*.74}`} role="img" aria-label={`${concept.name}, ${concept.plates.length} storeys, actual calculated shape`}><polygon points={points(ground)} fill="#dbe7da" stroke="#b4cbb1" strokeWidth={size*.004}/>{faces.map((f,i)=><polygon key={i} points={points(f.coords)} fill={f.fill} stroke={f.stroke} strokeWidth={size*.0025}/>)}</svg>;
}
