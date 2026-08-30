//   @param {string} str
//   @return {string}

function reverseString(str) {
  return str.split("").reverse().join("");
}

// console.log(reverseString("hello"));

function findMax(nums) {
  let max = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }

  return max;
}

// console.log(findMax([3, 7, 2, 9, 5]));

function isPalindrome(str) {
  return str === str.split("").reverse().join("");
}

// console.log(isPalindrome("racecar"));

function sumArray(nums) {
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }

  return sum;
}

// console.log(sumArray([10, 20, 30, 40]));

function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }

  return count;
}

// console.log(countVowels("javascript"));

function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

// console.log(twoSum([2, 7, 11, 15], 9));

function flattenArray(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result = result.concat(flattenArray(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

// console.log(flattenArray([1, [2, [3, 4], 5]]));

function groupAnagrams(strs) {
  const groups = {};

  for (let str of strs) {
    const key = str.split("").sort().join("");

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(str);
  }

  return Object.values(groups);
}

// console.log(
//     groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
// );

function lengthOfLongestSubstring(s) {
  let left = 0;
  let maxLength = 0;
  const seen = new Set();

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }

    seen.add(s[right]);

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// console.log(lengthOfLongestSubstring("abcabcbb"));

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  const clone = {};

  for (let key in obj) {
    clone[key] = deepClone(obj[key]);
  }

  return clone;
}

// console.log(
//   deepClone({
//     a: 1,
//     b: {
//       c: 2,
//     },
//   }),
// );
