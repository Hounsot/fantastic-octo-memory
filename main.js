document.addEventListener("DOMContentLoaded", () => {
  const containerOfWindows = document.querySelector(
    "[data-js='second-screen-windows-container']",
  );
  function fillContainer() {
    let sizeWindow = 200;
    let gap = 50;
    let step = sizeWindow + gap;
    let containerWidth = containerOfWindows.getBoundingClientRect().width;
    let cols = Math.floor(containerWidth / step);

    containerOfWindows.style.gridTemplateColumns = `repeat(auto-fit, ${sizeWindow}px)`;
    containerOfWindows.innerHTML = "";

    let total = cols;
    for (let i = 0; i < total; i++) {
      const window = document.createElement("img");
      window.classList.add("window");
      window.src = `assets/window.png`;
      containerOfWindows.appendChild(window);
    }
  }
  window.addEventListener("resize", () => {
    fillContainer();
  });
  fillContainer();
});
