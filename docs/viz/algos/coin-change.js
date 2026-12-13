V.register({
  id: "coin-change",
  title: "Coin Change: filling the DP table",
  topic: "13-1d-dp",
  intro: `<p><code>dp[a]</code> = fewest coins that make amount <code>a</code>. To make <code>a</code>, the <b>last coin</b> is some <code>c</code>, and the rest is the best way to make <code>a - c</code>:
<code>dp[a] = 1 + min(dp[a - c])</code>. Fill from 0 upward so every <code>dp[a - c]</code> is already known. O(amount × coins).</p>
<p>Greedy (always take the biggest coin) fails: try coins <code>1, 3, 4</code> and amount <code>6</code>. Greedy gives 4+1+1 but the optimum is 3+3.</p>`,
  inputs: [{ name: "coins", label: "coins", type: "array", value: "1, 3, 4" }, { name: "amount", label: "amount", type: "number", value: "6" }],
  presets: [{ label: "Impossible", values: { coins: "2", amount: "3" } }, { label: "1, 2, 5 → 11", values: { coins: "1, 2, 5", amount: "11" } }],
  code: [
    "dp = [0] + [inf] * amount",
    "for a in 1..amount:",
    "  for c in coins:",
    "    if c <= a and dp[a - c] + 1 < dp[a]:",
    "      dp[a] = dp[a - c] + 1; last[a] = c",
    "return dp[amount] == inf ? -1 : dp[amount]",
  ],
  validate: ({ coins, amount }) => (amount < 0 || amount > 20 ? "amount must be 0..20" : !coins.length || coins.some((c) => c <= 0) ? "coins must be positive" : undefined),
  run({ coins, amount }, S) {
    const dp = Array(amount + 1).fill(Infinity), last = Array(amount + 1).fill("");
    dp[0] = 0;
    const snap = (cls, v) => [{ type: "array", label: "dp[a] (fewest coins)", values: dp, cls }, { type: "array", label: "last coin used", values: last, small: true }, { type: "vars", values: v || {} }];
    S.step(1, "dp[0] = 0 (no coins for amount 0); everything else ∞ (unknown / impossible).", snap({ 0: "ok" }));
    for (let a = 1; a <= amount; a++) {
      for (const c of coins) {
        if (c > a) { S.step(4, `a = ${a}, coin ${c}: too big.`, snap({ [a]: "cur" }, { a, c })); continue; }
        if (dp[a - c] + 1 < dp[a]) {
          dp[a] = dp[a - c] + 1; last[a] = c;
          S.step(5, `a = ${a}, coin ${c}: dp[${a - c}] + 1 = ${dp[a]} is better. Update.`, snap({ [a]: "ok", [a - c]: "win" }, { a, c }));
        } else {
          S.step(4, `a = ${a}, coin ${c}: dp[${a - c}] + 1 = ${dp[a - c] + 1 === Infinity ? "∞" : dp[a - c] + 1} is not better than ${dp[a] === Infinity ? "∞" : dp[a]}.`, snap({ [a]: "cur", [a - c]: "dim" }, { a, c }));
        }
      }
    }
    if (dp[amount] === Infinity) { S.step(6, `dp[${amount}] is still ∞: impossible → <b>-1</b>.`, snap({ [amount]: "bad" })); return; }
    const used = [], cls = {};
    for (let a = amount; a > 0; a -= last[a]) { used.push(last[a]); cls[a] = "path"; }
    cls[0] = "path";
    S.step(6, `Answer <b>${dp[amount]}</b> coins: ${used.join(" + ")} = ${amount} (follow "last coin" back from ${amount}).`, snap(cls));
  },
});
