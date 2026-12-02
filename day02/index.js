import { readFileSync } from 'node:fs';
const rawinput = readFileSync(new URL('./sample.txt', import.meta.url), 'utf8').trimEnd();
const input = rawinput.split('');

// goggygorg gives 33 and 49. i manually counted to be sure.

// part 1 begin. as iifes so parts dont interfere
(()=>{
  const path = 'roygbvroygbv'; let current = 'r'; let distance = 0;
  for(let i=0;i<input.length;i++) {
    const start = path.indexOf(current);
    const trimpath = path.substring(start+1,start+7);
    distance += trimpath.indexOf(input[i]) + 1;
    current = input[i];
  }
  console.log(distance);
})(); // delete / comment out last () to not run.
// ! do not delete/comment semicolon, otherwise ( ()=>void )()() happens which errors.

// part 2 begin
(()=>{
  const d = {r:0,o:1,y:2,g:3,b:4,v:5};
  const fromto = (from,to) => { let r = d[to]-d[from]; return r>0?r:r+6 };

  const inventory = {r:0,o:0,y:0,g:0,b:0,v:0};
  for(let i=0;i<input.length;i++) inventory[input[i]]++;
  const zerocleaner =()=> { for(let key in inventory) if(inventory[key]==0) delete(inventory[key]) };
  zerocleaner();

  let current = 'r'; let distance = 0;
  while(Object.values(inventory).some(x=>x>0)) {
    const jumps = {};
    for(let key in inventory) jumps[key] = fromto(current,key); // example result: {r:6, y:2, b:4}
    const maxjump = Object.entries(jumps).sort((a,b)=>b[1]-a[1])[0]; // example result: ['r',6]

    console.log(current, maxjump, distance+maxjump[1]);

    inventory[maxjump[0]]--;
    distance += maxjump[1];
    current = maxjump[0];

    zerocleaner();
  }
  console.log(distance);
})();