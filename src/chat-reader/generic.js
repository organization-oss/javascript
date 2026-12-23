function visibleText(node) {
  return (node.innerText ?? node.textContent ?? "").trim();
}

export function matches() {
  return true;
}

export function read(root = document) {
  const main = root.querySelector("main, article, [role=main]") ?? root.body ?? root;
  const text = visibleText(main);
  return text ? [{ role: "unknown", content: text }] : [];
}
