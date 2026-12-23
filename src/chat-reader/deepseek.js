export function matches(hostname) {
  return hostname === "chat.deepseek.com";
}

export function read(root = document) {
  const nodes = root.querySelectorAll("[data-role='user'], [data-role='assistant'], .ds-markdown");
  return Array.from(nodes).map((node) => ({
    role: node.getAttribute("data-role") ?? "assistant",
    content: node.innerText?.trim() ?? "",
  })).filter((item) => item.content);
}
