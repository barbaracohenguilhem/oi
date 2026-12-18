const mug = document.querySelector("#mug");
const floatLayer = document.querySelector("#float");
const status = document.querySelector("#status");

const seats = [
  [32, 18],
  [54, 8],
  [70, 26],
  [40, 34],
  [62, 40],
  [28, 46],
];

const words = ["One", "Two", "Three", "Four", "Five", "Six"];

const state = {
  mallows: 0,
  cream: false,
  cinnamon: false,
  cane: false,
};

function describe() {
  const bare = !state.mallows && !state.cream && !state.cinnamon && !state.cane;
  if (bare) {
    status.textContent = "Plain cocoa. It could use a marshmallow.";
    return;
  }

  const parts = [];
  if (state.mallows) {
    const word = words[state.mallows - 1];
    parts.push(state.mallows === 1 ? `${word} marshmallow` : `${word} marshmallows`);
  }
  if (state.cream) parts.push("a cloud of cream");
  if (state.cinnamon) parts.push("cinnamon dust");
  if (state.cane) parts.push("a candy cane to stir");

  const line = parts.join(", ");
  status.textContent = `${line.charAt(0).toUpperCase()}${line.slice(1)}.`;
}

function addMallow() {
  if (state.mallows >= seats.length) {
    status.textContent = "The cup is full of marshmallows.";
    mug.classList.remove("full");
    void mug.offsetWidth;
    mug.classList.add("full");
    return;
  }

  const [x, y] = seats[state.mallows];
  const el = document.createElement("span");
  el.className = "mallow";
  el.style.setProperty("--s", (0.86 + (state.mallows % 3) * 0.1).toFixed(2));
  el.style.left = `${x}%`;
  el.style.top = "-48%";
  floatLayer.append(el);
  requestAnimationFrame(() => {
    el.style.top = `${y}%`;
  });

  state.mallows += 1;
  mug.classList.remove("rippled");
  void mug.offsetWidth;
  mug.classList.add("rippled");
  describe();
}

function toggle(kind, button) {
  state[kind] = !state[kind];
  const className = kind === "cream" ? "has-cream" : kind === "cinnamon" ? "has-cinnamon" : "has-cane";
  mug.classList.toggle(className, state[kind]);
  button.setAttribute("aria-pressed", String(state[kind]));
  describe();
}

function emptyCup() {
  state.mallows = 0;
  state.cream = false;
  state.cinnamon = false;
  state.cane = false;
  floatLayer.replaceChildren();
  mug.classList.remove("has-cream", "has-cinnamon", "has-cane", "rippled", "full");
  document.querySelectorAll(".tray button[aria-pressed]").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });
  describe();
}

document.querySelector(".tray").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const kind = button.dataset.add;
  if (kind === "mallow") addMallow();
  if (kind === "cream" || kind === "cinnamon" || kind === "cane") toggle(kind, button);
  if (kind === "clear") emptyCup();
});
