/**
 * Calculates the average of an array of numbers.
 *
 * Returns an error object for edge cases:
 *   - Empty array → { error: "Array must not be empty" }
 *   - Non-numeric values → { error: "Array must only contain numbers" }
 *
 * @param {number[]} numbers
 * @returns {number | { error: string }}
 */
function calculateAverage(numbers) {
  if(numbers.length===0){
    return { error: "Array must not be empty" };
  }
  for(var i=0;i<numbers.length;i++){
    if(isNaN(numbers[i])){
      return { error: "Array must only contain numbers" };
    }
  }
  const sum = numbers.reduce((total, num) => total + num, 0);
  const result = sum / numbers.length;
  return result;
}

// ─── Don't change below here ───

function rot13(str) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= "a" ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

const tests = [
  {
    description: "returns correct average for [1, 2, 3]",
    pass: calculateAverage([1, 2, 3]) === 2,
  },
  {
    description: "returns correct average for [10, 20, 30, 40]",
    pass: calculateAverage([10, 20, 30, 40]) === 25,
  },
  {
    description: "returns error object for empty array",
    pass:
      typeof calculateAverage([]) === "object" &&
      calculateAverage([]).error === "Array must not be empty",
  },
  {
    description: 'returns error object for ["a", "b"]',
    pass:
      typeof calculateAverage(["a", "b"]) === "object" &&
      calculateAverage(["a", "b"]).error === "Array must only contain numbers",
  },
  {
    description: 'returns error object for [1, "two", 3]',
    pass:
      typeof calculateAverage([1, "two", 3]) === "object" &&
      calculateAverage([1, "two", 3]).error ===
        "Array must only contain numbers",
  },
];

const passed = tests.filter((t) => t.pass).length;
const failed = tests.filter((t) => !t.pass);

if (failed.length > 0) {
  console.log(`❌ ${failed.length} test(s) failed:`);
  failed.forEach((t) => console.log(`   - ${t.description}`));
} else {
  const _code = rot13(
    [65, 86, 69, 82, 65, 71, 69].map((c) => String.fromCharCode(c)).join(""),
  );
  console.log(`✅ All ${passed} tests passed! Verification code: ${_code}`);
}
