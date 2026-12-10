// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  // 1. GUARD CLAUSE (Security Check)
  // If the input is not an array, or if it's an empty array, return null.
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }

  // 2. FILTERING (Data Cleaning)
  // Keep only valid numbers. This removes strings, null, undefined, etc.
  const validNumbers = list.filter(item => typeof item === 'number' && !isNaN(item));

  // If, after filtering, there are no valid numbers left, return null.
  if (validNumbers.length === 0) {
    return null;
  }

  // 3. COPY & SORT (Immutability Rule)
  // We use the spread operator [...] to create a copy, so we don't mutate the original array.
  // We sort numerically using a compare function (a - b).
  const sortedList = [...validNumbers].sort((a, b) => a - b);

  // 4. CALCULATE MEDIAN (Pair vs. Impair)
  const middleIndex = Math.floor(sortedList.length / 2);

  // If the length is even (e.g., 4 elements)
  if (sortedList.length % 2 === 0) {
    // Return the average of the two middle elements.
    // For [1, 2, 3, 4], middleIndex is 2. 
    // We need index 1 (value 2) and index 2 (value 3).
    return (sortedList[middleIndex - 1] + sortedList[middleIndex]) / 2;
  } 
  // If the length is odd (e.g., 3 elements)
  else {
    // Return the exact middle element.
    return sortedList[middleIndex];
  }
}


module.exports = calculateMedian;
