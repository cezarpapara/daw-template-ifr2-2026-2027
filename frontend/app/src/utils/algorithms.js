// Helper de comparare: returneaza < 0 daca a < b, 0 daca a == b, > 0 daca a > b
function compareValues(a, b) {
  if (typeof a === 'string' && typeof b === 'string') {
    return a.localeCompare(b, 'ro', { sensitivity: 'base' });
  }
  return a - b;
}


// 1. ALGORITMI DE SORTARE (8 algoritmi)

//Selection Sort
export function selectionSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      if (compareValues(getKey(arr[j]), getKey(arr[minIdx])) < 0) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
    }
  }

  return { name: 'Selection Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Insertion Sort
export function insertionSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  for (let i = 1; i < arr.length; i++) {
    const keyItem = arr[i];
    const keyVal = getKey(keyItem);
    let j = i - 1;
    while (j >= 0) {
      comparisons++;
      if (compareValues(getKey(arr[j]), keyVal) > 0) {
        arr[j + 1] = arr[j];
        swaps++;
        j--;
      } else {
        break;
      }
    }
    arr[j + 1] = keyItem;
  }

  return { name: 'Insertion Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Merge Sort
export function mergeSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  function merge(left, right) {
    const result = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
      comparisons++;
      if (compareValues(getKey(left[i]), getKey(right[j])) <= 0) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
      swaps++;
    }
    while (i < left.length) {
      result.push(left[i++]);
      swaps++;
    }
    while (j < right.length) {
      result.push(right[j++]);
      swaps++;
    }
    return result;
  }

  function sort(sub) {
    if (sub.length <= 1) return sub;
    const mid = Math.floor(sub.length / 2);
    return merge(sort(sub.slice(0, mid)), sort(sub.slice(mid)));
  }

  const sorted = sort(arr);
  return { name: 'Merge Sort', sorted, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Merge Sort
export function quickSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  function partition(low, high) {
    const pivotVal = getKey(arr[high]);
    let i = low - 1;
    for (let j = low; j < high; j++) {
      comparisons++;
      if (compareValues(getKey(arr[j]), pivotVal) <= 0) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
        }
      }
    }
    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swaps++;
    }
    return i + 1;
  }

  function sort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    }
  }

  if (arr.length > 1) sort(0, arr.length - 1);
  return { name: 'Quick Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Heap Sort
export function heapSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();
  const n = arr.length;

  function heapify(size, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < size) {
      comparisons++;
      if (compareValues(getKey(arr[left]), getKey(arr[largest])) > 0) largest = left;
    }
    if (right < size) {
      comparisons++;
      if (compareValues(getKey(arr[right]), getKey(arr[largest])) > 0) largest = right;
    }
    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      swaps++;
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swaps++;
    heapify(i, 0);
  }

  return { name: 'Heap Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Counting Sort
export function countingSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  if (arr.length === 0) {
    return { name: 'Counting Sort', sorted: [], comparisons: 0, swaps: 0, timeMs: '0.000' };
  }

  const keys = arr.map((item) => getKey(item));
  if (typeof keys[0] !== 'number') {
    return {
      name: 'Counting Sort',
      sorted: arr,
      comparisons: 0,
      swaps: 0,
      timeMs: '0.000',
      note: 'Necesită cheie numerică (ex. An lansare sau Notă)',
    };
  }

  const intKeys = keys.map((k) => Math.round(k));
  const min = Math.min(...intKeys);
  const max = Math.max(...intKeys);

  if (max - min > 100000) {
    return {
      name: 'Counting Sort',
      sorted: arr,
      comparisons: 0,
      swaps: 0,
      timeMs: '0.000',
      note: 'Interval prea mare pentru Counting Sort',
    };
  }

  const buckets = Array.from({ length: max - min + 1 }, () => []);
  for (let i = 0; i < arr.length; i++) {
    buckets[intKeys[i] - min].push(arr[i]);
  }

  const sorted = [];
  for (let i = 0; i < buckets.length; i++) {
    for (const item of buckets[i]) {
      sorted.push(item);
      swaps++;
    }
  }

  return { name: 'Counting Sort (non-comparativ)', sorted, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Shell Sort
export function shellSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();
  const n = arr.length;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      const tempVal = getKey(temp);
      let j = i;
      while (j >= gap) {
        comparisons++;
        if (compareValues(getKey(arr[j - gap]), tempVal) > 0) {
          arr[j] = arr[j - gap];
          swaps++;
          j -= gap;
        } else {
          break;
        }
      }
      arr[j] = temp;
    }
  }

  return { name: 'Shell Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}
//Cocktail Shaker Sort
export function cocktailSort(input, getKey = (x) => x) {
  const arr = [...input];
  let comparisons = 0;
  let swaps = 0;
  const t0 = performance.now();

  let swapped = true;
  let start = 0;
  let end = arr.length - 1;

  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      comparisons++;
      if (compareValues(getKey(arr[i]), getKey(arr[i + 1])) > 0) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swaps++;
        swapped = true;
      }
    }
    if (!swapped) break;
    swapped = false;
    end--;

    for (let i = end - 1; i >= start; i--) {
      comparisons++;
      if (compareValues(getKey(arr[i]), getKey(arr[i + 1])) > 0) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swaps++;
        swapped = true;
      }
    }
    start++;
  }

  return { name: 'Cocktail Shaker Sort', sorted: arr, comparisons, swaps, timeMs: (performance.now() - t0).toFixed(3) };
}

export const ALL_SORT_ALGORITHMS = [
  { id: 'selection', fn: selectionSort },
  { id: 'insertion', fn: insertionSort },
  { id: 'merge', fn: mergeSort },
  { id: 'quick', fn: quickSort },
  { id: 'heap', fn: heapSort },
  { id: 'counting', fn: countingSort },
  { id: 'shell', fn: shellSort },
  { id: 'cocktail', fn: cocktailSort },
];


// 2. ALGORITMI DE CAUTARE (3 algoritmi)

//Sequential Search
export function sequentialSearch(arr, target, getKey = (x) => x) {
  let comparisons = 0;
  let index = -1;

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    if (compareValues(getKey(arr[i]), target) === 0) {
      index = i;
      break;
    }
  }

  return {
    name: 'Căutare Secvențială',
    found: index !== -1,
    index,
    matchedItem: index !== -1 ? arr[index] : null,
    comparisons,
    note: 'Caută direct în ordinea din catalog (nesortat)',
  };
}
//binary Search
export function binarySearch(sortedArr, target, getKey = (x) => x) {
  let comparisons = 0;
  let low = 0;
  let high = sortedArr.length - 1;
  let index = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const cmp = compareValues(getKey(sortedArr[mid]), target);
    comparisons++;
    if (cmp === 0) {
      index = mid;
      break;
    }
    comparisons++;
    if (cmp < 0) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return {
    name: 'Căutare Binară',
    found: index !== -1,
    index,
    matchedItem: index !== -1 ? sortedArr[index] : null,
    comparisons,
    note: 'Împarte catalogul sortat în jumătăți la fiecare pas',
  };
}
//interpolation Search
export function interpolationSearch(sortedArr, target, getKey = (x) => x) {
  let comparisons = 0;
  let low = 0;
  let high = sortedArr.length - 1;
  let index = -1;

  if (sortedArr.length > 0 && typeof getKey(sortedArr[0]) !== 'number') {
    return {
      name: 'Căutare prin Interpolare',
      found: false,
      index: -1,
      matchedItem: null,
      comparisons: 0,
      note: 'Necesită criteriu numeric (ex. An lansare)',
    };
  }

  while (
    low <= high &&
    target >= getKey(sortedArr[low]) &&
    target <= getKey(sortedArr[high])
  ) {
    if (low === high) {
      comparisons++;
      if (getKey(sortedArr[low]) === target) index = low;
      break;
    }

    const lowVal = getKey(sortedArr[low]);
    const highVal = getKey(sortedArr[high]);
    if (highVal === lowVal) {
      comparisons++;
      if (lowVal === target) index = low;
      break;
    }

    const pos = low + Math.floor(((target - lowVal) * (high - low)) / (highVal - lowVal));
    const posVal = getKey(sortedArr[pos]);

    comparisons++;
    if (posVal === target) {
      index = pos;
      break;
    }
    comparisons++;
    if (posVal < target) {
      low = pos + 1;
    } else {
      high = pos - 1;
    }
  }

  return {
    name: 'Căutare prin Interpolare',
    found: index !== -1,
    index,
    matchedItem: index !== -1 ? sortedArr[index] : null,
    comparisons,
    note: 'Estimează poziția exactă în catalog după valoare',
  };
}


// 3. PROBLEMA RUCSACULUI (Maraton CineLog)

//Knapsack Problem Solver
export function solveKnapsack(items, capacity) {
  const n = items.length;
  let comparisons = 0;
  let tableUpdates = 0;

  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const { weight, value } = items[i - 1];
    for (let w = 0; w <= capacity; w++) {
      comparisons++;
      if (weight <= w) {
        const includeVal = value + dp[i - 1][w - weight];
        const excludeVal = dp[i - 1][w];
        comparisons++;
        dp[i][w] = Math.max(includeVal, excludeVal);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
      tableUpdates++;
    }
  }

  const selectedItems = [];
  let res = dp[n][capacity];
  let w = capacity;

  for (let i = n; i > 0 && res > 0; i--) {
    comparisons++;
    if (res !== dp[i - 1][w]) {
      selectedItems.push(items[i - 1]);
      res -= items[i - 1].value;
      w -= items[i - 1].weight;
    }
  }

  selectedItems.reverse();
  const totalWeight = selectedItems.reduce((acc, item) => acc + item.weight, 0);

  return {
    maxValue: dp[n][capacity],
    totalWeight,
    selectedItems,
    comparisons,
    tableUpdates,
  };
}