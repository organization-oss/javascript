export function matches(hostname) {
  return hostname === "chatgpt.com" || hostname === "chat.openai.com";
}

export function read(root = document) {
  const nodes = root.querySelectorAll("li[data-message-role], [data-message-author-role]");
  return Array.from(nodes).map((node) => ({
    role: node.getAttribute("data-message-role") ?? node.getAttribute("data-message-author-role") ?? "unknown",
    content: node.innerText?.trim() ?? "",
  })).filter((item) => item.content);
}
