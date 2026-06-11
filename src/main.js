import { REGISTRY, CATEGORIES } from './algorithms/index.js';
import { shuffle } from './utils.js';

const PLAY_BASE_DELAY_MS = 1600;

const ui = {
  stage:      document.getElementById('array'),
  status:     document.getElementById('status'),
  code:       document.getElementById('code'),
  progress:   document.getElementById('progress'),
  algoName:   document.getElementById('algo-name'),
  timeBadge:  document.getElementById('time-badge'),
  spaceBadge: document.getElementById('space-badge'),
  desc:       document.getElementById('desc'),
  legend:     document.getElementById('legend'),
  algoBar:    document.getElementById('algo-bar'),
  catTabs:    document.getElementById('cat-tabs'),
  speed:      document.getElementById('speed'),
  paramCtrl:  document.getElementById('param-ctrl'),
  paramLabel: document.getElementById('param-label'),
  paramInput: document.getElementById('param-input'),
  btnPlay:    document.getElementById('btnPlay'),
  btnStep:    document.getElementById('btnStep'),
  btnBack:    document.getElementById('btnBack'),
  btnReset:   document.getElementById('btnReset'),
  btnRandom:  document.getElementById('btnRandom'),
  btnParam:   document.getElementById('btnParam'),
};

let steps        = [];
let idx          = 0;
let playing      = false;
let timer        = null;
let workingInput = [];      // mutable copy of currentAlgo.sampleInput (Shuffle reshuffles it)
let currentAlgo  = null;
let codeLineEls  = [];      // cached .code-line elements, rebuilt per algorithm

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildCodeBlock() {
  ui.code.innerHTML = currentAlgo.code.map((line, i) =>
    `<div class="code-line">
      <span class="ln">${i + 1}</span>
      <span class="code">${esc(line)}</span>
    </div>`
  ).join('');
  codeLineEls = [...ui.code.querySelectorAll('.code-line')];
}

function render(step) {
  currentAlgo.render(ui.stage, step);

  ui.status.textContent = step.status;
  codeLineEls.forEach((lineEl, i) => lineEl.classList.toggle('active', i + 1 === step.line));

  ui.progress.textContent = `Step ${idx + 1} / ${steps.length}`;
  ui.btnBack.disabled = idx === 0;
  ui.btnStep.disabled = idx >= steps.length - 1;
}

function delay() {
  return Math.round(PLAY_BASE_DELAY_MS / +ui.speed.value);
}

function stopPlay() {
  clearTimeout(timer);
  playing = false;
  ui.btnPlay.textContent = '▶ Play';
}

function tick() {
  if (!playing) return;
  if (idx >= steps.length - 1) { stopPlay(); return; }
  idx++;
  render(steps[idx]);
  timer = setTimeout(tick, delay());
}

function paramValue() {
  if (!currentAlgo.param) return undefined;
  const { value, min, max } = currentAlgo.param;
  const typed = parseInt(ui.paramInput.value, 10);
  const clamped = Number.isNaN(typed) ? value : Math.min(max, Math.max(min, typed));
  ui.paramInput.value = clamped;
  return clamped;
}

function regenerate() {
  steps = currentAlgo.generateSteps(workingInput, paramValue());
  idx = 0;
  render(steps[0]);
}

function loadAlgo(id) {
  stopPlay();
  currentAlgo = REGISTRY.find(a => a.id === id);

  ui.algoName.textContent   = currentAlgo.name;
  ui.timeBadge.textContent  = currentAlgo.time;
  ui.spaceBadge.textContent = currentAlgo.space;
  ui.desc.textContent       = currentAlgo.desc;

  ui.legend.innerHTML = currentAlgo.legend.map(l =>
    `<div class="leg">
       <div class="leg-dot" style="border-color:var(--${l.cls})"></div>
       ${l.label}
     </div>`
  ).join('');

  document.querySelectorAll('.algo-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.algo === id);
  });

  ui.stage.innerHTML = '';
  buildCodeBlock();

  // The algorithm owns its data; the shell just copies it (so Shuffle can mutate freely).
  workingInput = [...currentAlgo.sampleInput];

  // Declarative controls — no category checks.
  if (currentAlgo.param) {
    ui.paramLabel.textContent = currentAlgo.param.label + ':';
    ui.paramInput.value = currentAlgo.param.value;
    ui.paramInput.min   = currentAlgo.param.min;
    ui.paramInput.max   = currentAlgo.param.max;
    ui.paramCtrl.style.display = 'flex';
  } else {
    ui.paramCtrl.style.display = 'none';
  }
  ui.btnRandom.style.display = currentAlgo.canShuffle ? 'inline-block' : 'none';

  regenerate();
}

function loadCat(cat) {
  stopPlay();
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === cat));

  ui.algoBar.innerHTML = '';
  REGISTRY.filter(a => a.category === cat).forEach(algo => {
    const b = document.createElement('button');
    b.className    = 'algo-btn';
    b.dataset.algo = algo.id;
    b.textContent  = algo.name;
    b.onclick      = () => loadAlgo(algo.id);
    ui.algoBar.appendChild(b);
  });

  loadAlgo(REGISTRY.find(a => a.category === cat).id);
}

ui.btnPlay.addEventListener('click', () => {
  if (playing) { stopPlay(); return; }
  if (idx >= steps.length - 1) { idx = 0; }
  playing = true;
  ui.btnPlay.textContent = '⏸ Pause';
  timer = setTimeout(tick, delay());
});
ui.btnStep.addEventListener('click', () => {
  stopPlay();
  if (idx < steps.length - 1) { idx++; render(steps[idx]); }
});
ui.btnBack.addEventListener('click', () => {
  stopPlay();
  if (idx > 0) { idx--; render(steps[idx]); }
});
ui.btnReset.addEventListener('click', () => {
  stopPlay(); idx = 0; render(steps[0]);
});
ui.btnRandom.addEventListener('click', () => {
  stopPlay();
  workingInput = shuffle(workingInput);
  ui.stage.innerHTML = '';
  regenerate();
});
ui.btnParam.addEventListener('click', () => {
  stopPlay();
  regenerate();
});
ui.paramInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') ui.btnParam.click();
});

CATEGORIES.forEach(({ key, label }, i) => {
  const b = document.createElement('button');
  b.className   = 'cat-tab' + (i === 0 ? ' active' : '');
  b.dataset.cat = key;
  b.textContent = label;
  b.addEventListener('click', () => loadCat(key));
  ui.catTabs.appendChild(b);
});

loadCat(CATEGORIES[0].key);
