import {clouds,frame,orbit,scene} from '../engine/index.mjs';

export const experiences={
  passage:{name:'Sun gate',cloud:'cumulus',lighting:'gold',wind:1.6,lift:.6,lead:7.4},
  thermal:{name:'Updraft',cloud:'cumulonimbus',lighting:'dawn',wind:18,lift:1.85,shear:1.6,swirl:.75,pan:.31},
  vortex:{name:'Mesocyclone',cloud:'supercell',lighting:'storm',bearing:-55,elevation:15,exposure:.52,wind:10,lift:.42,swirl:1.85,shear:.7,pan:-.45},
  tide:{name:'Solar tide',cloud:'sea',lighting:'ember',wind:4.6,lift:1.36,shear:1.78,swirl:.19,pan:.27},
  wave:{name:'Standing wave',cloud:'lenticular',lighting:'moon',wind:8,lift:1.7,swirl:.7,shear:.6,lead:2},
  vault:{name:'Cathedral',cloud:'mammatus',lighting:'gold',wind:2.5,lift:.85,swirl:1.3,shear:.5,lead:3.7}
};
export function recipe(id){
  const {name,pan,lead,...state}=experiences[id];
  return scene(state);
}
export function panView(id,time,aspect){
  const {cloud,pan}=experiences[id];
  const home=frame(cloud,aspect),family=clouds[cloud];
  const phase=time*Math.PI/27;
  const dist=Math.hypot(...home.position.map((x,i)=>x-family.focus[i]));
  return orbit(family.focus,dist*(.97+.048*Math.cos(phase)),pan*Math.sin(phase),
    home.pitch+.063*Math.sin(phase),home.fov);
}
export const passes=[
  ['Scaffold','112 × 80 × 112  /  distance field'],
  ['Density','160 × 112 × 160  /  erosion'],
  ['Sun visibility','96 × 72 × 96  /  optical depth'],
  ['Single scattering','Direct beam  /  no diffuse fill'],
  ['Composite','Multiple scattering  /  air + lens']
];
