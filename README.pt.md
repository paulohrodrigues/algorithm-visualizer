# Algorithm Visualizer

Animações passo a passo de algoritmos clássicos de **ordenação, busca, árvores e estruturas
de dados**, construído com JavaScript puro (ES modules) e servido por Node.js + Express.

Cada algoritmo é uma classe. Ao registrá-lo, sua aba de categoria, seu botão, os badges de
informação, a legenda e a animação aparecem automaticamente — a interface se adapta ao
registro.

## Rodando

```bash
npm install
npm start
```

Abre em `http://localhost:4000/algorithms.html`. Para mudar a porta: `PORT=xxxx npm start`.

Precisa ser servido por HTTP (o código usa ES modules, que os navegadores recusam carregar
de um caminho `file://`), então abra pelo servidor em vez de dar duplo-clique no HTML.

## Algoritmos incluídos

As abas de categoria e os botões são gerados a partir do registro, então esta lista é
exatamente o que existe hoje:

### Ordenação (Sorting)

| Algoritmo      | Tempo        | Espaço    | Ideia |
|----------------|--------------|-----------|-------|
| Bubble Sort    | O(n²)        | O(1)      | Troca pares adjacentes fora de ordem; o maior valor "borbulha" para o fim a cada passada. |
| Selection Sort | O(n²)        | O(1)      | Seleciona o mínimo da parte não ordenada e cresce um prefixo ordenado, posição a posição. |
| Insertion Sort | O(n²)        | O(1)      | Insere cada elemento na posição correta dentro do prefixo já ordenado. |
| Merge Sort     | O(n log n)   | O(n)      | Divide o array ao meio recursivamente e depois intercala as metades ordenadas. |
| Quick Sort     | O(n log n)   | O(log n)  | Particiona em torno de um pivô (≤ à esquerda, > à direita) e recursa em cada lado. |

### Busca (Searching)

| Algoritmo     | Tempo     | Espaço | Ideia |
|---------------|-----------|--------|-------|
| Linear Search | O(n)      | O(1)   | Varre da esquerda para a direita até achar o alvo. Funciona em qualquer array. |
| Binary Search | O(log n)  | O(1)   | Em um array ordenado, reduz o intervalo de busca pela metade a cada passo. |

### Árvores (animadas como uma sequência de inserções)

| Algoritmo       | Tempo     | Espaço | Ideia |
|-----------------|-----------|--------|-------|
| Red-Black Tree  | O(log n)  | O(n)   | BST auto-balanceada mantida em equilíbrio por cores dos nós e rotações (casos 1/2/3). |
| AVL Tree        | O(log n)  | O(n)   | BST balanceada por altura, mantida pelo fator de balanceamento e rotações LL/RR/LR/RL. |

### Estruturas (Structures)

| Estrutura    | Tempo         | Espaço | Ideia |
|--------------|---------------|--------|-------|
| Queue (FIFO) | O(1) por op   | O(n)   | First-In First-Out: enfileira no fim (rear), desenfileira na frente (front). |
| Linked List  | O(n)          | O(n)   | Cadeia de nós que apontam para o próximo; demonstra append e uma busca da cabeça à cauda. |

## Estrutura do projeto

```
algorithms.html       — só a marcação da página (linka o CSS e o src/main.js)
server.js             — servidor de arquivos estáticos com Express
css/
  base.css            — shell, controles, bloco de código, layout
  array.css           — palco e estados das células do formato array
  tree.css            — palco, nós e arestas do formato árvore
  linear.css          — palco linear: células, ponteiros, setas
src/
  main.js             — shell: playback, controles, e o encaixe do registro em abas/botões
  utils.js            — funções utilitárias (buildClasses, sortedRange, shuffle)
  algorithms/
    Algorithm.js        — base abstrata: render + generateSteps + contrato de IO (sampleInput, canShuffle, param)
    ArrayAlgorithm.js   — base dos algoritmos em formato array (implementa render)
    TreeAlgorithm.js    — base dos algoritmos em formato árvore (render em SVG)
    LinearAlgorithm.js  — base das estruturas lineares: fila, lista (células + ponteiros)
    BubbleSort.js  SelectionSort.js  InsertionSort.js  MergeSort.js  QuickSort.js
    LinearSearch.js  BinarySearch.js
    RedBlackTree.js  AVLTree.js
    Queue.js  LinkedList.js
    index.js            — registro (adicione novos algoritmos aqui)
```

## Como as animações funcionam

Essa é a ideia central de todo o projeto, então vale entender antes de adicionar qualquer
coisa.

### 1. O algoritmo pré-computa a animação inteira

**Não existe um loop de animação rodando o algoritmo ao vivo.** Em vez disso, quando um
algoritmo é carregado, o `main.js` chama `algorithm.generateSteps(input)` **uma única vez**.
O algoritmo roda até o fim e, a cada momento interessante — uma comparação, uma troca, uma
rotação, uma inserção — empurra um **snapshot** numa lista. O snapshot descreve o *estado
completo* daquele instante, nunca um delta.

Ou seja, `generateSteps` retorna um array plano `steps = [step0, step1, …, stepN]`, em que
cada `step` é um objeto simples e imutável.

### 2. O player apenas anda um índice

O playback nunca mais toca no algoritmo. O `main.js` mantém um único índice `idx` no array
`steps`, e os controles só o movem:

- **Step →** `idx++`  ·  **← Back** `idx--`  ·  **↺ Reset** `idx = 0`
- **▶ Play** um timer que incrementa `idx` até o último passo (a velocidade controla o atraso)
- cada movimento chama `render(steps[idx])`

Como cada passo é um snapshot completo e autocontido, a navegação é **instantânea e
totalmente reversível**: Back custa o mesmo que Step e o algoritmo nunca é re-executado. O
`render` é sem estado — dado um passo, ele desenha exatamente aquele passo.

### 3. Todo passo carrega campos compartilhados

Seja qual for a forma visual, todo passo inclui:

| Campo    | Significado |
|----------|-------------|
| `status` | a mensagem mostrada abaixo do palco |
| `line`   | a linha (base 1) do pseudocódigo a destacar no bloco de código (`-1` = nenhuma) |
| `done`   | `true` no passo final |

O `main.js` lê esses campos para atualizar a linha de status, destacar a linha ativa do
`code` e atualizar o contador de progresso — de forma idêntica para todo algoritmo.

### 4. A renderização é delegada por forma visual

O `main.js` permanece genérico: cuida do playback, da legenda, dos badges, do bloco de
código e do status, e delega apenas o **palco** (a área de desenho) para
`algorithm.render(stage, step)`.

Algoritmos com a mesma aparência compartilham um renderer por meio de uma classe-base, então
o renderer é escrito uma vez por *forma*, não por algoritmo:

| Classe-base      | Forma visual                          | Palco desenhado como        | Usado por               |
|------------------|---------------------------------------|-----------------------------|-------------------------|
| `ArrayAlgorithm` | uma linha de células                  | células `<div>`             | todas ordenações + buscas |
| `TreeAlgorithm`  | uma árvore de nós                     | SVG inline (círculos + linhas) | Red-Black, AVL       |
| `LinearAlgorithm`| linha de células com ponteiros/setas  | células `<div>` + rótulos   | Queue, Linked List      |

Cada base define `stage.className` e lê os seus próprios campos do passo, descritos a seguir.

### 5. Formato do passo por forma

**Formato array** — `ArrayAlgorithm` — `{ array, classes, status, line, done }`

| Campo     | Tipo       | Significado |
|-----------|------------|-------------|
| `array`   | `number[]` | os valores mostrados nas células neste passo |
| `classes` | `string[]` | um estado CSS por célula: `''`, `key`, `cmp`, `swap`, `sorted`, `pivot`, `min`, `found`, `out`, `dim`, `done` |

**Formato árvore** — `TreeAlgorithm` — `{ nodes, edges, status, line, done }`

| Campo   | Tipo | Significado |
|---------|------|-------------|
| `nodes` | `[{ id, value, color, column, depth, state }]` | `color` é `'red'`/`'black'`; `column` é a coluna horizontal in-order e `depth` o nível (o renderer converte em x/y); `state`: `''`, `cmp`, `new`, `fix` |
| `edges` | `[{ from, to }]` | ids de pai → filho, desenhados como linhas |

**Formato linear** — `LinearAlgorithm` — `{ cells, pointers, arrows, tail?, status, line, done }`

| Campo      | Tipo                      | Significado |
|------------|---------------------------|-------------|
| `cells`    | `[{ value, state }]`      | as caixas da linha; `state`: `''`, `new`, `cmp`, `remove`, `active`, `sorted` |
| `pointers` | `[{ label, index }]`      | rótulos desenhados acima de uma célula, ex: `FRONT`, `REAR`, `HEAD` |
| `arrows`   | `boolean`                 | desenha `→` entre células consecutivas (lista encadeada) |
| `tail`     | `string` (opcional)       | marcador ao final da última célula, ex: `null` |

As cores da legenda mapeiam um nome `cls` para uma variável CSS (`--cmp`, `--swap`, …)
definida nos arquivos CSS, então um item da legenda só precisa de uma variável correspondente.

### 6. Input e controles são declarados, não fixados no shell

O shell nunca usa a categoria para decidir qual dado rodar ou quais controles mostrar. Cada
algoritmo declara isso por conta própria, na base `Algorithm`:

| Propriedade   | Padrão  | Significado |
|---------------|---------|-------------|
| `sampleInput` | `[]`    | o dado que o algoritmo anima. O shell copia e passa para `generateSteps`; é **opaco** para o shell (só o botão Shuffle assume que é um array). As classes-base de cada forma definem padrões sensatos (`ArrayAlgorithm` um array desordenado, `TreeAlgorithm` um crescente, …). |
| `canShuffle`  | `true`  | se o shell mostra o botão **Shuffle**, que re-embaralha `sampleInput` e regenera. As buscas usam `false` (o array precisa permanecer ordenado). |
| `param`       | `null`  | um escalar interativo opcional `{ label, value, min, max }`. Se presente, o shell mostra uma caixa numérica rotulada e passa o valor para `generateSteps(input, value)`. As buscas usam isso para o alvo. |

Ou seja, `category` serve **só** para agrupar algoritmos numa aba (`categoryLabel` é o texto
da aba). Não carrega comportamento. Uma categoria totalmente nova — digamos **criptografia**
— funciona sem nenhuma mudança no shell: dê à classe seu `category`/`categoryLabel`, um
`sampleInput` no formato que o seu `generateSteps` entende (um número para fatorar, uma
string curta para codificar…), um renderer (estendendo `Algorithm` ou uma base de forma),
opcionalmente um `param` (ex: uma chave) e `canShuffle = false`, e registre. A aba, o botão,
os badges, a legenda, os controles e a animação aparecem sozinhos.

## Adicionando um novo algoritmo

### 1. Crie a classe

Crie `src/algorithms/SeuAlgoritmo.js` estendendo a base da sua forma visual. Para um
algoritmo em formato array, é `ArrayAlgorithm` (a renderização é herdada):

```js
import { ArrayAlgorithm } from './ArrayAlgorithm.js';
import { buildClasses, sortedRange } from '../utils.js';

export class HeapSort extends ArrayAlgorithm {
  id            = 'heap';
  name          = 'Heap Sort';
  category      = 'sort';       // agrupa este algoritmo na aba de ordenação
  categoryLabel = 'Ordenação';  // nome da aba (usado apenas quando a categoria é nova)
  time          = 'O(n log n)';
  space         = 'O(1)';
  desc          = 'Constrói um max-heap e extrai o máximo repetidamente.';
  // sampleInput / canShuffle são herdados de ArrayAlgorithm; sobrescreva só se precisar.
  legend        = [
    { cls: 'key',    label: 'raiz'      },
    { cls: 'swap',   label: 'trocando'  },
    { cls: 'sorted', label: 'ordenado'  },
  ];
  code = [
    'def heap_sort(a):',
    '    build_max_heap(a)',
    '    for i in range(len(a) - 1, 0, -1):',
    '        a[0], a[i] = a[i], a[0]',
    '        heapify(a, 0, i)',
  ];

  generateSteps(input) {
    const values = [...input], size = values.length, steps = [];
    // rode o algoritmo, empurrando um snapshot por momento interessante
    // (veja "Formato do passo por forma" acima para o formato array)
    return steps;
  }
}
```

Para construir o array `classes`, o `utils.js` oferece:

```js
buildClasses(size, { [i]: 'key', [j]: 'cmp' })  // array de `size` classes, o restante fica ''
sortedRange(low, high)                           // { low: 'sorted', ..., high: 'sorted' }
```

### 2. Registre o algoritmo

Em `src/algorithms/index.js`, adicione um import e uma entrada no `REGISTRY`:

```js
import { HeapSort } from './HeapSort.js';

export const REGISTRY = [
  // ... algoritmos existentes
  new HeapSort(),
];
```

Pronto. A aba de categoria e o botão do algoritmo aparecem automaticamente — nenhuma outra alteração é necessária.

### Adicionando uma nova categoria

Defina um valor de `category` que ainda não existe (ex: `'graph'` ou `'crypto'`) e coloque
em `categoryLabel` o nome que deve aparecer na aba (ex: `'Grafos'`, `'Criptografia'`). A aba
é criada automaticamente, na ordem em que os algoritmos são registrados. Categoria é apenas
uma chave de agrupamento — o shell não tem lógica por categoria, então a categoria nova não
precisa de mais nada (veja *Input e controles são declarados, não fixados no shell* acima
para como uma categoria não-array fornece seus próprios dados e controles).

### Adicionando uma nova forma visual (ex: grafos)

Quando o novo algoritmo não puder ser desenhado por uma forma existente, crie uma nova
classe-base ao lado de `ArrayAlgorithm.js` — por exemplo `GraphAlgorithm.js` — que estenda
`Algorithm`, implemente o seu próprio `render(stage, step)`, defina `stage.className` e leia
os seus próprios campos do passo. Adicione um `css/graph.css` correspondente e linke-o no
`algorithms.html`. Os algoritmos dessa forma então estendem `GraphAlgorithm`. O shell
(`main.js`) e o registro não são tocados.

`TreeAlgorithm` + `RedBlackTree` (renderizados em SVG, categoria `tree`) são um exemplo
concreto disso: adicionaram uma forma visual inteira nova sem mexer no shell.
