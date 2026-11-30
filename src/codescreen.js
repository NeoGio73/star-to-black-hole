// The completion code. Filled in at step P2; for now it only notes a finished star.
export function createCode() {
  return {
    note(run, finished) {
      const el = document.getElementById('finish-note');
      if (el) el.textContent = finished ? 'This star is finished in this mode.' : '';
    },
  };
}
