export class Algorithm {
  // ── What the shell needs to know about this algorithm's input/UI ──
  // The shell never branches on category; it only reads these.

  // The data this algorithm animates. The shell passes it to generateSteps
  // and treats it as opaque — only the Shuffle button assumes it is an array.
  sampleInput = [];

  // Whether the shell shows a "Shuffle" button that reshuffles sampleInput.
  canShuffle = true;

  // Optional interactive scalar fed to generateSteps as the 2nd argument.
  // Shape: { label: string, value: number, min: number, max: number }.
  param = null;

  render(_stage, _step) {
    throw new Error(`${this.constructor.name} must implement render`);
  }

  generateSteps(_input, _param) {
    throw new Error(`${this.constructor.name} must implement generateSteps`);
  }
}
