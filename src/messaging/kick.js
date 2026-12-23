/** Thin Kick chat DOM primitives. No loop, no state, no credentials. */
export function getActiveChat() {
  return document.querySelector('[data-testid="channel-title"]')?.textContent?.trim() ?? null;
}

export function readLastMessages(count = 10) {
  return Array.from(document.querySelectorAll('[data-testid="chat-message"]')).slice(-count).map((node) => ({
    role: "chat",
    content: node.textContent?.trim() ?? "",
  }));
}

export function sendMessage(text) {
  const input = document.querySelector('[data-testid="chat-input"]');
  if (!input) throw new Error("Kick chat input not found");
  input.textContent = text;
  input.dispatchEvent(new InputEvent("input", { bubbles: true, data: text }));
}
