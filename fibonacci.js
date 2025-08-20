function fibs(n) {
  if (n === 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

console.log("Using Iterative");
console.log("fibs(8):", fibs(8));

function fibsRecs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prevSequence = fibsRecs(n - 1);
  const nextFib =
    prevSequence[prevSequence.length - 1] +
    prevSequence[prevSequence.length - 2];
  return [...prevSequence, nextFib];
}

console.log("Using Recursive");
console.log("fibsRecs(8):", fibsRecs(8));
