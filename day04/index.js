import { readFileSync } from 'node:fs';
const rawinput = readFileSync(new URL('./input.txt', import.meta.url), 'utf8').trimEnd();
const part1input = rawinput                    .split('\n').map(x=>x.split('').map(y=>'roygbv'.split('').indexOf(y)));
const part2input = rawinput.replaceAll('\n','').split('\n').map(x=>x.split('').map(y=>'roygbv'.split('').indexOf(y)));

/**
 * @param {number[][]} input numbers from 0 to 5 for colors, -1 for wildcards
 * @returns {number}
 */
const solver =input=> {
  // console.log(input);
  // part 1 task: for each barcode (0|1|2|3|4|5)[], find shortest repeating cycle (where -1 is wildcard and can be changed to anything)
  // idea | read total amount of unique colors in the barcode, and start a forloop from there
  // idea | e.g. rg??g?rgbr cycle=3, deal the barcode out into buckets.
  // idea | -> r?rr | ggg | ??b, which fits. if it doesnt, cycle++.
  // idea | once cycle = barcode length, stop trying and go next.
  let price = 0;
  for(let i=0;i<input.length;i++) {
    const barcode = input[i];

    // the main part of the code.
    const colors = new Set(barcode.filter(x=>x!=-1));
    let c = Math.max(colors.size,1);
    for(;c<barcode.length;c++) {
      // idea |    [  0,     3,     -1,     0,     -1,     4    ] cy 3
      // idea | -> [ [0,0], [3,1], [-1,2], [0,0], [-1,1], [4,2] ]
      // idea | reduce -> [ [0,0], [3,-1], [-1,4] ]
      const sorted = barcode.map((x,i)=>[x,i%c]).reduce(
        (a,v)=>{
          if(v[0]>=0) a[v[1]].push(v[0]);
          return a;
        },
        Array(c).fill(0).map(_=>[])
      );
      if(  sorted.every( x => new Set(x).size<=1 )  ) break;
    }
    // console.log(c);
    price += c;
  }
  return price;
};

console.log(solver(part1input));
console.log(solver(part2input));