import { readFileSync } from 'node:fs';
const rawinput = readFileSync(new URL('./sample.txt', import.meta.url), 'utf8').trimEnd();
// sample .#.##/#.###/##.#./..#.. - a=2, b=6 (+3 1,1s and +1 1,2.).
/** @type {(0|1)[][]} */ const input = rawinput.split('\n').map(x=>x.split('').map(y=>Number(y=='#'))); // breaks if trailing newline!

/** @type {{y:number,x:number}[]} */ const trees = [];
for(let y=0;y<input.length;y++)
  for(let x=0;x<input[0].length;x++)
    if(input[y][x]) trees.push({y,x});

(()=>{
  let squarecount = 0;
  // idea. for each tree: get all trees to the right of it in its row. then check every side for square going down.
  for(let tlcorner of trees) {
    const treesright = trees.filter(({y,x})=> y==tlcorner.y && x>tlcorner.x);
    for(let trcorner of treesright) {
      const sidelen = trcorner.x - tlcorner.x;
      const bottomside = tlcorner.y + sidelen;
      if(bottomside>=input.length) continue;
      if( input[bottomside][trcorner.x] && input[bottomside][tlcorner.x] ) squarecount++;
    }
  }

  console.log(squarecount);
})();
// ! do not delete/comment semicolon, otherwise ( ()=>void )()() happens which errors.

(()=>{
  let squarecount = 0;
  // idea. for each tree: get all trees to the bottom or right of it.
  // store xy diff, then check for other 2 trees fitting that top / topright side.
  for(let tlcorner of trees) {
    const treesright = trees.filter(({y,x})=> y>=tlcorner.y && x>tlcorner.x);
    for(let trcorner of treesright) {
      const sidedims = {y: trcorner.y-tlcorner.y, x:trcorner.x-tlcorner.x};
      // y+1 x+2 -> y+2 x-1
      const sidedown = { y: sidedims.x, x: -sidedims.y };
      const blcorner = { y: tlcorner.y+sidedown.y, x: tlcorner.x+sidedown.x };
      const brcorner = { y: trcorner.y+sidedown.y, x: trcorner.x+sidedown.x };
      if(blcorner.x<0 || brcorner.x<0) continue;
      if(blcorner.y>=input.length || brcorner.y>=input.length) continue;
      if(input[blcorner.y][blcorner.x] && input[brcorner.y][brcorner.x]) squarecount++;
      // const bottomside = tlcorner.y + sidelen;
      // if(bottomside>=input.length) continue;
      // if( input[bottomside][trcorner.x] && input[bottomside][tlcorner.x] ) squarecount++;
    }
  }

  console.log(squarecount);
})();
