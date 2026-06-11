import { Algorithm } from './Algorithm.js';

export class LinearAlgorithm extends Algorithm {
  sampleInput = [5, 2, 8, 1, 9, 3, 7, 4];

  render(stage, step) {
    stage.className = 'linear-stage';

    const cells      = step.cells || [];
    const pointers   = step.pointers || [];
    const showArrows = !!step.arrows;

    if (cells.length === 0 && !step.tail) {
      stage.innerHTML = '<div class="linear-empty">empty</div>';
      return;
    }

    const labelsByIndex = {};
    pointers.forEach(pointer => {
      (labelsByIndex[pointer.index] = labelsByIndex[pointer.index] || []).push(pointer.label);
    });

    let html = '';
    cells.forEach((cell, index) => {
      const labels = (labelsByIndex[index] || []).map(label => `<span class="lptr">${label}</span>`).join('');
      html += `<div class="lcol">
        <div class="lptrs">${labels}</div>
        <div class="lcell ${cell.state || ''}">${cell.value}</div>
        <div class="lidx">${index}</div>
      </div>`;
      if (showArrows && index < cells.length - 1) html += `<div class="larrow">→</div>`;
    });

    if (step.tail) {
      if (showArrows) html += `<div class="larrow">→</div>`;
      html += `<div class="lnull">${step.tail}</div>`;
    }

    stage.innerHTML = html;
  }
}
