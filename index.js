// 1-masala 
function longestPalindromicSubstring(s) {
  let res = "";

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > res.length) {
        res = s.slice(l, r + 1);
      }
      l--;
      r++;
    }
  }
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1); 
  }
  return res;
}

// 2-masala 
function rotateArray(arr, k) {
  k = k % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}

// 3-masala
function twoSum(arr, target) {
  let map = {};
  for (let i = 0; i < arr.length; i++) {
    let diff = target - arr[i];
    if (map[diff] !== undefined) {
      return [map[diff], i];
    }

    map[arr[i]] = i;
  }
}

// 4-masala 
function checkSum(arr, n) {
  let sum = arr.reduce((a, b) => a + b, 0);
  return sum === n;
}

console.log(checkSum([2, 4, 1], 7)); 
console.log(checkSum([2, 4, 2], 7)); 
// 5-masala 
function arrayDiff(arr1, arr2) {
  return [
    ...arr1.filter(x => !arr2.includes(x)),
    ...arr2.filter(x => !arr1.includes(x))
  ];
}

// 6-masala 
function mostFrequentElement(arr) {
  let count = {};
  let max = 0;
  let res;
  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;

    if (count[num] > max) {
      max = count[num];
      res = num;
    }
  }
  return res;
}

// 7-masala 
function incrementDigits(str) {
  let res = "";
  for (let ch of str) {
    if (!isNaN(ch) && ch !== " ") {
      res += (Number(ch) + 1);
    } else {
      res += ch;
    }
  }
  return res;
}

// 8-masala 
function longestIncreasingSubarray(arr) {
  let maxArr = [];
  let curr = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      curr.push(arr[i]);
    } else {
      if (curr.length > maxArr.length) {
        maxArr = curr;
      }
      curr = [arr[i]];
    }
  }
  if (curr.length > maxArr.length) {
    maxArr = curr;
  }
  return maxArr;
}

// 9-masala 
function countOccurrences(arr) {
  let res = {};
  for (let num of arr) {
    res[num] = (res[num] || 0) + 1;
  }

  return res;
}


// 10-masala 
function matrixSum(matrix) {
  let sum = 0;
  for (let row of matrix) {
    for (let num of row) {
      sum += num;
    }
  }

  return sum;
}
