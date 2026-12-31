// Original Aqua Pocket game demonstration, no connections, purchases or real-money state.
export const HANDHELD_ID='aero.wildlands.tide-pocket';
export const HANDHELD_GAMES=Object.freeze(['TIDE CATCH','BUBBLE CIRCUIT']);
const tideLanes=Object.freeze([1,0,2,1,2,0,0,1]);
export function newHandheld(){return {screen:'off',selected:0,lane:1,step:0,score:0,cells:[0,1,0,1,0],cursor:2,moves:0,result:null}}
function newGame(selected){return {...newHandheld(),screen:selected===0?'tide':'bubble',selected}}
export function pressHandheld(s,key){
 if(!s||!['off','menu','tide','bubble','result'].includes(s.screen)||![0,1].includes(s.selected)||!['power','menu','left','right','action'].includes(key))return null;
 if(key==='power')return s.screen==='off'?{...newHandheld(),screen:'menu'}:newHandheld();
 if(s.screen==='off')return null;
 if(key==='menu')return {...newHandheld(),screen:'menu',selected:s.selected};
 if(s.screen==='menu'){
  if(key==='left'||key==='right')return {...s,selected:1-s.selected};
  return key==='action'?newGame(s.selected):null;
 }
 if(s.screen==='result')return key==='action'?newGame(s.selected):null;
 if(s.screen==='tide'){
  if(!Number.isInteger(s.step)||s.step<0||s.step>=tideLanes.length||!Number.isInteger(s.lane)||s.lane<0||s.lane>2)return null;
  if(key==='left'||key==='right')return {...s,lane:Math.max(0,Math.min(2,s.lane+(key==='left'?-1:1)))};
  if(key==='action'){const score=s.score+(s.lane===tideLanes[s.step]?1:0),step=s.step+1;return {...s,score,step,screen:step===tideLanes.length?'result':'tide',result:step===tideLanes.length?(score>=6?'Tide master':'Tide run complete'):null}}
 }
 if(s.screen==='bubble'){
  if(!Array.isArray(s.cells)||s.cells.length!==5||s.cells.some(x=>x!==0&&x!==1)||!Number.isInteger(s.cursor)||s.cursor<0||s.cursor>4)return null;
  if(key==='left'||key==='right')return {...s,cursor:Math.max(0,Math.min(4,s.cursor+(key==='left'?-1:1)))};
  if(key==='action'){let cells=s.cells.map((v,i)=>Math.abs(i-s.cursor)<=1?1-v:v),moves=s.moves+1,solved=cells.every(Boolean);return {...s,cells,moves,screen:solved||moves>=8?'result':'bubble',result:solved?'Circuit lit!':moves>=8?'Circuit unfinished':null}}
 }
 return null;
}
export function handheldFrame(s){
 if(s.screen==='off')return {screen:'off',title:'TIDE POCKET',detail:'PWR to start'};
 if(s.screen==='menu')return {screen:'menu',title:'TIDE POCKET',games:HANDHELD_GAMES,selected:s.selected,detail:'◀ ▶ choose · A play'};
 if(s.screen==='tide')return {screen:'tide',title:'TIDE CATCH',target:tideLanes[s.step],lane:s.lane,score:s.score,step:s.step,detail:'◀ ▶ move · A catch'};
 if(s.screen==='bubble')return {screen:'bubble',title:'BUBBLE CIRCUIT',cells:s.cells.slice(),cursor:s.cursor,moves:s.moves,detail:'A flips cell + neighbors'};
 return {screen:'result',title:s.result||'Game over',detail:s.selected===0?'Caught '+s.score+' of '+tideLanes.length:'Moves '+s.moves+' / 8',hint:'A replay · MENU exit'}
}
