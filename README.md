# 🚀 Emoji Progress Kit

Beautiful and customizable emoji progress bars for Node.js, TypeScript, JavaScript, CLI tools, scripts, and terminal applications.

## Features

* ✨ Simple API
* 🎨 Custom emojis
* 📏 Custom progress bar size
* 💯 Optional percentage display
* ⚡ Lightweight
* 🟦 TypeScript support
* 📦 ESM & CommonJS compatible
* 🚫 Zero dependencies

## Installation

```bash
npm install emoji-progress-kit
```

## Usage

```ts
import { progress } from "emoji-progress-kit";

console.log(progress(75));
```

Output

```text
🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜ 75%
```

## Custom Size

```ts
import { progress } from "emoji-progress-kit";

console.log(
  progress(60, {
    size: 20
  })
);
```

Output

```text
🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜⬜⬜⬜ 60%
```

## Custom Emojis

```ts
import { progress } from "emoji-progress-kit";

console.log(
  progress(50, {
    complete: "🟦",
    incomplete: "⬛"
  })
);
```

Output

```text
🟦🟦🟦🟦🟦⬛⬛⬛⬛⬛ 50%
```

## Hide Percentage

```ts
import { progress } from "emoji-progress-kit";

console.log(
  progress(50, {
    showPercentage: false
  })
);
```

Output

```text
🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜
```

## API

### progress(percent, options?)

| Option         | Type    | Default |
| -------------- | ------- | ------- |
| size           | number  | 10      |
| complete       | string  | 🟩      |
| incomplete     | string  | ⬜       |
| showPercentage | boolean | true    |

## Requirements

* Node.js 18+
* TypeScript (optional)

## License

MIT License

## Author

**Dream Mythic Studio**

## Repository

GitHub: https://github.com/vaibhavdhake123/emoji-progress-kit

---

Made with ❤️ by Dream Mythic Studio
