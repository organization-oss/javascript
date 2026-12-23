/** Thin Twitch chat DOM primitives. No loop, no state, no credentials. */
export function getActiveChat() {
  return document.querySelector(".chat-room__header")?.textContent?.trim() ?? null;
}

export function readLastMessages(count = 10) {
  return Array.from(document.querySelectorAll(".chat-line__message")).slice(-count).map((node) => ({
    role: "chat",
    content: node.textContent?.trim() ?? "",
  }));
}

export function sendMessage(text) {
  const input = document.querySelector('textarea[data-a-target="chat-input"]');
  if (!input) throw new Error("Twitch chat input not found");
  input.value = text;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  const form = input.closest("form");
  if (form) form.requestSubmit();
}
