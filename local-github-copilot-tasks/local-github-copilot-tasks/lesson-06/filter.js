/**
 * Returns an array containing all error messages from an array of message
 * objects.
 *
 * A message object is considered an "error message" if:
 *   - It has a non-empty `error` property (e.g., `{ error: "Not found"}`), OR
 *   - It has a `message` property that starts with "Error:" (e.g., `{ message: "Error: Not found"}`)
 *
 * @param {Array<{message: string, error?: string}>} msgs
 * @returns {Array<{message: string, error?: string}>}
 */
function getErrorMessages(msgs) {
  return msgs.filter((msg) => {
    return msg.error || msg.message.startsWith("Error: ");
  });
}

// ─── Don't change below here ───

function rot13(str) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= "a" ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}

const testMsgs = [
  { message: "Hello, world!" },
  { message: "Error: something went wrong" },
  { message: "User logged in" },
  { message: "Request failed", error: "404 Not Found" },
  { message: "Error: timeout reached" },
  { message: "Task complete" },
  { message: "Warning: low memory", error: "" },
];

const result = getErrorMessages(testMsgs);

const expected = [
  { message: "Error: something went wrong" },
  { message: "Request failed", error: "404 Not Found" },
  { message: "Error: timeout reached" },
];

const tests = [
  {
    description: "returns an array",
    pass: Array.isArray(result),
  },
  {
    description: `returns correct number of items ${expected.length}`,
    pass: result.length === expected.length,
  },
  {
    description:
      "returned array includes messages with a non-empty `error` property or `message` starting with 'Error: '",
    pass: result.every((msg) => msg.error || msg.message.startsWith("Error: ")),
  },
  {
    description: "keeps error messages intact",
    pass: JSON.stringify(result) === JSON.stringify(expected),
  },
];

const passed = tests.filter((t) => t.pass).length;
const failed = tests.filter((t) => !t.pass);

if (failed.length > 0) {
  console.log(`❌ ${failed.length} test(s) failed:`);
  failed.forEach((t) => console.log(`   - ${t.description}`));
} else {
  const _code = rot13(
    [70, 73, 76, 84, 69, 82, 69, 68]
      .map((c) => String.fromCharCode(c))
      .join(""),
  );
  console.log(`✅ All ${passed} tests passed! Verification code: ${_code}`);
}
