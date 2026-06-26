import { deepseek } from "@ai-sdk/deepseek";

export function createModel() {
  return deepseek("deepseek-chat");
}
