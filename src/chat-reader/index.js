import * as gemini from "./gemini.js";
import * as chatgpt from "./chatgpt.js";
import * as copilot from "./copilot.js";
import * as claude from "./claude.js";
import * as deepseek from "./deepseek.js";
import * as generic from "./generic.js";

const ADAPTERS = [gemini, chatgpt, copilot, claude, deepseek, generic];

export function readChat(root = document, location = globalThis.location) {
  const hostname = location?.hostname ?? "";
  const adapter = ADAPTERS.find((item) => item.matches(hostname)) ?? generic;
  return {
    provider: adapter === generic ? "generic" : adapter.name ?? hostname,
    title: root?.title ?? "",
    url: location?.href ?? "",
    messages: adapter.read(root),
  };
}

export function formatChat(chat, format = "txt") {
  if (format === "json") return JSON.stringify(chat, null, 2);
  if (format === "md") {
    const lines = [`# ${chat.title || chat.provider || "Chat"}`, ""];
    for (const message of chat.messages ?? []) {
      lines.push(`## ${message.role}`, "", message.content, "");
    }
    return lines.join("\n").trimEnd() + "\n";
  }
  return (chat.messages ?? []).map((message) => `${message.role.toUpperCase()}: ${message.content}`).join("\n\n") + "\n";
}

export function downloadText(filename, text, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
