function getStudentReport(arr) {
  if (!Array.isArray(arr)) return null;

  const result = [];
  

  for (let i = 0; i < arr.length; i++) {
    const el = arr[i];

    if (el.score >= 60) {
      if (el.submitted === true) {
        const str = `${el.name}: ${el.score}/100`;
        result.push(str);
      }
    }
  }

  return result;
}

// ─── Don't change below here ───

const students = [
  { name: "Alice", score: 88, submitted: true },
  { name: "Bob", score: 45, submitted: true },
  { name: "Carol", score: 72, submitted: false },
  { name: "Dave", score: 95, submitted: true },
  { name: "Eve", score: 61, submitted: true },
  { name: "Frank", score: 30, submitted: false },
];

const report = getStudentReport(students);

const expected = ["Alice: 88/100", "Dave: 95/100", "Eve: 61/100"];

function rot13(str) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= "a" ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

const tests = [
  {
    description: "returns an array",
    pass: Array.isArray(report),
  },
  {
    description: "return null if input isn't an array",
    pass: getStudentReport("string") === null,
  },
  {
    description: "returns correct number of entries (3)",
    pass: report.length === expected.length,
  },
  {
    description: "excludes students who did not submit",
    pass: !report.some((entry) => entry.includes("Carol")),
  },
  {
    description: "excludes students who scored below 60",
    pass: !report.some(
      (entry) => entry.includes("Bob") || entry.includes("Frank"),
    ),
  },
  {
    description: "formats entries correctly",
    pass: JSON.stringify(report) === JSON.stringify(expected),
  },
];

const passed = tests.filter((t) => t.pass).length;
const failed = tests.filter((t) => !t.pass);

if (failed.length > 0) {
  console.log(`❌ ${failed.length} test(s) failed:`);
  failed.forEach((t) => console.log(`   - ${t.description}`));
} else {
  const _code = rot13(
    [82, 69, 70, 65, 67, 84, 79, 82]
      .map((c) => String.fromCharCode(c))
      .join(""),
  );
  console.log(`✅ All ${passed} tests passed! Verification code: ${_code}`);
}

