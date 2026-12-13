V.register({
  id: "lcs",
  title: "Two-string DP: LCS & Edit Distance",
  topic: "14-2d-dp",
  intro: `<p>For two strings, the state is a pair of prefixes: <code>dp[i][j]</code> = answer for <code>a[0..i)</code> and <code>b[0..j)</code>. Look at the <b>last characters</b>:</p>
<ul><li><b>LCS</b>: equal → <code>dp[i-1][j-1] + 1</code> (diagonal); different → <code>max(dp[i-1][j], dp[i][j-1])</code> (drop one of them).</li>
<li><b>Edit distance</b>: equal → <code>dp[i-1][j-1]</code>; different → <code>1 + min(replace ↖, delete ↑, insert ←)</code>. Row 0 / column 0 = converting to/from the empty string.</li></ul>`,
  inputs: [
    { name: "mode", label: "mode (lcs | edit)", type: "string", value: "lcs" },
    { name: "a", label: "a", type: "string", value: "abcde" },
    { name: "b", label: "b", type: "string", value: "ace" },
  ],
  presets: [{ label: "Edit: horse → ros", values: { mode: "edit", a: "horse", b: "ros" } }, { label: "LCS: AGGTAB / GXTXAYB", values: { mode: "lcs", a: "AGGTAB", b: "GXTXAYB" } }],
  code: (inp) => inp.mode.trim() === "edit" ? [
    "dp[i][0] = i; dp[0][j] = j",
    "for i in 1..m: for j in 1..n:",
    "  if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]",
    "  else: dp[i][j] = 1 + min(dp[i-1][j-1],   // replace",
    "                           dp[i-1][j],     // delete a[i-1]",
    "                           dp[i][j-1])     // insert b[j-1]",
    "return dp[m][n]",
  ] : [
    "dp[0][*] = dp[*][0] = 0",
    "for i in 1..m: for j in 1..n:",
    "  if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1",
    "  else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
    "return dp[m][n]",
  ],
  validate: ({ mode, a, b }) => (!["lcs", "edit"].includes(mode.trim()) ? "mode must be lcs or edit" : a.length > 9 || b.length > 9 ? "Use strings of at most 9 characters" : undefined),
  run({ mode, a, b }, S) {
    const edit = mode.trim() === "edit";
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (edit ? (i === 0 ? j : j === 0 ? i : "") : i === 0 || j === 0 ? 0 : "")));
    const snap = (cls, extra) => [{ type: "grid", label: `dp (rows: "${a}", columns: "${b}")`, rows: dp, cls, rowLabels: ["ε", ...a], colLabels: ["ε", ...b] }, { type: "vars", values: extra || {} }];
    S.step(1, edit ? "Base cases: turning i characters into the empty string takes i deletions (and vice versa)." : "Base cases: an empty prefix has LCS 0 with anything.", snap({}));
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const same = a[i - 1] === b[j - 1];
      if (same) {
        dp[i][j] = dp[i - 1][j - 1] + (edit ? 0 : 1);
        S.step(3, `'${a[i - 1]}' == '${b[j - 1]}': take the diagonal${edit ? " (no edit needed)" : " + 1"} → <b>${dp[i][j]}</b>.`, snap({ [(i - 1) + "," + (j - 1)]: "ok", [i + "," + j]: "cur" }, { i, j, "a[i-1]": a[i - 1], "b[j-1]": b[j - 1] }));
      } else if (edit) {
        dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
        S.step([4, 5, 6], `'${a[i - 1]}' ≠ '${b[j - 1]}': 1 + min(replace ${dp[i - 1][j - 1]}, delete ${dp[i - 1][j]}, insert ${dp[i][j - 1]}) = <b>${dp[i][j]}</b>.`, snap({ [(i - 1) + "," + (j - 1)]: "win", [(i - 1) + "," + j]: "win", [i + "," + (j - 1)]: "win", [i + "," + j]: "cur" }, { i, j, "a[i-1]": a[i - 1], "b[j-1]": b[j - 1] }));
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        S.step(4, `'${a[i - 1]}' ≠ '${b[j - 1]}': drop one character → max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = <b>${dp[i][j]}</b>.`, snap({ [(i - 1) + "," + j]: "win", [i + "," + (j - 1)]: "win", [i + "," + j]: "cur" }, { i, j, "a[i-1]": a[i - 1], "b[j-1]": b[j - 1] }));
      }
    }
    // trace back
    const path = {}, ops = [];
    let i = m, j = n;
    let lcs = "";
    while (i > 0 || j > 0) {
      path[i + "," + j] = "path";
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1] + (edit ? 0 : 1)) { lcs = a[i - 1] + lcs; i--; j--; }
      else if (edit) {
        if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) { ops.push(`replace '${a[i - 1]}'→'${b[j - 1]}'`); i--; j--; }
        else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) { ops.push(`delete '${a[i - 1]}'`); i--; }
        else { ops.push(`insert '${b[j - 1]}'`); j--; }
      } else if (i > 0 && (j === 0 || dp[i - 1][j] >= dp[i][j - 1])) i--;
      else j--;
    }
    path["0,0"] = "path";
    S.step(edit ? 7 : 5, edit ? `Edit distance = <b>${dp[m][n]}</b>: ${ops.reverse().join(", ") || "no edits"}. Orange = trace back.` : `LCS length = <b>${dp[m][n]}</b>: "${lcs}". Orange = trace back (diagonal moves are matches).`, snap(path));
  },
});
