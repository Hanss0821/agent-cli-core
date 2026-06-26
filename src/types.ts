export type AgentRole = "system" | "user" | "assistant" | "tool";
// 最小数据包 AgentMessages
export interface AgentMessages {
  role: AgentRole;
  content: unknown; // 内容不是只有纯文本，应该是多模态的（图片，代码片段，等等）
}

// agent运行时的状态
export interface LoopState {
  messages: AgentMessages[]; // messages是一组运行时的上下文状态
  stepCount: number; // loop终止条件，防止进入死循环
}
