export function matches(hostname) {
  return hostname === "claude.ai";
}

export function read(root = document) {
  const nodes = root.querySelectorAll("[data-testid='user-message'], .font-claude-message");
  return Array.from(nodes).map((node) => ({
    role: node.getAttribute("data-testid") === "user-message" ? "user" : "assistant",
    content: node.innerText?.trim() ?? "",
  })).filter((item) => item.content);
}
