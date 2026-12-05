import { readFileSync } from 'node:fs';
import { inspect } from 'node:util';
inspect.defaultOptions.maxArrayLength = null; // full log
const rawinput = readFileSync(new URL('./input.txt', import.meta.url), 'utf8').trimEnd();
const rawinput2 = rawinput.slice(1,-1).split('] [')
const input = rawinput2.map(x=>{
  // "4" -> ['+', 4];   "*3" -> ['*', 3];   "/7" -> ['/', 7];   "2->3" -> ['->', 2, 3];   "oct" -> ['oct'];   "bksp" -> ['bksp']
  if(x=='oct'||x=='bksp') return [x];
  if(x.startsWith('*')||x.startsWith('/')) return [x[0],parseInt(x.slice(1))];
  if(x.includes('->')) return ['->',...(  x.split('->').map(x=>parseInt(x))  )];
  return ['+',parseInt(x)];
});
/**
 * @param {string} str current state
 * @param {[string,?number,?number]} btn button pressed
 * @returns {string} new state
 */
const op =(str,btn)=>{
  if(str == '' || str == '0') {
    switch(btn[0]) {
      case '*': case '/': case 'oct': case 'bksp': return '0'; break;
      case '+': return String(btn[1]); break;
      case '->': if(btn[1]==0) return String(btn[2]); break;
      default: console.warn(`no cases tripped: str=${str}, op=${btn[0]}, args=${btn.slice(1,3)}`);
    }
  }
  let result = '';
  switch(btn[0]) {
    case '+': result = String(str)+btn[1]; break;
    case '*': result = String(parseInt(str)*btn[1]); break;
    case '/': result = String( Math.floor( parseInt(str)/btn[1] ) ); break;
    case '->': result = str.replaceAll( btn[1],btn[2] ); break;
    case 'oct': result = parseInt(str).toString(8); break;
    case 'bksp': result = str.slice(0,-1); break;
    default: console.warn(`no cases tripped: str=${str}, op=${btn[0]}, args=${btn.slice(1,3)}`);
  }
  if(result==0 || result=='') return '0'; return String(result);
}
const sum =g=> g.map(x=>x[0]).reduce((a,v)=>a+parseInt(v),0)

// every array has an 'alive' label at the end. if its 'false' we do not calculate from it because we already did.
let generation = [['0', true]];
for(let i=0;true;i++) {
  const currentcount = generation.length;
  const newgeneration = generation.filter(x=>x[1]).map(x=>{
    return input.map(b=>{
      const res = op(x[0],b);
      // console.log(x,b,res); // debug
      return res;
    })
  }).flat().map(x=>[x,true]).filter(x=>x[0].length<=4);
  
  let nextgeneration = generation
    .map(x=>[x[0],false]).concat(newgeneration) // [ [0,f], [9,t], [0,t]x5 ]
    .map( x=>x[0] + (x[1]?'':'#') ) // [ '0#', '9', '0'x5 ]
    .filter( (x,i,r)=> r.indexOf(x)===i && !r.includes(x+'#') ) // [ '0#', '9' ]
    .map(x=>[  String(parseInt(x)), !x.endsWith('#')  ]); // [ [0,f], [9,t] ]
  generation = nextgeneration;
  // console.log('anti-infiniteloop debug:', generation.length);
  if(i==2) console.log('part 1:', sum(generation));
  if(currentcount == nextgeneration.length) break;
};
console.log('part 2:', sum(generation));