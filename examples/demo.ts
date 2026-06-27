import { progress } from '../src';


console.log(progress(0));
console.log(progress(20));
console.log(progress(50));
console.log(progress(75));
console.log(progress(100));

console.log(
  progress(50, {
    complete: "🟦",
    incomplete: "⬛"
  })
);
