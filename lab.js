"use strict";
document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.category;
    document
      .querySelectorAll("[data-category]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document
      .querySelectorAll("[data-group]")
      .forEach((row) => (row.hidden = group !== "0" && row.dataset.group !== group));
  });
});
document.querySelectorAll(".copybtn").forEach((b) => {
  const normal = b.textContent;
  b.addEventListener("click", async () => {
    const p = b.parentElement.querySelector("p");
    try {
      await navigator.clipboard.writeText(p.innerText);
      b.textContent = "コピーしました";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(p);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      b.textContent = "選択した文章をコピーしてください";
    }
    setTimeout(() => (b.textContent = normal), 3500);
  });
});
const recall = document.getElementById("recall");
if (recall) {
  const words = document.getElementById("words");
  const original = words.textContent;
  recall.onclick = () => {
    const hide = words.textContent === original;
    words.textContent = hide ? "覚えた六つ、声に出してみよう。" : original;
    recall.textContent = hide ? "答えを確かめる" : "もう一度隠す";
  };
}
function prepare() {
  document
    .querySelectorAll("label textarea")
    .forEach((input) => (input.nextElementSibling.textContent = input.value));
}
window.addEventListener("beforeprint", prepare);
document.querySelectorAll(".print").forEach(
  (btn) =>
    (btn.onclick = () => {
      prepare();
      window.print();
    }),
);
