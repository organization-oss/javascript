/** Thin WhatsApp Web DOM primitives. No loop, no state, no credentials. */
function chatRoot() {
  return document.querySelector('[data-testid="conversation-panel-messages"]') ?? document.querySelector("main");
}

export function getActiveChat() {
  const header = document.querySelector('[data-testid="conversation-info-header-chat-title"]');
  return header?.textContent?.trim() ?? null;
}

export function readLastMessages(count = 10) {
  const root = chatRoot();
  if (!root) return [];
  return Array.from(root.querySelectorAll('[data-testid="msg-container"]')).slice(-count).map((node) => ({
    role: node.querySelector('[data-testid="msg-text"]') ? "chat" : "system",
    content: node.textContent?.trim() ?? "",
  }));
}

export function sendMessage(text) {
  const input = document.querySelector('[data-testid="conversation-compose-box-input"]');
  if (!input) throw new Error("WhatsApp compose box not found");
  input.focus();
  input.textContent = text;
  input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
  const button = document.querySelector('[data-testid="send"]');
  if (button) button.click();
}
