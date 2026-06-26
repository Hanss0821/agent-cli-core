import { streamText, stepCountIs } from "ai";
import type { AgentMessages, LoopState } from "../types.js";
import { createModel } from "../model/deepseek.js";
import { createToolRegistry } from "../tools/registry.js";
import {
  renderAssistantPrefix,
  renderTextDelta,
  renderToolCall,
  renderToolResult,
  renderError,
} from "../ui/terminalRenderer.js";

export async function runAgentTurn(state: LoopState) {
  const result = streamText({
    model: createModel(),
    messages: state.messages as any,
    tools: createToolRegistry(),
    stopWhen: stepCountIs(10),
  });
  renderAssistantPrefix();
  try {
    for await (const chunk of result.fullStream) {
      switch (chunk.type) {
        case "text-delta": // 模型正在回答
          renderTextDelta(chunk.text);
          break;

        case "tool-call": // 请求工具调用
          renderToolCall(chunk.toolName, chunk.input);
          break;

        case "tool-result": // 工具执行完成
          renderToolResult(chunk.output);
          break;
      }
    }

    const response = await result.response;
    state.messages.push(...(response.messages as AgentMessages[])); // 为下一轮提供上下文
    state.stepCount += 1;
  } catch (error) {
    renderError(error);
  }
}
