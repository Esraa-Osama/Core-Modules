//~ Assignment 2 ~//

// **** C. Bonus **** //

let findKthPositive = function (arr, k) {
  if (arr.length >= 1 && arr.length <= 1000) {
    let missedValues = [];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] >= 1 && arr[i] <= 1000) {
        if (k >= 1 && k <= 1000) {
          let j = 1;
          while (missedValues.length < k) {
            if (arr[i] !== j) {
              if (arr.includes(j)) {
                j++;
                continue;
              }
              missedValues.push(j);
            }
            j++;
          }
        } else {
          return "K value must be between 1 and 1000.";
        }
      } else {
        return "Array values must be between 1 and 1000.";
      }
    }
    return missedValues[k - 1];
  } else {
    return "Array length must be between 1 and 1000.";
  }
};

console.log(findKthPositive([1, 2, 3, 4], 2)); // missed values [5,6]
console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // missed values [1,5,6,8,9]
