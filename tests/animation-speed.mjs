import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import pix from "pix-icons-lib";

const { Icon, iconRegistry, selectArtwork } = pix;

// Run after compiling the workspace package.
function icon(name, speed, animated = true) {
  return render(createElement(Icon, { name, speed, animated }));
}

const cat = "avatar-pet-startled-cat";
assert.match(icon(cat, 2), /pixPetTurn 1450ms/);
assert.match(icon(cat, 0.5), /pixPetTurn 5800ms/);
assert.match(icon(cat, 1), /pixPetTurn 2900ms/);
for (const speed of [0, -1, NaN, Infinity]) assert.equal(icon(cat, speed), icon(cat, 1));
assert.equal(icon(cat, 2, false), icon(cat, 1, false));
assert.match(icon("planet-earth", 2), /dur="4s"/);
assert.match(icon("avatar-animal-cat", 2), /--pix-speed:2/);

let checked = 0;
for (const item of iconRegistry) {
  for (const variant of ["mono", "solid", "color"]) {
    if (variant === "solid" && !item.solidSvg) continue;
    if (variant === "color" && !item.colorSvg) continue;
    const still = selectArtwork(item, variant, false);
    const moving = selectArtwork(item, variant, true);
    const fast = selectArtwork(item, variant, true, 2);
    assert.equal(selectArtwork(item, variant, false, 2), still);
    assert.equal(selectArtwork(item, variant, true, 1), moving);
    if (moving === still) {
      assert.equal(fast, still);
      continue;
    }
    assert.ok(render(fast) !== render(moving), item.id + " " + variant);
    checked++;
  }
}
console.log(checked, "animated variants checked");
