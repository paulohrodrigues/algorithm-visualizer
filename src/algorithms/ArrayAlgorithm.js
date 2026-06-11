import { Algorithm } from './Algorithm.js';

export class ArrayAlgorithm extends Algorithm {
  sampleInput = [5, 2, 8, 1, 9, 3, 7, 4];

  render(stage, step) {
    stage.className = 'array-stage';
    const size = step.array.length;

    if (stage.children.length !== size) {
      stage.innerHTML = step.array.map((_, index) =>
        `<div class="cell-wrap">
           <div class="cell" id="cell-${index}"></div>
           <div class="cidx">${index}</div>
         </div>`
      ).join('');
    }

    step.array.forEach((value, index) => {
      const cell = stage.querySelector(`#cell-${index}`);
      cell.textContent = value;
      cell.className   = 'cell' + (step.classes[index] ? ' ' + step.classes[index] : '');
    });
  }
}
