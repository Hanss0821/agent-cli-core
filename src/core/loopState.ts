import { AgentMessages, LoopState } from "../types";

// 创建循环
export function createLoopState(): LoopState {
  return {
    messages: [],
    stepCount: 0,
  };
}

// 添加用户信息
export function appendUserMessage(state: LoopState, input: string) {
  const message: AgentMessages = {
    role: "user",
    content: input,
  };
  state.messages.push(message);
}

// 添加信息组（历史消息）
export function appendMessages(state: LoopState, messages: AgentMessages[]) {
  state.messages.concat(messages);
}
