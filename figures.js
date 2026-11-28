const figureLinks = Array.from(document.querySelectorAll(".work-figure"));
const viewer = document.querySelector(".figure-viewer");
const image = viewer.querySelector("img");
const caption = viewer.querySelector("figcaption");
let current = 0;
let opener;

function showFigure(index) {
  current = (index + figureLinks.length) % figureLinks.length;
  const link = figureLinks[current];
  image.src = link.href;
  image.alt = link.querySelector("img").alt;
  const title = link.closest(".work").querySelector("h3").textContent;
  caption.textContent = `${title} · ${current + 1} / ${figureLinks.length}`;
}

figureLinks.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    opener = link;
    showFigure(index);
    viewer.showModal();
  });
});

viewer.querySelector(".figure-close").addEventListener("click", () => viewer.close());
viewer.querySelector(".figure-prev").addEventListener("click", () => showFigure(current - 1));
viewer.querySelector(".figure-next").addEventListener("click", () => showFigure(current + 1));
viewer.addEventListener("click", (event) => {
  if (event.target === viewer || event.target.classList.contains("figure-stage")) viewer.close();
});
viewer.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  showFigure(current + (event.key === "ArrowLeft" ? -1 : 1));
});
viewer.addEventListener("close", () => opener?.focus());
