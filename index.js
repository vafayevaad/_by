// 1-masala

// function isPalindrome(str) {
//     const reversed = str.split('').reverse().join('');
//     return str === reversed;
// }

// console.log(isPalindrome("level")); 
// console.log(isPalindrome("apple")); 

// 2-masala

// function toBinary(num) {
//     return num.toString(2);
// }

// console.log(toBinary(10)); 

// 3-masala

// function swapElements(arr, i, j) {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     return arr;
// }

// console.log(swapElements([1, 22, 13, 4], 1, 2));

// 4-masala

// function letterFrequency(str) {
//     let result = {};
    
//     for (let char of str) {
//         if (result[char]) {
//             result[char]++;
//         } else {
//             result[char] = 1;
//         }
//     }
    
//     return result;
// }

// console.log(letterFrequency('javascript'));

// 5-masala

// function isAnagram(str1, str2) {
//     const sort = str => str.toLowerCase().replace(/\s/g, '').split('').sort().join('');
//     return sort(str1) === sort(str2);
// }

// console.log(isAnagram('listen', 'silent')); 
// console.log(isAnagram('hello', 'world'));

// 6-masala

// function longestUniqueSubstring(str) {
//     let maxLen = 0;
//     let start = 0;
//     let seen = {};

//     for (let end = 0; end < str.length; end++) {
//         let char = str[end];

//         if (seen[char] >= start) {
//             start = seen[char] + 1;
//         }

//         seen[char] = end;
//         maxLen = Math.max(maxLen, end - start + 1);
//     }

//     return maxLen;
// }

// console.log(longestUniqueSubstring('abcabcbb'));

// 7-masala

// function maxSubArraySum(arr) {
//     let maxSum = arr[0]
//     let currentSum = arr[0]

//     for (let i = 1; i < arr.length; i++) {
//         currentSum = Math.max(arr[i], currentSum + arr[i])
//         maxSum = Math.max(maxSum, currentSum)
//     }

//     return maxSum
// }

// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))

// 8-masala

// function findTwoSum(arr, target) {
//     let sum = {}

//     for (let i = 0; i < arr.length; i++) {
//         let count = target - arr[i]
//         if (sum[count] !== undefined) {
//             return [sum[count], i]
//         }
//         sum[arr[i]] = i
//     }
//     return []
//   }

// console.log(findTwoSum([2, 7, 11, 15], 9))

// 9-masala

// function longestConsecutive(arr) {
//     let set = new Set(arr) 
//     let sum = 0

//     for (let num of set) {
//         if (!set.has(num - 1)) { 
//             let current = num
//             let count = 0

//             while (set.has(current)) {
//                 count++
//                 current++
//             }

//             sum = Math.max(sum, count)
//         }
//     }

//     return sum
// }

// console.log(longestConsecutive([100, 4, 200, 1, 3, 2]))

// 10-masala

// function sumPositivesAndNegatives(arr) {
//     let positiveSum = 0
//     let negativeSum = 0

//     for (let num of arr) {
//         if (num > 0) {
//             positiveSum += num
//         } else {
//             negativeSum += num
//         }
//     }

//     return { positiveSum, negativeSum }
// }

// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]))