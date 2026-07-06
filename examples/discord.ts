import { rainbow } from "../src/index";

function mockSendDiscordMessage() {
  const statusLine = rainbow({ percentage: 45, size: 12, prefix: "Downloading Assets...", showPercentage: true });
  console.log(`Discord Payload Sent: ${statusLine}`);
}
mockSendDiscordMessage();