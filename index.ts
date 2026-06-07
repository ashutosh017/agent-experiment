import { GoogleGenAI } from "@google/genai";
import { tools, toolRegistry, askTheUser } from "./tools";

const ai = new GoogleGenAI({});

async function agent() {
  const userPrompt = await askTheUser({
    prompt: "Hi, how can I help you today?",
  });
  let messages = [
    {
      role: "user",
      content: userPrompt,
    },
  ];

  while (true) {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: `
You are a real estate agent.

Available tools:
${JSON.stringify(tools, null, 2)}

If a tool is needed respond ONLY with:

{
  "type":"tool_call",
  "tool":"tool_name",
  "arguments": {...}
}

Otherwise respond:

{
  "type":"final",
  "content":"answer"
}

Conversation:
${JSON.stringify(messages, null, 2)}
      `,
    });

    const text = response.text?.trim();

    if (!text) {
      throw new Error("Empty response");
    }

    let parsed;

    try {
      parsed = JSON.parse(text);
    } catch {
      console.log(text);
      return;
    }

    if (parsed.type === "final") {
      messages.push({
        role: "assistant",
        content: JSON.stringify(parsed.content),
      });
      const result = await askTheUser({ prompt: parsed.content });
      messages.push({
        role: "user",
        content: result,
      });
      continue;
    }

    if (parsed.type === "tool_call") {
      const tool = toolRegistry[parsed.tool as keyof typeof toolRegistry];

      if (!tool) {
        throw new Error(`Unknown tool: ${parsed.tool}`);
      }

      const result = await tool(parsed.arguments);

      messages.push({
        role: "assistant",
        content: JSON.stringify(parsed),
      });

      messages.push({
        role: "tool",
        content: JSON.stringify(result),
      });
    }
  }
}

agent();
