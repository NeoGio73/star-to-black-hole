// Sound, made in the browser with the Web Audio API. Filled in at step P3.
export function createSound() {
  return {
    on: false, ready: false,
    async enable() { this.ready = true; return true; },
    update() {}, beat() {}, hold() {}, right() {}, wrong() {}, reveal() {},
  };
}
