import { readFileSync } from 'node:fs';
const rawinput = readFileSync(new URL('./sampleinput.txt', import.meta.url), 'utf8').trimEnd();

const input = rawinput.split('\n'); // etc