export function buildClasses(size, classByIndex = {}) {
  return Array.from({ length: size }, (_, index) => classByIndex[index] ?? '');
}

export function sortedRange(low, high) {
  const classByIndex = {};
  for (let index = low; index <= high; index++) classByIndex[index] = 'sorted';
  return classByIndex;
}

export function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
