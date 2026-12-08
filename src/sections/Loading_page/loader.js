function logoLayer(name) {
  return new URL(`./assets/${name}.png`, import.meta.url).href;
}

document.body.insertAdjacentHTML("beforeend", `
<div class="loader" hidden aria-hidden="true">
  <div class="loader__stack">
    <div class="loader__logo">
      <div class="loader__aura"></div>
      <div class="loader__layer loader__piece loader__piece--orange">
        <div class="loader__layer loader__pulse">
          <img class="loader__layer loader__glow" src="${logoLayer("orange")}" alt="">
          <img class="loader__layer" src="${logoLayer("orange")}" alt="">
        </div>
      </div>
      <div class="loader__layer loader__piece loader__piece--green">
        <div class="loader__layer loader__pulse">
          <img class="loader__layer loader__glow" src="${logoLayer("green")}" alt="">
          <img class="loader__layer" src="${logoLayer("green")}" alt="">
        </div>
      </div>
      <div class="loader__layer loader__piece loader__piece--purple">
        <div class="loader__layer loader__pulse">
          <img class="loader__layer loader__glow" src="${logoLayer("purple")}" alt="">
          <img class="loader__layer" src="${logoLayer("purple")}" alt="">
        </div>
      </div>
      <img class="loader__layer loader__letter" src="${logoLayer("letter-1")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("letter-2")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("letter-3")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("letter-4")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("letter-5")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("letter-6")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("subtitle")}" alt="">
      <img class="loader__layer loader__letter" src="${logoLayer("registered")}" alt="">
    </div>
    <div class="loader__progress">
      <div class="loader__track">
        <div class="loader__bar"></div>
        <div class="loader__head"></div>
      </div>
      <span class="loader__percent">000</span>
    </div>
  </div>
</div>
`);

const loader = document.querySelector(".loader");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

loader.hidden = false;

const page = document.documentElement;
const handoffAt = 2200;

// Keep the exit deadline independent of image loading and animation frames.
window.setTimeout(() => {
  loader.hidden = true;
  delete page.dataset.loaderPhase;
}, reduceMotion.matches ? 450 : 2850);

if (!reduceMotion.matches) {
  window.setTimeout(() => {
    if (!loader.hidden) page.dataset.loaderPhase = "revealing";
  }, handoffAt);

  const percentage = loader.querySelector(".loader__percent");
  const startedAt = performance.now();

  function updateProgress(now) {
    if (loader.hidden || reduceMotion.matches) return;

    const elapsed = Math.max(0, now - startedAt);
    const progress = elapsed < 1750
      ? 92 * (1 - Math.exp(-elapsed / 1100))
      : 100 - 26.73 * (1 - Math.min(1, (elapsed - 1750) / (handoffAt - 1750))) ** 3;

    loader.style.setProperty("--progress", progress / 100);
    percentage.textContent = String(Math.floor(progress)).padStart(3, "0");

    if (progress < 100) window.requestAnimationFrame(updateProgress);
  }

  window.requestAnimationFrame(updateProgress);
}
