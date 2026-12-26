import test from "node:test";
import assert from "node:assert/strict";
import { getMotionState, watchMotion } from "../lib/motion-preference.ts";

test("o movimento segue somente a preferência do sistema, inclusive com a página aberta", () => {
  const media = new EventTarget();
  media.matches = false;
  globalThis.matchMedia = () => media;
  globalThis.window = new EventTarget();
  // Escolha salva pelo antigo botão "Pausar animações": sem o botão, não pode continuar valendo.
  globalThis.localStorage = { getItem: () => "reduced", setItem() {} };

  const states = [];
  const unsubscribe = watchMotion(({ enabled }) => states.push(enabled));
  assert.deepEqual(states, [true]);
  for (const reduced of [true, false]) {
    media.matches = reduced;
    media.dispatchEvent(new Event("change"));
  }
  assert.deepEqual(states, [true, false, true]);

  unsubscribe();
  media.matches = true;
  media.dispatchEvent(new Event("change"));
  assert.equal(states.length, 3, "componentes desmontados não devem continuar recebendo eventos");
  assert.equal(getMotionState().enabled, false);
  delete globalThis.matchMedia;
  assert.equal(getMotionState().enabled, true, "sem matchMedia, o padrão é com movimento");
  delete globalThis.window;
  delete globalThis.localStorage;
});
