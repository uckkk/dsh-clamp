import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "数值限幅";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "clamp",
    description: "把数值限制在 [min, max] 区间。",
    parameters: {"value":{"type":"number","required":true,"description":"数值"},"min":{"type":"number","required":true,"description":"下限"},"max":{"type":"number","required":true,"description":"上限"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: Math.max(a.min, Math.min(a.max, a.value)) }))(args),
  }));
}

export { apply, inject, name };
