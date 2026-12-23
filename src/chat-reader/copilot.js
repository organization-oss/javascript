export function matches(hostname) {
  return hostname === "copilot.microsoft.com" || hostname === "copilot.com";
}

export function read(root = document) {
  const nodes = root.querySelectorAll("[data-content], [data-testid='ai-message'], [data-testid='user-message']");
  return Array.from(nodes).map((node) => ({
    role: node.getAttribute("data-testid")?.includes("user") ? "user" : "assistant",
    content: node.innerText?.trim() ?? "",
  })).filter((item) => item.content);
}
