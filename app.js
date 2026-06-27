const FRAME_COUNT = 240;
const FRAME_PATH = (index) =>
  `assets/frames/frame_${String(index).padStart(6, "0")}.jpg`;

const canvas = document.querySelector("#watch-canvas");
const context = canvas.getContext("2d", { alpha: false });
const sequence = document.querySelector(".hero-sequence");
const heroCopy = document.querySelector(".hero-copy");
const progressBar = document.querySelector("#scroll-progress");

const frames = new Array(FRAME_COUNT);
const requestedFrames = new Set();
const imageSize = { width: 1280, height: 720 };

let targetFrame = 0;
let displayFrame = 0;
let lastRenderedFrame = -1;
let viewportWidth = 0;
let viewportHeight = 0;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function loadFrame(index) {
  const safeIndex = clamp(index, 0, FRAME_COUNT - 1);

  if (frames[safeIndex] || requestedFrames.has(safeIndex)) {
    return frames[safeIndex];
  }

  requestedFrames.add(safeIndex);
  const image = new Image();
  image.decoding = "async";
  image.src = FRAME_PATH(safeIndex);
  image.onload = () => {
    frames[safeIndex] = image;
    if (safeIndex === Math.round(displayFrame)) {
      drawFrame(safeIndex);
    }
  };

  return image;
}

function preloadAround(index) {
  const rounded = Math.round(index);
  const radius = window.innerWidth < 720 ? 8 : 16;

  for (let offset = -radius; offset <= radius; offset += 1) {
    loadFrame(rounded + offset);
  }

  for (let initial = 0; initial < 22; initial += 1) {
    loadFrame(initial);
  }
}

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  viewportWidth = Math.max(1, Math.round(rect.width));
  viewportHeight = Math.max(1, Math.round(rect.height));
  canvas.width = Math.floor(viewportWidth * pixelRatio);
  canvas.height = Math.floor(viewportHeight * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  drawFrame(Math.round(displayFrame), true);
}

function drawFrame(index, force = false) {
  const safeIndex = clamp(index, 0, FRAME_COUNT - 1);
  const image = frames[safeIndex];

  if (!image || (!force && safeIndex === lastRenderedFrame)) {
    return;
  }

  const canvasRatio = viewportWidth / viewportHeight;
  const imageRatio = imageSize.width / imageSize.height;
  let drawWidth = viewportWidth;
  let drawHeight = viewportHeight;
  let drawX = 0;
  let drawY = 0;

  if (canvasRatio > imageRatio) {
    drawHeight = viewportWidth / imageRatio;
    drawY = (viewportHeight - drawHeight) / 2;
  } else {
    drawWidth = viewportHeight * imageRatio;
    drawX = (viewportWidth - drawWidth) / 2;
  }

  context.clearRect(0, 0, viewportWidth, viewportHeight);
  context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  lastRenderedFrame = safeIndex;
}

function updateScrollState() {
  const rect = sequence.getBoundingClientRect();
  const scrollable = sequence.offsetHeight - window.innerHeight;
  const progress = clamp(-rect.top / scrollable, 0, 1);

  targetFrame = progress * (FRAME_COUNT - 1);
  progressBar.style.transform = `scaleX(${progress})`;

  const copyOpacity = clamp(1 - progress * 2.8, 0, 1);
  heroCopy.style.opacity = copyOpacity;
  heroCopy.style.transform = `translateY(${progress * -34}px)`;

  preloadAround(targetFrame);
}

function animate() {
  displayFrame += (targetFrame - displayFrame) * 0.22;

  if (Math.abs(targetFrame - displayFrame) < 0.04) {
    displayFrame = targetFrame;
  }

  drawFrame(Math.round(displayFrame));
  requestAnimationFrame(animate);
}

function init() {
  loadFrame(0);
  loadFrame(1);
  resizeCanvas();
  updateScrollState();
  animate();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  updateScrollState();
});

window.addEventListener("scroll", updateScrollState, { passive: true });

init();
