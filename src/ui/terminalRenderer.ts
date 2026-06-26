/* 模型执行会产生事件
用于在终端生成需要输出的文本
*/

export function renderAssistantPrefix() {
  process.stdout.write("助手: ");
}

export function renderTextDelta(text: string) {
  process.stdout.write(text);
}

export function renderToolCall(toolName: string, input: unknown) {
  process.stdout.write(`\n  [调用 ${toolName}(${JSON.stringify(input)})]`);
}

export function renderToolResult(output: unknown) {
  process.stdout.write(`\n  [返回 ${String(output).length} 字节]\n助手: `);
}

export function renderError(error: unknown) {
  process.stderr.write(`\n[错误] ${String(error)}\n`);
}
