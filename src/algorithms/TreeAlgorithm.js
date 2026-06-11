import { Algorithm } from './Algorithm.js';

const COLUMN_GAP = 56;
const LEVEL_GAP  = 64;
const RADIUS     = 18;
const PADDING    = 30;

export class TreeAlgorithm extends Algorithm {
  sampleInput = [1, 3, 7, 6, 4, 5, 2];   // chosen to exercise all rotation cases (LL/RR/LR/RL)

  render(stage, step) {
    stage.className = 'tree-stage';

    const { nodes = [], edges = [] } = step;
    if (nodes.length === 0) {
      stage.innerHTML = '<div class="tree-empty">empty tree</div>';
      return;
    }

    const maxColumn = Math.max(...nodes.map(node => node.column));
    const maxDepth  = Math.max(...nodes.map(node => node.depth));
    const width  = maxColumn * COLUMN_GAP + PADDING * 2;
    const height = maxDepth  * LEVEL_GAP  + PADDING * 2;

    const positions = {};
    nodes.forEach(node => {
      positions[node.id] = {
        x: PADDING + node.column * COLUMN_GAP,
        y: PADDING + node.depth * LEVEL_GAP,
      };
    });

    const edgeSvg = edges.map(edge => {
      const fromPos = positions[edge.from];
      const toPos   = positions[edge.to];
      return `<line x1="${fromPos.x}" y1="${fromPos.y}" x2="${toPos.x}" y2="${toPos.y}" class="tree-edge"/>`;
    }).join('');

    const nodeSvg = nodes.map(node => {
      const point = positions[node.id];
      const className = `tree-node ${node.color}${node.state ? ' ' + node.state : ''}`;
      return `<g class="${className}">
        <circle cx="${point.x}" cy="${point.y}" r="${RADIUS}"/>
        <text x="${point.x}" y="${point.y}" dy="0.35em" text-anchor="middle">${node.value}</text>
      </g>`;
    }).join('');

    stage.innerHTML =
      `<svg class="tree-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${edgeSvg}${nodeSvg}</svg>`;
  }
}
