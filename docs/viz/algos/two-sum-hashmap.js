V.register({
  id: "two-sum-hashmap",
  title: "Two Sum with a hash map",
  topic: "01-arrays-hashing",
  intro: `<p>Brute force checks every pair: <b>O(n²)</b>. Instead, while scanning, remember every value you've seen in a <b>hash map value → index</b>.
For each <code>nums[i]</code> ask in O(1): <i>"have I already seen <code>target - nums[i]</code>?"</i> One pass, <b>O(n)</b> time, <b>O(n)</b> space.</p>
<p>Notice we check <b>before</b> inserting, so an element can never pair with itself.</p>`,
  inputs: [
    { name: "nums", label: "nums", type: "array", value: "3, 8, 11, 2, 7, 15", wide: true },
    { name: "target", label: "target", type: "number", value: "9" },
  ],
  presets: [{ label: "No answer", values: { nums: "1, 2, 3", target: "100" } }, { label: "Duplicates", values: { nums: "3, 3", target: "6" } }],
  code: [
    "function twoSum(nums, target):",
    "  seen = {}                 // value -> index",
    "  for i in 0..n-1:",
    "    need = target - nums[i]",
    "    if need in seen:",
    "      return [seen[need], i]",
    "    seen[nums[i]] = i",
    "  return []                 // no pair",
  ],
  validate: ({ nums }) => (nums.length > 14 ? "Use at most 14 numbers" : undefined),
  run({ nums, target }, S) {
    const seen = new Map();
    const snap = (i, cls, need, hl) => [
      { type: "array", label: "nums", values: nums, pointers: i != null ? { i } : {}, cls },
      { type: "row", panels: [
        { type: "map", label: "seen (value → index)", entries: [...seen.entries()], cls: hl != null ? { [hl]: hl === need ? "ok" : "cur" } : {}, head: ["value", "index"] },
        { type: "vars", label: "variables", values: { i: i == null ? "-" : i, "nums[i]": i == null ? "-" : nums[i], need: need == null ? "-" : need, target } },
      ] },
    ];
    S.step(2, "Start with an empty hash map.", snap(null, {}));
    for (let i = 0; i < nums.length; i++) {
      S.step(3, `Look at index <b>${i}</b> (value ${nums[i]}).`, snap(i, { [i]: "cur" }));
      const need = target - nums[i];
      S.step(4, `We need a partner <code>${target} - ${nums[i]} = ${need}</code>.`, snap(i, { [i]: "cur" }, need));
      if (seen.has(need)) {
        const j = seen.get(need);
        S.step(5, `<b>${need}</b> is in the map at index ${j}. Found it in O(1)!`, snap(i, { [i]: "ok", [j]: "ok" }, need, need));
        S.step(6, `Return <b>[${j}, ${i}]</b>: ${nums[j]} + ${nums[i]} = ${target}.`, snap(i, { [i]: "ok", [j]: "ok" }, need, need));
        return;
      }
      S.step(5, `${need} is not in the map yet, so no partner so far.`, snap(i, { [i]: "cur" }, need));
      seen.set(nums[i], i);
      S.step(7, `Remember <code>${nums[i]} → ${i}</code> for future elements.`, snap(i, { [i]: "vis" }, need, nums[i]));
    }
    S.step(8, "Scanned everything: no pair sums to the target.", snap(null, {}));
  },
});
