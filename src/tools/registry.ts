import { readFileTool } from "./readFile.js";

// 工具集中统一管理
export function createToolRegistry() {
  return {
    readFile: readFileTool,
  };
}
