/**
 * tool 来自 Vercel AI SDK（import { tool } from "ai"），
 * 作用是：把「工具说明书 + 实际执行函数」打包成一个标准工具对象。
 *  类型推断：根据 inputSchema 和 execute 推断参数、返回值类型
    统一结构：和 generateText、streamText 等 API 对接
    约定字段：description、inputSchema、execute 等

    z 来自 Zod（import { z } from "zod"），
    是一个 Schema / 数据校验库，用来描述「数据长什么样」
    会转成 JSON Schema
 */
import { tool } from "ai";
import { z } from "zod";
import * as fs from "node:fs/promises";

// 返回的就是 {description,inputSchema,execute}
export const readFileTool = tool({
  description:
    "读取一个文本文件，返回完整内容。适合查看 package.json、README、源码文件等文本内容。",
  inputSchema: z.object({
    path: z.string().describe("要读取的文件路径，例如 package.json"),
  }),
  execute: async ({ path }) => {
    return await fs.readFile(path, "utf-8");
  },
});
