export function matches(hostname) {
  return hostname === "gemini.google.com";
}

export function read(root = document) {
  const nodes = root.querySelectorAll("user-query-content, message-content");
  return Array.from(nodes).map((node) => ({
    role: node.tagName.toLowerCase() === "user-query-content" ? "user" : "assistant",
    content: node.innerText?.trim() ?? "",
  })).filter((item) => item.content);
}
