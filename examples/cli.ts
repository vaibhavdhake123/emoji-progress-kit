import { custom } from "../src/index";

let frame = 0;
const interval = setInterval(() => {
  frame += 5;
  const bar = custom({ percentage: frame, size: 15, completedEmoji: "🚀", remainingEmoji: "✨", showPercentage: true });
  process.stdout.write(`\rLoading: ${bar}`);
  if (frame >= 100) {
    clearInterval(interval);
    process.stdout.write("\nDone!\n");
  }
}, 100);