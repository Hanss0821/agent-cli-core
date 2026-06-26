import * as readline from "node:readline";
import { createLoopState, appendUserMessage } from "./core/loopState.js";
import { runAgentTurn } from "./core/agentLoop.js";

function createAsk() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = (question: string) => {
    return new Promise<string>((resolve) => {
      rl.question(question, resolve);
    });
  };

  return { rl, ask };
}

async function main() {
  const state = createLoopState(); // {messages:[],stepCount:0}
  const { rl, ask } = createAsk();

  while (true) {
    const input = (await ask("\n你: ")).trim();

    if (!input || input === "exit") {
      break;
    }

    appendUserMessage(state, input);
    await runAgentTurn(state);
  }

  rl.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
