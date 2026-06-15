// set

function check(arr, k) {
  const seen = new Set();
  for (const num of arr) {
    if (seen.has(k - num)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}

// brute force

function check1(arr, k) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === k) {
        return true;
      }
    }
  }
  return false;
}

// Двойной указатель

function check2(arr, k) {
  arr.sort((a, b) => a - b); // Сортируем
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === k) {
      return true;
    } else if (sum < k) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}

// hash map

function check3(arr, k) {
  const seen = {};
  for (const num of arr) {
    const complement = k - num;
    if (seen[complement]) {
      return true;
    }
    seen[num] = true;
  }
  return false;
}

console.log(check2([10, 15, 3, 7], 17)); // true (10 + 7)
console.log(check2([10, 15, 3, 7], 20)); // false
