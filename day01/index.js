import { readFileSync } from 'node:fs';
const rawinput = readFileSync(new URL('./sample.txt', import.meta.url), 'utf8').trimEnd();

const input = rawinput.split('\n');
const freq = {};
for(let i=0;i<input.length;i++) freq[input[i]] = (freq[input[i]] | 0) +1;
const freqsorted = Object.entries(freq).sort((a,b)=>a[1]-b[1]);
console.log(freqsorted);
console.log(
  freqsorted.slice( -3),
  freqsorted.slice( -3).reduce((a,v)=>a*parseInt(v[0]),1)
);
console.log(
  freqsorted.slice(0,3),
  freqsorted.slice(0,3).reduce((a,v)=>a*parseInt(v[0]),1)
);