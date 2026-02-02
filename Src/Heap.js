class MaxHeap {
  #data;
  constructor() {
    this.#data = [];
  }

  insert(val) {
    this.#data.push(val);
    this.#heapifyUp(this.#data.length - 1);
  }

  #heapifyUp(index) {
    let childIndex = index;

    while (childIndex > 0) {
      let parentIndex = Math.floor((childIndex - 1) / 2);
      if (this.#data[childIndex] <= this.#data[parentIndex]) break;
      [this.#data[childIndex], this.#data[parentIndex]] = [
        this.#data[parentIndex],
        this.#data[childIndex],
      ];

      childIndex = parentIndex;
    }
  }

  #heapifyDown(index) {
    let left = index * 2 + 1;
    let right = index * 2 + 2;
    let maxOne = index;

    if (left < this.#data.length && this.#data[left] > this.#data[maxOne])
      maxOne = left;
    if (right < this.#data.length && this.#data[right] > this.#data[maxOne])
      maxOne = right;

    if (index !== maxOne) {
      [this.#data[index], this.#data[maxOne]] = [
        this.#data[maxOne],
        this.#data[index],
      ];
      this.#heapifyDown(maxOne);
    }
  }

  extract() {
    if (this.#data.length === 0) return undefined;
    if (this.#data.length === 1) return this.#data.pop();

    [this.#data[0], this.#data[this.#data.length - 1]] = [
      this.#data[this.#data.length - 1],
      this.#data[0],
    ];
    const maxVal = this.#data.pop();
    this.#heapifyDown(0);
    return maxVal;
  }

  size() {
    return this.#data.length;
  }

  isEmpty() {
    return this.#data.length === 0;
  }

  clear() {
    this.#data = [];
  }

  toArray() {
    return [...this.#data];
  }
  buildHeap(arr) {
    this.#data = [...arr];
    for (let index = Math.floor((arr.length - 2) / 2); index >= 0; index--) {
      this.#heapifyDown(index);
    }
    return;
  }
  replaceTop(value) {
    this.#data[0] = value;
    this.#heapifyDown(0);
  }
  removeAt(index) {
    if (index < 0 || index >= this.#data.length) return;
    this.#data[index] = this.#data[this.#data.length - 1];
    this.#data.pop();
    this.#heapifyDown(index);
    return;
  }
  updateKey(index, value) {
    if (index < 0 || index > this.#data.length) return;
    this.#data[index] = value;
    this.#heapifyDown(index);
    return;
  }
  contains(value) {
    for (let i of this.#data) {
      if (value == i) return true;
    }
    return false;
  }
  peekTopK(k) {
    let temp = new MaxHeap();
      temp.buildHeap([...this.#data])
    let array = [];
    let time = k;
    while (time> 0) {
      array.push(temp.extract());
      time--;
    }
    return array;
  }
  peek() {
    return this.#data[0] ?? null;
  }
}
