// Make it your colour: builds an SVG of the symbol in the chosen colours, shows
// it, and downloads or copies it. Also the copy buttons on the code examples.

const CIRCLES = [
  [100, 65],
  [135, 100],
  [100, 135],
  [65, 100],
];

/** The symbol as an SVG file, in a colour, with an optional circle or square behind it. */
function symbolSvg({ colour, shape, background }) {
  // With a background, leave room around the symbol so the circle doesn't touch it
  const box = shape === "none" ? "0 0 200 200" : "-40 -40 280 280";
  const backdrop = {
    none: "",
    circle: `  <circle cx="100" cy="100" r="140" fill="${background}" />\n`,
    square: `  <rect x="-40" y="-40" width="280" height="280" fill="${background}" />\n`,
  }[shape];
  const circles = CIRCLES.map(([cx, cy]) => `    <circle cx="${cx}" cy="${cy}" r="60" />\n`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="512" height="512">\n` +
    backdrop +
    `  <g fill="none" stroke="${colour}" stroke-width="9">\n${circles}  </g>\n` +
    "</svg>\n"
  );
}

/** Downloads a file with the given name. */
function download(blob, name) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}

/** Draws an SVG onto a 512 × 512 canvas and gives it back as a PNG. */
async function svgToPng(svg) {
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.getContext("2d").drawImage(image, 0, 0, 512, 512);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

/** Briefly changes a button's text to say it worked. */
function confirmOn(button, text) {
  const original = button.textContent;
  button.textContent = text;
  setTimeout(() => (button.textContent = original), 1500);
}

function setUpMaker() {
  const form = document.getElementById("maker");
  const preview = document.getElementById("maker-preview");
  const colourInput = document.getElementById("maker-colour");
  const backgroundInput = document.getElementById("maker-background");
  const backgroundField = document.getElementById("maker-background-field");

  const choice = () => ({
    colour: colourInput.value,
    shape: form.elements.shape.value,
    background: backgroundInput.value,
  });
  const fileName = () => `plural-pride-${colourInput.value.slice(1)}`;

  function update() {
    const { shape } = choice();
    preview.innerHTML = symbolSvg(choice());
    backgroundField.hidden = shape === "none";
    for (const output of form.querySelectorAll("output")) {
      output.value = document.getElementById(output.htmlFor).value;
    }
  }

  form.addEventListener("input", update);
  update();

  document.getElementById("maker-png").addEventListener("click", async () => {
    download(await svgToPng(symbolSvg(choice())), `${fileName()}.png`);
  });
  document.getElementById("maker-svg").addEventListener("click", () => {
    download(new Blob([symbolSvg(choice())], { type: "image/svg+xml" }), `${fileName()}.svg`);
  });
  document.getElementById("maker-copy").addEventListener("click", async (event) => {
    await navigator.clipboard.writeText(symbolSvg(choice()));
    confirmOn(event.currentTarget, "Copied");
  });
}

function setUpCopyButtons() {
  for (const button of document.querySelectorAll("[data-copy]")) {
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);
      confirmOn(button, "Copied");
    });
  }
}

setUpMaker();
setUpCopyButtons();
