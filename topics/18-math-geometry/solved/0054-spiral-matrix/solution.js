/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function (m) {
  const res = [];
  let top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) res.push(m[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) res.push(m[r][right]);
    right--;
    if (top <= bottom) { for (let c = right; c >= left; c--) res.push(m[bottom][c]); bottom--; }
    if (left <= right) { for (let r = bottom; r >= top; r--) res.push(m[r][left]); left++; }
  }
  return res;
};

const test = require("node:test");
const assert = require("node:assert");
test("Spiral Matrix", () => {
  assert.deepStrictEqual(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5]);
  assert.deepStrictEqual(spiralOrder([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
  assert.deepStrictEqual(spiralOrder([[1, 2, 3]]), [1, 2, 3]);
  assert.deepStrictEqual(spiralOrder([[1], [2], [3]]), [1, 2, 3]);
  assert.deepStrictEqual(spiralOrder([[1, 2], [3, 4], [5, 6]]), [1, 2, 4, 6, 5, 3]);
});
