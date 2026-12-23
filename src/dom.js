export function one(selector) {
  return document.querySelector(selector);
}

export function all(selector) {
  return Array.from(document.querySelectorAll(selector));
}
