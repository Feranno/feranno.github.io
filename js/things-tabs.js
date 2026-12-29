// Shared appearance and switch for the Things I like and Lists grouping tabs.
export const DOTS = ["oklch(0.72 0.14 350)", "oklch(0.72 0.12 250)", "oklch(0.74 0.14 150)", "oklch(0.78 0.14 65)", "oklch(0.72 0.12 300)", "oklch(0.74 0.12 195)"];
export function thingsToggle(getBy, change) {
  const button = document.createElement("button");
  button.type = "button"; button.className = "things-toggle";
  const sync = () => {
    const by = getBy();
    button.textContent = by === "year" ? "function view" : "year view";
    button.setAttribute("aria-pressed", String(by === "function"));
  };
  button.addEventListener("click", (event) => {
    if (event.detail > 0) button.blur();
    change(getBy() === "year" ? "function" : "year");
    sync();
  });
  sync();
  return button;
}
